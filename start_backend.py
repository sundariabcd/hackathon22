"""
TaskPulse AI — Backend Startup Script
Run this from the project root:
    python start_backend.py
"""

import sys
import os

# Add project root to Python path so both 'backend' and 'ai' are importable
project_root = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, project_root)

import uvicorn

if __name__ == "__main__":
    print("=" * 60)
    print("  TaskPulse AI — FastAPI Backend Server Starting...")
    print("  Backend API: http://localhost:8000")
    print("  API Docs:    http://localhost:8000/docs")
    print("  API JSON:    http://localhost:8000/redoc")
    print("=" * 60)
    
    uvicorn.run(
        "backend.app.main:app",
        host="0.0.0.0",
        port=8000,
        reload=True,
        reload_dirs=[project_root]
    )
