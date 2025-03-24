import os
import json
import hashlib
import secrets
from datetime import datetime
import certifi
from dotenv import load_dotenv
from fastapi import FastAPI, Request, Form, Cookie, Response, HTTPException, Depends
from fastapi.responses import HTMLResponse, RedirectResponse, JSONResponse
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates
from pydantic import BaseModel, EmailStr, Field
from typing import Optional, List
from pymongo import MongoClient
from bson.objectid import ObjectId

# Load environment variables
load_dotenv()

# MongoDB configuration
MONGODB_URI = "mongodb+srv://mrhappybyaxzora:rjQxkh9ze57peFfP@cluster0.yavuc.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0"
DB_NAME = "user_database"

class MongoUserManager:
    def __init__(self):
        # Connect to MongoDB with SSL certificate verification
        self.client = MongoClient(MONGODB_URI, tlsCAFile=certifi.where())
        self.db = self.client[DB_NAME]
        
        # Create users collection if it doesn't exist
        if "users" not in self.db.list_collection_names():
            self.db.create_collection("users")
            print(f"Created 'users' collection in '{DB_NAME}' database")
        
        # Get the users collection
        self.users_collection = self.db.users
    
    def add_user(self, user_data):
        """Add a single user to the database"""
        # Add creation timestamp if not provided
        if "created_at" not in user_data:
            user_data["created_at"] = datetime.now()
            
        # Insert the user
        result = self.users_collection.insert_one(user_data)
        return str(result.inserted_id)
    
    def find_user_by_email(self, email):
        """Find a user by email"""
        user = self.users_collection.find_one({"email": email})
        if user:
            user["_id"] = str(user["_id"])
        return user
    
    def update_user(self, user_id, update_data):
        """Update a user by ID"""
        result = self.users_collection.update_one(
            {"_id": ObjectId(user_id)},
            {"$set": update_data}
        )
        return result.modified_count
    
    def update_user_by_email(self, email, update_data):
        """Update a user by email"""
        result = self.users_collection.update_one(
            {"email": email},
            {"$set": update_data}
        )
        return result.modified_count
    
    def get_all_users(self):
        """Get all users from the database"""
        users = list(self.users_collection.find())
        
        # Convert ObjectId to string for each user
        for user in users:
            user["_id"] = str(user["_id"])
        
        return users

# Initialize FastAPI
app = FastAPI()

# Mount static files and set templates directory
app.mount("/static", StaticFiles(directory="app/static"), name="static")
templates = Jinja2Templates(directory="app/templates")

# Initialize user manager
user_manager = MongoUserManager()

# Helper functions
def hash_password(password: str) -> str:
    """Hash a password for storing."""
    salt = secrets.token_hex(16)
    pwdhash = hashlib.pbkdf2_hmac('sha256', password.encode('utf-8'), 
                                  salt.encode('utf-8'), 100000)
    return salt + ':' + pwdhash.hex()

def verify_password(stored_password: str, provided_password: str) -> bool:
    """Verify a stored password against a provided password."""
    try:
        salt, stored_hash = stored_password.split(':')
        pwdhash = hashlib.pbkdf2_hmac('sha256', 
                                      provided_password.encode('utf-8'), 
                                      salt.encode('utf-8'), 
                                      100000)
        return pwdhash.hex() == stored_hash
    except Exception:
        return False

# Routes
@app.get("/", response_class=HTMLResponse)
async def get_index(request: Request):
    # Check if user is logged in by looking for user_email cookie
    user_email = request.cookies.get("user_email")
    is_logged_in = user_email is not None
    
    return templates.TemplateResponse("index.html", {
        "request": request,
        "is_logged_in": is_logged_in
    })

@app.get("/login", response_class=HTMLResponse)
async def get_login(request: Request, error: Optional[str] = None, success: Optional[str] = None):
    return templates.TemplateResponse("login.html", {
        "request": request, 
        "error": error,
        "success": success
    })

@app.get("/signup", response_class=HTMLResponse)
async def get_signup(request: Request, error: Optional[str] = None, success: Optional[str] = None):
    return templates.TemplateResponse("signup.html", {
        "request": request, 
        "error": error,
        "success": success
    })

@app.post("/login")
async def login_post(
    request: Request,
    response: Response,
    email: str = Form(...),
    password: str = Form(...),
    remember: bool = Form(False)
):
    # Check if user exists
    user = user_manager.find_user_by_email(email)
    if not user:
        return templates.TemplateResponse("login.html", {
            "request": request,
            "error": "Invalid email or password"
        })
    
    # Verify password
    if not verify_password(user["password"], password):
        return templates.TemplateResponse("login.html", {
            "request": request,
            "error": "Invalid email or password"
        })
    
    # Update user login info
    update_data = {
        "last_login": datetime.now(),
        "login_count": user.get("login_count", 0) + 1
    }
    user_manager.update_user_by_email(email, update_data)
    
    # Set session cookie
    session_token = secrets.token_hex(32)
    response = RedirectResponse(url="/", status_code=303)
    
    # Set cookie expiration based on remember me
    if remember:
        # 30 days if remember me is checked
        max_age = 30 * 24 * 60 * 60
    else:
        # Session cookie (expires when browser closes)
        max_age = None
    
    response.set_cookie(
        key="session_token",
        value=session_token,
        httponly=True,
        max_age=max_age
    )
    
    # Set user email cookie to identify the logged-in user
    response.set_cookie(
        key="user_email",
        value=email,
        httponly=True,
        max_age=max_age
    )
    
    return response

