# backend/models.py
from sqlalchemy import Column, Integer, String, ForeignKey
from sqlalchemy.orm import relationship
from database import Base

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String)
    email = Column(String, unique=True, index=True)
    hashed_password = Column(String)

    # This creates the relationship so we can easily access a user's animations
    animations = relationship("Animation", back_populates="owner")

class Animation(Base):
    __tablename__ = "animations"

    id = Column(Integer, primary_key=True, index=True)
    prompt = Column(String, index=True)
    file_path = Column(String, unique=True)
    file_type = Column(String) # 'video' or 'image'
    owner_id = Column(Integer, ForeignKey("users.id"))

    # This links each animation back to its owner (a user)
    owner = relationship("User", back_populates="animations")
