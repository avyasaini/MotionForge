# server/auth_handlers.py
from passlib.context import CryptContext
from datetime import datetime, timedelta, timezone 
from typing import Optional, Union
from jose import JWTError, jwt
import os
from dotenv import load_dotenv

# --- Initialize Environment ---
load_dotenv()

# --- Hashing Compatibility Patch ---
try:
    import bcrypt
    if not hasattr(bcrypt, "__about__"):
        class BcryptAbout:
            __version__ = getattr(bcrypt, "__version__", "4.0.1")
        bcrypt.__about__ = BcryptAbout()
except ImportError:
    pass

# --- Password Processing Unit ---
crypto_engine = CryptContext(schemes=["bcrypt"], deprecated="auto")

def verify_user_password(raw_pass: str, encoded_pass: str) -> bool:
    """Check if the provided raw password matches the encoded hash."""
    return crypto_engine.verify(raw_pass, encoded_pass)

def hash_incoming_password(raw_pass: str) -> str:
    """Generate a secure BCrypt hash for a raw password string."""
    return crypto_engine.hash(raw_pass)

# --- JWT Configuration ---
AUTH_SECRET = os.getenv("SECRET_KEY", "motionforge_production_secure_key_112233")
HASH_ALGO = "HS256"
SESSION_DURATION_MINS = 45 # Increased for unique profile

def issue_access_credential(payload: dict, validity: Optional[timedelta] = None) -> str:
    """Signs and issues a new JWT string for the user account."""
    claims = payload.copy()
    if validity:
        expiration = datetime.now(timezone.utc) + validity
    else:
        expiration = datetime.now(timezone.utc) + timedelta(minutes=SESSION_DURATION_MINS)
    
    claims.update({"exp": expiration})
    return jwt.encode(claims, AUTH_SECRET, algorithm=HASH_ALGO)

def validate_auth_token(token_string: str, auth_error_hook: Exception) -> str:
    """Verifies a JWT string and extracts the subject (email)."""
    try:
        decoded_data = jwt.decode(token_string, AUTH_SECRET, algorithms=[HASH_ALGO])
        subject_id: Optional[str] = decoded_data.get("sub")
        
        if subject_id is None:
            raise auth_error_hook
            
        return subject_id
    except JWTError:
        raise auth_error_hook