@app.post("/signup")
async def signup_post(
    request: Request,
    name: str = Form(...),
    email: str = Form(...),
    password: str = Form(...),
    confirm_password: str = Form(...),
    terms: bool = Form(...)
):
    # Validate data
    if password != confirm_password:
        return templates.TemplateResponse("signup.html", {
            "request": request,
            "error": "Passwords do not match"
        })
    
    # Check if user already exists
    existing_user = user_manager.find_user_by_email(email)
    if existing_user:
        return templates.TemplateResponse("signup.html", {
            "request": request,
            "error": "User with this email already exists"
        })
    
    # Create user with default settings
    hashed_password = hash_password(password)
    user_data = {
        "name": name,
        "email": email,
        "password": hashed_password,
        "created_at": datetime.now(),
        "last_login": None,
        "login_count": 0,
        "profile": {},
        "settings": {
            "language": "en-IN"  # Set default language
        }
    }
    
    user_id = user_manager.add_user(user_data)
    
    # Redirect to login page
    return templates.TemplateResponse("login.html", {
        "request": request,
        "success": "Account created successfully. Please login."
    })

@app.get("/logout")
async def logout():
    response = RedirectResponse(url="/", status_code=303)
    response.delete_cookie(key="session_token")
    response.delete_cookie(key="user_email")
    return response

@app.get("/profile", response_class=HTMLResponse)
async def get_profile(request: Request):
    # Check if user is logged in
    user_email = request.cookies.get("user_email")
    if not user_email:
        return RedirectResponse(url="/login", status_code=303)
    
    # Get user data
    user = user_manager.find_user_by_email(user_email)
    if not user:
        return RedirectResponse(url="/login", status_code=303)
    
    # Ensure both direct user fields and profile fields are merged
    # This ensures form fields can access both directly stored user data
    # and data in the nested profile object
    user_data = {
        **user,  # Include all basic user fields
    }
    
    # If there's profile data, merge it with the user data
    # This ensures fields like address and profession are accessible
    # directly as user.address rather than requiring user.profile.address
    if "profile" in user and isinstance(user["profile"], dict):
        profile_data = user["profile"]
        for key, value in profile_data.items():
            # Don't overwrite existing values unless they're empty
            if key not in user_data or not user_data[key]:
                user_data[key] = value
    
    print(f"Merged user data for template: {user_data}")
    
    return templates.TemplateResponse("profile.html", {
        "request": request,
        "user": user_data,
        "is_logged_in": True
    })

@app.get("/voice", response_class=HTMLResponse)
async def get_voice(request: Request):
    # Check if user is logged in
    user_email = request.cookies.get("user_email")
    if not user_email:
        return RedirectResponse(url="/login", status_code=303)
    return templates.TemplateResponse("voice.html", {
        "request": request,
        "is_logged_in": True
    })

@app.get("/video", response_class=HTMLResponse)
async def get_video(request: Request):
    # Check if user is logged in
    user_email = request.cookies.get("user_email")
    if not user_email:
        return RedirectResponse(url="/login", status_code=303)
    return templates.TemplateResponse("video.html", {
        "request": request,
        "is_logged_in": True
    })

@app.get("/debug/settings", response_class=HTMLResponse)
async def get_debug_settings(request: Request):
    return templates.TemplateResponse("debug_settings.html", {"request": request})

# Function to get the current user from the session cookie
async def get_current_user(request: Request):
    session_token = request.cookies.get("session_token")
    user_email = request.cookies.get("user_email")
    
    # If either token or email is missing, user is not authenticated
    if not session_token or not user_email:
        return None
    
    # Find the user by email
    user = user_manager.find_user_by_email(user_email)
    if not user:
        return None
        
    return user

# API endpoint to get settings
@app.get("/api/settings")
async def get_settings(request: Request):
    try:
        # Get current user
        user = await get_current_user(request)
        
        # If not logged in, return default language
        if not user:
            return {"language": "en-IN"}
        
        # Get settings from user document
        settings = user.get("settings", {"language": "en-IN"})
        
        # Get user profile data
        profile = user.get("profile", {})
        
        # Create result by merging settings and profile
        result = {**settings}  # Start with settings
        
        # Add profile data if available
        if profile:
            print(f"Found profile data: {profile}")
            result.update(profile)  # Add/overwrite with profile data
        
        # Make sure common fields are always present
        if "name" not in result:
            result["name"] = user.get("name", "")
            
        print(f"Returning settings and profile: {result}")
        return result
    except Exception as e:
        print(f"Error getting settings: {str(e)}")
        return JSONResponse(
            status_code=500,
            content={"error": "Failed to get settings"}
        )

