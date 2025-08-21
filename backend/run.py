#!/usr/bin/env python3
"""
Simple script to run the FastAPI backend server
"""
import uvicorn
from main import app

if __name__ == "__main__":
    print("🚀 Starting Todo App Backend Server...")
    print("📍 Server will be available at: http://localhost:8000")
    print("📚 API Documentation: http://localhost:8000/docs")
    print("🔧 Interactive API: http://localhost:8000/redoc")
    print("\nPress Ctrl+C to stop the server")
    
    uvicorn.run(
        app, 
        host="0.0.0.0", 
        port=8000, 
        reload=True,
        log_level="info"
    )