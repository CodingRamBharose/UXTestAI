import os
import json
from datetime import datetime
from langchain_community.vectorstores import FAISS
from langchain_google_genai import GoogleGenerativeAIEmbeddings
from langchain_core.documents import Document

class VectorStoreManager:
    def __init__(self, index_path: str = "faiss_index"):
        self.index_path = index_path
        self.embeddings = GoogleGenerativeAIEmbeddings(
            model="models/gemini-embedding-001",
            google_api_key=os.getenv("GOOGLE_API_KEY")
        )
        self.vector_store = self._init_or_load_store()

    def _init_or_load_store(self):
        """Loads existing FAISS index or creates a new one."""
        if os.path.exists(self.index_path):
            try:
                return FAISS.load_local(self.index_path, self.embeddings, allow_dangerous_deserialization=True)
            except Exception as e:
                print(f"Failed to load existing FAISS index: {e}, creating a new one.")
        
        # Initialize an empty FAISS index using a dummy document
        # FAISS needs at least 1 document to initialize from texts
        dummy_doc = Document(page_content="System Initialized.", metadata={"task": "system", "timestamp": str(datetime.now())})
        vs = FAISS.from_documents([dummy_doc], self.embeddings)
        vs.save_local(self.index_path)
        return vs

    def save_artifact(self, session_id: str, task_category: str, input_text: str, result_json: dict):
        """Saves a generated QA artifact to the Vector DB."""
        # Convert the JSON output into a searchable string format
        content_to_embed = f"Session: {session_id}\nTask: {task_category}\nOriginal Request: {input_text}\n"
        content_to_embed += f"Result Generated:\n{json.dumps(result_json, indent=2)}"
        
        doc = Document(
            page_content=content_to_embed,
            metadata={
                "session_id": session_id,
                "task": task_category,
                "timestamp": str(datetime.now())
            }
        )
        
        self.vector_store.add_documents([doc])
        # Persist to disk
        self.vector_store.save_local(self.index_path)
        
    def query_similar_history(self, session_id: str, query: str, k: int = 3) -> str:
        """Retrieves similar past testing artifacts to provide context."""
        try:
            # We filter by session_id to only retrieve history for this user/session context
            # However some FAISS setups don't natively filter nicely, so we'll just query globally 
            # and format the most relevant ones.
            docs = self.vector_store.similarity_search(query, k=k)
            
            # Filter matches by session strictly, or just use semantic matches 
            # For this QA Copilot, it's cool to fetch any prior similar bugs even from other sessions!
            if not docs:
                return "No prior test histories found in Vector DB."
                
            context = "--- PAST VECTOR DB HISTORY FOR CONTEXT ---\n"
            for d in docs:
                if d.metadata.get("task") != "system":
                    context += f"Prior {d.metadata.get('task')} (Session {d.metadata.get('session_id')}):\n{d.page_content}\n\n"
                    
            return context
        except Exception as e:
            return f"Error retrieving from FAISS: {str(e)}"
