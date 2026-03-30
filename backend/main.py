import os
from fastapi import FastAPI, UploadFile, File, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from app.chains.router import QAAssistantManager
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

app = FastAPI(title="UXTest AI - Black Box QA Copilot", description="Generative AI backend for multi-task QA.")

# CORS settings to allow Next.js app to communicate
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, set to specific frontend URL e.g. ["http://localhost:3000"]
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

assistant_manager = QAAssistantManager()

class AnalyzeRequestText(BaseModel):
    text: str
    session_id: str = "default"

@app.post("/analyze/text")
async def analyze_text(request: AnalyzeRequestText):
    try:
        if not request.text:
            raise HTTPException(status_code=400, detail="Text input is required")
        
        result = await assistant_manager.process_request(text_input=request.text, session_id=request.session_id)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/analyze/image")
async def analyze_image(
    text: str = Form(default=""),
    session_id: str = Form(default="default"),
    file: UploadFile = File(...)
):
    try:
        # Read file content safely
        content = await file.read()
        if not text:
            text = "Please analyze this image."
            
        result = await assistant_manager.process_request(text_input=text, image_bytes=content, mime_type=file.content_type, session_id=session_id)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/health")
def health_check():
    return {"status": "ok"}
