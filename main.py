"""
Main entry point for the Mr. Happy AI application.
This script ensures the app is started with the correct working directory.
"""
import os
import uvicorn

if __name__ == "__main__":
    # Ensure correct working directory
    os.chdir(os.path.dirname(os.path.abspath(__file__)))
    print(f"Working directory set to: {os.getcwd()}")
    
    # Run the FastAPI app from the app module
    uvicorn.run("app.main:app", host="127.0.0.1", port=8300, reload=True) 