# API endpoint to save settings
@app.post("/api/settings")
async def save_settings(request: Request):
    try:
        # Parse request body
        body = await request.json()
        print(f"Received settings data: {body}")
        
        # Extract settings from the request
        language = body.get("language")
        
        # Get current user
        user = await get_current_user(request)
        
        # Default response
        response = {"success": True, "message": "Settings saved successfully"}
        
        # If user is logged in, save to their record in MongoDB
        if user:
            email = user.get("email")
            print(f"Saving settings for user: {email}")
            
            # Get existing settings from user or create new
            existing_settings = user.get("settings", {})
            
            # Update with new values
            settings = {
                **existing_settings,  # Keep existing settings
                "language": language if language else existing_settings.get("language", "en-IN")
            }
            
            # Add any other form fields that might be in the request
            for key, value in body.items():
                if key != "language" and value is not None:
                    settings[key] = value
                    print(f"Adding setting {key}: {value}")
            
            # Update user record with new settings
            update_result = user_manager.update_user_by_email(
                email, 
                {"settings": settings}
            )
            print(f"MongoDB update result: {update_result}")
            
            response["email"] = email
            response["settings"] = settings
        else:
            print("No logged-in user found")
            return JSONResponse(
                status_code=401,
                content={"error": "User not authenticated"}
            )
            
        return JSONResponse(content=response)
    except Exception as e:
        print(f"Error saving settings: {str(e)}")
        return JSONResponse(
            status_code=500,
            content={"error": f"Failed to save settings: {str(e)}"}
        )

# Direct endpoint for profile settings
@app.post("/api/profile/save")
async def save_profile(request: Request):
    """Dedicated endpoint for saving profile settings"""
    try:
        print("===========================")
        print("Profile save endpoint called")
        print("===========================")
        # Parse request body
        body = await request.json()
        print(f"Received profile data: {body}")
        
        # Get current user
        user = await get_current_user(request)
        
        # Default response
        response = {"success": True, "message": "Profile saved successfully"}
        
        # If user is logged in, save to their record in MongoDB
        if user:
            email = user.get("email")
            print(f"Saving profile for user: {email}")
            
            # Extract profile fields
            name = body.get("name")
            mobile = body.get("mobile")
            address = body.get("address")
            profession = body.get("profession")
            age = body.get("age")
            
            # Create profile object
            profile = {
                "name": name,
                "mobile": mobile,
                "address": address,
                "profession": profession,
                "age": age,
                "updated_at": str(datetime.now())
            }
            
            # Update user record with new profile (save to 'profile' field instead of 'settings')
            update_result = user_manager.update_user_by_email(
                email, 
                {"profile": profile}
            )
            print(f"MongoDB profile update result: {update_result}")
            
            # Also update name in the main user record
            if name:
                name_update = user_manager.update_user_by_email(email, {"name": name})
                print(f"Name update result: {name_update}")
            
            response["email"] = email
            response["profile"] = profile
        else:
            print("No logged-in user found for profile save")
            return JSONResponse(
                status_code=401,
                content={"error": "User not authenticated", "success": False}
            )
        
        return JSONResponse(content=response)
    except Exception as e:
        print(f"Error saving profile: {str(e)}")
        return JSONResponse(
            status_code=500,
            content={"error": f"Failed to save profile: {str(e)}", "success": False}
        )

# Debug endpoint for testing profile settings
@app.get("/api/debug/settings/{email}")
async def debug_settings(email: str):
    """Debug endpoint to verify settings functionality"""
    try:
        # Find the user
        user = user_manager.find_user_by_email(email)
        if not user:
            return JSONResponse(
                status_code=404,
                content={"error": f"User with email {email} not found",
                         "available_users": [u["email"] for u in user_manager.get_all_users()]}
            )
        
        # Get current settings
        current_settings = user.get("settings", {})
        
        # Create test settings
        test_settings = {
            "name": "Debug User",
            "mobile": "9876543210",
            "address": "Debug Address",
            "profession": "Debugger",
            "age": "25",
            "language": "en-IN",
            "debug_timestamp": str(datetime.now())
        }
        
        # Update user settings
        update_result = user_manager.update_user_by_email(
            email,
            {"settings": test_settings}
        )
        
        # Verify the update
        updated_user = user_manager.find_user_by_email(email)
        updated_settings = updated_user.get("settings", {})
        
        return {
            "success": True,
            "email": email,
            "previous_settings": current_settings,
            "new_settings": updated_settings,
            "update_result": update_result
        }
    except Exception as e:
        return JSONResponse(
            status_code=500,
            content={"error": f"Debug error: {str(e)}"}
        )

# Health check endpoint for Render
@app.get("/health")
async def health_check():
    return {"status": "healthy"}

# For development testing
if __name__ == "__main__":
    import uvicorn
    import os
    
    # Print the current working directory to debug path issues
    print(f"Current working directory: {os.getcwd()}")
    
    # Adjust paths if running from the app directory
    if os.path.basename(os.getcwd()) == 'app':
        # Change static and template paths if running directly from app directory
        app.mount("/static", StaticFiles(directory="static"), name="static")
        templates = Jinja2Templates(directory="templates")
    
    uvicorn.run("main:app", host="0.0.0.0", port=8300, reload=True)