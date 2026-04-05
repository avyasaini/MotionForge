# backend/main.py
import tempfile
import os
import uuid
import json
import subprocess
import re
import shutil
import time
import google.generativeai as genai
from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.staticfiles import StaticFiles
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv
from sqlalchemy.orm import Session
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from datetime import timedelta
from typing import List # Import List for the response model

# --- Internal Service Imports ---
from database import SessionLocal
import models
import api_models
import auth_handlers

# --- Configuration ---
load_dotenv() 
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
if not GEMINI_API_KEY:
    raise ValueError("GEMINI_API_KEY is missing from environment variables!")
genai.configure(api_key=GEMINI_API_KEY)
os.makedirs("videos", exist_ok=True)
MANIM_MEDIA_DIR = os.path.join(os.getcwd(), "videos")
RENDER_TIMEOUT = 120

# --- Authentication Scheme ---
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/api/login")

# --- FastAPI App Initialization ---
app = FastAPI()

# --- CORS Middleware (Correct Fix) ---
origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "http://localhost:5174",
    "http://127.0.0.1:5174",
]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- Static File Serving ---
app.mount("/videos", StaticFiles(directory="videos"), name="videos")

# --- Data Transfer Objects ---
class RenderTaskRequest(BaseModel):
    user_prompt: str

# --- Database Dependency ---
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# --- Current User Dependency ---
def get_current_user(token: str = Depends(oauth2_scheme), db: Session = Depends(get_db)):
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )
    email = auth_handlers.validate_auth_token(token, credentials_exception)
    user = db.query(models.User).filter(models.User.email == email).first()
    if user is None:
        raise credentials_exception
    return user

# --- AI Engine Instructions ---
CORE_RENDER_PROMPT = """
You are an expert Manim code generation engine. Your sole purpose is to convert a user's text description into a complete, runnable script for **Manim Community v0.19.0**. Adherence to this specific version is critical.
**CRITICAL RULES:**
- Your ENTIRE response MUST be a single block of pure Python code.
- DO NOT generate ANY text, explanations, or markdown like ```python.
- The main class MUST be named `GeneratedScene`.
- If the prompt is for an 'image' or 'diagram', create a static scene WITHOUT `self.play()`.
- If the prompt is for a 'video' or 'animation', use `self.play()` to create an animated sequence.
---
**Manim v0.19.0 API NOTES (MUST FOLLOW):**
1. **TEXT:** You MUST use the `Text` mobject for all text. **DO NOT use `Tex` or `MathTex`**.
2. **RECTANGLES:** For a standard rectangle, use `Rectangle()`. For a rectangle with rounded corners, you MUST use `RoundedRectangle()`.
3. **CAMERA:** Camera manipulation is done via `self.camera.frame`. The height is `self.camera.frame.height`.
---
"""

# --- Script Optimization Logic ---
def refine_generated_script(script_content: str) -> str:
    print(" - Optimizing script for rendering compatibility...")
    refined_code = script_content.replace("self.camera.frame", "self.camera.frame")
    # Removed faulty .get_center() regex that broke numpy coordinate arrays
    refined_code = refined_code.replace("self.camera.frame_height", "self.camera.frame.height")
    return refined_code

# --- API Endpoints ---
@app.post("/api/signup", response_model=api_models.User)
def register_new_account(user: api_models.UserCreate, db: Session = Depends(get_db)):
    db_user = db.query(models.User).filter(models.User.email == user.email).first()
    if db_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    password_hash = auth_handlers.hash_incoming_password(user.password)
    new_record = models.User(name=user.name, email=user.email, hashed_password=password_hash)
    db.add(new_record)
    db.commit()
    db.refresh(new_record)
    return new_record

