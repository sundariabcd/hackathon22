from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from pydantic import BaseModel
from typing import List, Optional
import uuid

from backend.app.database import get_db
from backend.app.models.models import User, UserPreference, Task, ProductivityMetric
from ai.intelligence.intent_engine import NaturalLanguageUnderstanding
from ai.intelligence.priority_engine import SmartPriorityEngine
from ai.intelligence.scheduler import SmartScheduler
from ai.intelligence.recommendation_engine import RecommendationEngine

router = APIRouter()

# Schemas
class LoginRequest(BaseModel):
    email: str
    password: str

class SignupRequest(BaseModel):
    name: str
    phone: str
    email: str
    password: str

class TaskCreate(BaseModel):
    title: str
    category: str = "Study"
    date: str
    startTime: str
    durationMins: int = 60
    deadline: Optional[str] = None
    description: Optional[str] = None

class TaskUpdate(BaseModel):
    title: Optional[str] = None
    category: Optional[str] = None
    date: Optional[str] = None
    startTime: Optional[str] = None
    durationMins: Optional[int] = None
    completed: Optional[bool] = None
    priority: Optional[str] = None
    deadline: Optional[str] = None
    description: Optional[str] = None

class GenerateScheduleRequest(BaseModel):
    cumulative_text: str
    routine: dict

class RescheduleRequest(BaseModel):
    reason: str
    date: str

class ChatRequest(BaseModel):
    prompt: str

# 1. Auth Routes
@router.post("/auth/login")
def login(req: LoginRequest, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == req.email).first()
    if not user:
        # Default mock fallback for initial run
        return {
            "token": "token_mock_123",
            "user": {
                "id": "usr_001",
                "name": "Sundar Rajan",
                "email": req.email,
                "phone": "+91 98765 43210",
                "role": "Computer Science Student & Developer"
            }
        }
    return {
        "token": f"token_{user.id}",
        "user": {
            "id": user.id,
            "name": user.name,
            "email": user.email,
            "phone": user.phone,
            "role": user.role
        }
    }

@router.post("/auth/signup")
def signup(req: SignupRequest, db: Session = Depends(get_db)):
    user_id = f"usr_{uuid.uuid4().hex[:8]}"
    new_user = User(
        id=user_id,
        name=req.name,
        email=req.email,
        phone=req.phone,
        password_hash="hashed_pw_mock"
    )
    db.add(new_user)
    db.commit()
    return {
        "token": f"token_{user_id}",
        "user": {
            "id": user_id,
            "name": req.name,
            "email": req.email,
            "phone": req.phone,
            "role": "User"
        }
    }

# 2. Tasks CRUD Routes
@router.get("/tasks")
def get_tasks(date: Optional[str] = None, db: Session = Depends(get_db)):
    query = db.query(Task)
    if date:
        query = query.filter(Task.date == date)
    tasks = query.all()
    
    return [
        {
            "id": t.id,
            "title": t.title,
            "category": t.category,
            "date": t.date,
            "startTime": t.start_time,
            "durationMins": t.duration_mins,
            "completed": t.completed,
            "priority": t.priority,
            "deadline": t.deadline,
            "description": t.description
        } for t in tasks
    ]

@router.post("/tasks")
def create_task(req: TaskCreate, db: Session = Depends(get_db)):
    # AI Auto Priority calculation
    priority_res = SmartPriorityEngine.calculate_priority(req.title, req.category, req.deadline)
    
    task_id = f"t_{uuid.uuid4().hex[:8]}"
    new_task = Task(
        id=task_id,
        user_id="usr_001",
        title=req.title,
        category=req.category,
        date=req.date,
        start_time=req.startTime,
        duration_mins=req.durationMins,
        completed=False,
        priority=priority_res["level"],
        priority_score=priority_res["score"],
        deadline=req.deadline,
        description=req.description
    )
    db.add(new_task)
    db.commit()
    return {
        "id": new_task.id,
        "title": new_task.title,
        "category": new_task.category,
        "date": new_task.date,
        "startTime": new_task.start_time,
        "durationMins": new_task.duration_mins,
        "completed": new_task.completed,
        "priority": new_task.priority,
        "deadline": new_task.deadline,
        "description": new_task.description
    }

@router.put("/tasks/{task_id}")
def update_task(task_id: str, req: TaskUpdate, db: Session = Depends(get_db)):
    task = db.query(Task).filter(Task.id == task_id).first()
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")
    
    if req.title is not None: task.title = req.title
    if req.category is not None: task.category = req.category
    if req.date is not None: task.date = req.date
    if req.startTime is not None: task.start_time = req.startTime
    if req.durationMins is not None: task.duration_mins = req.durationMins
    if req.completed is not None: task.completed = req.completed
    if req.priority is not None: task.priority = req.priority
    if req.deadline is not None: task.deadline = req.deadline
    if req.description is not None: task.description = req.description

    db.commit()
    return {"message": "Task updated successfully", "task_id": task_id}

@router.delete("/tasks/{task_id}")
def delete_task(task_id: str, db: Session = Depends(get_db)):
    task = db.query(Task).filter(Task.id == task_id).first()
    if task:
        db.delete(task)
        db.commit()
    return {"message": "Task deleted successfully"}

# 3. AI Endpoints
@router.post("/ai/generate-schedule")
def generate_schedule(req: GenerateScheduleRequest):
    parsed = NaturalLanguageUnderstanding.parse_cumulative_tasks(req.cumulative_text)
    scheduled = SmartScheduler.generate_routine_aware_schedule(parsed, req.routine)
    return {"tasks": scheduled}

@router.get("/ai/what-next")
def what_next(db: Session = Depends(get_db)):
    tasks = db.query(Task).all()
    tasks_list = [
        {
            "id": t.id,
            "title": t.title,
            "startTime": t.start_time,
            "durationMins": t.duration_mins,
            "completed": t.completed,
            "priority": t.priority,
            "deadline": t.deadline
        } for t in tasks
    ]
    return RecommendationEngine.get_what_to_do_now(tasks_list)

@router.post("/ai/chat")
def ai_chat(req: ChatRequest):
    query = req.prompt.lower()
    if "dbms" in query:
        resp = "AI DBMS Strategy: Break your DBMS revision into 3 blocks: 1) Indexing B+ trees (45 mins), 2) Query Optimization (30 mins), and 3) Mock Exam Questions. Keep rest slots open after 11:30 AM."
    elif "break" in query:
        resp = "AI Fatigue Advice: You perform best with 50-minute focus slots followed by 10-15 minute non-screen breaks. Your current fatigue index is Optimal."
    else:
        resp = f"AI Recommendation: For '{req.prompt}', I suggest allocating a 50-minute deep work block during your peak energy window (09:00 AM) and scheduling a 15-minute break immediately after."
    
    return {"aiResponse": resp}
