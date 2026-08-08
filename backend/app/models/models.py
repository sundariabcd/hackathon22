from sqlalchemy import Column, String, Integer, Float, Boolean, Date, DateTime, Text, ForeignKey
from sqlalchemy.orm import relationship
from datetime import datetime
from backend.app.database import Base

class User(Base):
    __tablename__ = "users"

    id = Column(String(64), primary_key=True, index=True)
    name = Column(String(100), nullable=False)
    email = Column(String(150), unique=True, nullable=False, index=True)
    phone = Column(String(20), nullable=False)
    password_hash = Column(String(255), nullable=False)
    role = Column(String(100), default="User")
    created_at = Column(DateTime, default=datetime.utcnow)

    preference = relationship("UserPreference", back_populates="user", uselist=False, cascade="all, delete-orphan")
    tasks = relationship("Task", back_populates="user", cascade="all, delete-orphan")
    metrics = relationship("ProductivityMetric", back_populates="user", uselist=False, cascade="all, delete-orphan")

class UserPreference(Base):
    __tablename__ = "user_preferences"

    user_id = Column(String(64), ForeignKey("users.id", ondelete="CASCADE"), primary_key=True)
    wake_up_time = Column(String(10), default="06:30")
    college_hours = Column(String(50), default="09:00 - 16:00")
    lunch_time = Column(String(50), default="13:00 - 14:00")
    play_time = Column(String(50), default="17:30 - 19:00")
    bed_time = Column(String(10), default="23:00")
    notification_sensitivity = Column(String(20), default="MEDIUM")
    
    user = relationship("User", back_populates="preference")

class Task(Base):
    __tablename__ = "tasks"

    id = Column(String(64), primary_key=True, index=True)
    user_id = Column(String(64), ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True)
    title = Column(String(255), nullable=False)
    category = Column(String(50), default="Study")
    date = Column(String(20), nullable=False, index=True)
    start_time = Column(String(10), nullable=False)
    duration_mins = Column(Integer, default=60)
    completed = Column(Boolean, default=False)
    priority = Column(String(20), default="Medium")
    priority_score = Column(Float, default=50.0)
    deadline = Column(String(100), nullable=True)
    description = Column(Text, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)

    user = relationship("User", back_populates="tasks")

class ProductivityMetric(Base):
    __tablename__ = "productivity_metrics"

    user_id = Column(String(64), ForeignKey("users.id", ondelete="CASCADE"), primary_key=True)
    best_focus_time = Column(String(50), default="09:00 AM - 11:30 AM")
    avg_focus_duration = Column(String(50), default="50 Minutes")
    completion_rate = Column(String(20), default="84.5%")
    most_productive_day = Column(String(30), default="Wednesday")
    most_productive_category = Column(String(50), default="Study / Technical")

    user = relationship("User", back_populates="metrics")
