import os

class Settings:
    APP_NAME: str = "TaskPulse AI Backend"
    API_V1_STR: str = "/api"
    SECRET_KEY: str = os.getenv("SECRET_KEY", "super-secret-taskpulse-key-2026")
    ALGORITHM: str = "HS256"
    
    # Database settings (Defaults to SQLite for instant local run, supports PostgreSQL/MySQL via env)
    DATABASE_URL: str = os.getenv(
        "DATABASE_URL", 
        f"sqlite:///{os.path.abspath(os.path.join(os.path.dirname(__file__), '../../database/taskpulse.db'))}"
    )

    # Optional AI Provider key (Fallback to deterministic AI engine when key omitted)
    GEMINI_API_KEY: str = os.getenv("GEMINI_API_KEY", "")
    OPENAI_API_KEY: str = os.getenv("OPENAI_API_KEY", "")

settings = Settings()