@app.post("/api/login")
def login_for_access_token(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
    account = db.query(models.User).filter(models.User.email == form_data.username).first()
    if not account or not auth_handlers.verify_user_password(form_data.password, account.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    expiry_limit = timedelta(minutes=auth_handlers.SESSION_DURATION_MINS)
    token_str = auth_handlers.issue_access_credential(payload={"sub": account.email}, validity=expiry_limit)
    return {"access_token": token_str, "token_type": "bearer"}

# --- NEW: GET MY ANIMATIONS ENDPOINT ---
@app.get("/api/my-animations", response_model=List[api_models.Animation])
def fetch_user_history(current_user: models.User = Depends(get_current_user)):
    """
    Returns a list of all animations created by the currently logged-in user.
    """
    return current_user.animations

@app.post("/api/generate")
async def execute_render_workflow(request: RenderTaskRequest, current_user: models.User = Depends(get_current_user), db: Session = Depends(get_db)):
    print(f"Initiating render for {current_user.email}: '{request.user_prompt}'")
    render_instruction = CORE_RENDER_PROMPT + "\n\nUser Input: " + request.user_prompt
    
    try:
        print("1. Requesting code from Gemini API...")
        model = genai.GenerativeModel('gemini-flash-latest')
        gen_output = await model.generate_content_async(render_instruction)
        raw_python_code = gen_output.text.strip()
        if raw_python_code.startswith("```python"):
            raw_python_code = raw_python_code.replace("```python", "", 1).strip()
        if raw_python_code.endswith("```"):
            raw_python_code = raw_python_code.rsplit("```", 1)[0].strip()
        if not raw_python_code.startswith("from manim import *"):
            raise ValueError("AI provided an invalid script format.")
        sanitized_script = refine_generated_script(raw_python_code)
        print(" - Script validation and cleanup complete.")
    except Exception as err:
        print(f"Service communication error: {err}")
        raise HTTPException(status_code=500, detail=f"Generation pipeline failed: {err}")
    
    script_path = None
    try:
        with tempfile.NamedTemporaryFile(mode='w', suffix='.py', delete=False, encoding='utf-8') as temp_ptr:
            temp_ptr.write(sanitized_script)
            script_path = temp_ptr.name
        
        unique_id = str(uuid.uuid4())
        has_animation = "self.play" in sanitized_script
        ext = "mp4" if has_animation else "png"
        final_filename = f"{unique_id}.{ext}"
        final_storage_path = os.path.join(MANIM_MEDIA_DIR, final_filename)
        
        current_module = os.path.basename(script_path)[:-3]
        res_quality = "480p15"
        media_sub = "videos" if has_animation else "images"
        scene_output = f"GeneratedScene.{ext}" if has_animation else f"GeneratedScene_ManimCE_v0.19.0.png"
        
        lookup_paths = [
            os.path.join("media", media_sub, current_module, res_quality, scene_output),
            os.path.join("media", media_sub, current_module, scene_output)
        ] if not has_animation else [os.path.join("media", media_sub, current_module, res_quality, scene_output)]
        
        import sys
        
        # --- FFmpeg Auto-Detection ---
        ffmpeg_cmd = "ffmpeg"
        winget_ffmpeg_dir = os.path.join(os.environ.get("LOCALAPPDATA", ""), "Microsoft", "WinGet", "Packages")
        if os.path.exists(winget_ffmpeg_dir):
            for root_dir, dirs, files in os.walk(winget_ffmpeg_dir):
                if "ffmpeg.exe" in files:
                    ffmpeg_cmd = os.path.join(root_dir, "ffmpeg.exe")
                    print(f" - Auto-detected FFmpeg at: {ffmpeg_cmd}")
                    # Add to PATH for pydub and other libs
                    bin_dir = os.path.dirname(ffmpeg_cmd)
                    if bin_dir not in os.environ["PATH"]:
                        os.environ["PATH"] = bin_dir + os.pathsep + os.environ["PATH"]
                    break

        render_cmd = [sys.executable, "-m", "manim", script_path, "GeneratedScene", "-ql"]
        # Inject FFmpeg path into environment for Manim
        env = os.environ.copy()
        if ffmpeg_cmd != "ffmpeg":
            env["FFMPEG_BINARY"] = ffmpeg_cmd

        if not has_animation:
            render_cmd.append("-s")
        print(f"2. Launching Manim process: {' '.join(render_cmd)}")
        exec_result = subprocess.run(render_cmd, capture_output=True, text=True, check=True, timeout=RENDER_TIMEOUT, env=env)
        
        found_asset = None
        for path in lookup_paths:
            for _ in range(3):
                if os.path.exists(path) and os.path.getsize(path) > 0:
                    found_asset = path
                    break
                time.sleep(0.5)
            if found_asset:
                break
        
        if not found_asset:
            print(f" - Render stdout: {exec_result.stdout}")
            print(f" - Render stderr: {exec_result.stderr}")
            raise FileNotFoundError(f"Rendering engine finished but asset is missing. Checked: {lookup_paths}")
        
        os.rename(found_asset, final_storage_path)
        print(f" - Asset relocated to {final_storage_path}")
        
        media_dir_to_clean = os.path.join("media")
        if os.path.exists(media_dir_to_clean):
            shutil.rmtree(media_dir_to_clean)
            print(f" - Cleaned up temporary media directory: {media_dir_to_clean}")

        print(" - Indexing new animation record...")
        asset_url = f"/videos/{final_filename}"
        new_animation = models.Animation(
            prompt=request.user_prompt,
            file_path=asset_url,
            file_type="video" if has_animation else "image",
            owner_id=current_user.id
        )
        db.add(new_animation)
        db.commit()
        db.refresh(new_animation)
        print("   - Database entry locked.")
        
        print("3. Pipeline complete! Returning asset reference.")
        return {
            "fileUrl": asset_url,
            "fileType": "video" if has_animation else "image"
        }
    except subprocess.CalledProcessError as e:
        print(f" - Manim rendering failed with an error:\n{e.stderr}")
        raise HTTPException(status_code=500, detail=f"Manim rendering failed: {e.stderr}")
    except subprocess.TimeoutExpired:
        print(f" - Manim rendering timed out.")
        raise HTTPException(status_code=500, detail=f"Rendering timed out. The scene may be too complex.")
    except FileNotFoundError as e:
        print(f" - File creation failed: {e}")
        raise HTTPException(status_code=500, detail=str(e))
    finally:
        if script_path and os.path.exists(script_path):
            os.remove(script_path)
            print(f"4. Cleaned up temporary script.")
