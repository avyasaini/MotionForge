# server/api_models.py
from pydantic import BaseModel, EmailStr
from typing import List, Optional

# --- Animation Response Data ---
class AnimationRecordBase(BaseModel):
    prompt: str
    file_path: str
    file_type: str

class AnimationRecordCreate(AnimationRecordBase):
    """Schema for creating a new animation record."""
    pass

class Animation(AnimationRecordBase):
    id: int
    owner_id: int

    class Config:
        from_attributes = True

# --- User Account Data ---
class UserAccountBase(BaseModel):
    email: str

class UserCreate(UserAccountBase):
    name: str
    password: str

class User(UserAccountBase):
    id: int
    name: str
    # Linked records
    animations: List[Animation] = []

    class Config:
        from_attributes = True

# --- API Response Wrappers ---
class TokenPayload(BaseModel):
    access_token: str
    token_type: str
