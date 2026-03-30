import os
from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    GOOGLE_API_KEY: str = "placeholder_key" # Replace placeholder with your real API key or define in .env
    
    class Config:
        env_file = ".env"

settings = Settings()
