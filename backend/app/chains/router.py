import os
import base64
from typing import Optional, Dict
from langchain_core.prompts import PromptTemplate
from langchain_core.messages import HumanMessage
from langchain_google_genai import ChatGoogleGenerativeAI
from app.models.schemas import (
    FunctionalTestSuite,
    ResponsiveAnalysis,
    UXAnalysis,
    ExploratoryGuide,
    BugReport
)
from app.prompts.templates import (
    router_prompt,
    functional_prompt,
    responsive_prompt,
    ux_prompt,
    exploratory_prompt,
    bug_prompt
)
from app.services.vector_db import VectorStoreManager

class QAAssistantManager:
    def __init__(self):
        # Using Gemini 2.5 Flash to support multimodal capabilities
        self.llm = ChatGoogleGenerativeAI(
            model="gemini-2.5-flash",
            temperature=0.2, # Low temp for deterministic QA
            api_key=os.getenv("GOOGLE_API_KEY"), # Will read from env
            max_tokens=8192,
            max_retries=2
        )
        
        # Initialize Vector Database for Long-Term Memory
        self.vector_store = VectorStoreManager()
        
        # Simple In-Memory dict for Short-Term Conversation Memory
        self.session_memories: Dict[str, list] = {}

    def _get_memory(self, session_id: str) -> list:
        if session_id not in self.session_memories:
            self.session_memories[session_id] = []
        return self.session_memories[session_id]

    async def classify_intent(self, user_input: str) -> str:
        """Route the user's request using the base LLM."""
        chain = router_prompt | self.llm
        response = await chain.ainvoke({"input": user_input})
        category = response.content.strip().lower()
        if category not in ["functional_testing", "responsive_testing", "ux_analysis", "exploratory_testing", "bug_report"]:
            return "exploratory_testing"
        return category

    async def process_request(self, text_input: str, image_bytes: Optional[bytes] = None, mime_type: Optional[str] = None, session_id: str = "default"):
        """Main entry point. Handles routing, multimodal vision, memory context, and vector DB."""
        
        # Step 1: Classify intent
        category = await self.classify_intent(text_input)
        
        # Step 2: Retrieve Long-Term Context from FAISS Vector DB
        vector_context = self.vector_store.query_similar_history(session_id, text_input)
        
        # Step 3: Retrieve Short-Term Conversation Memory
        history_list = self._get_memory(session_id)
        history_str = "\n".join([f"{role}: {text}" for role, text in history_list])
        
        # Construct the augmented input embedding everything the AI needs to know
        augmented_input = (
            f"User Request: {text_input}\n\n"
            f"{vector_context}\n\n"
            f"--- RECENT CHAT HISTORY ---\n{history_str}\n"
        )
        
        target_chain = self._get_template_for_category(category)
        schema = self._get_schema_for_category(category)
        llm_with_structure = self.llm.with_structured_output(schema)

        # Step 4: Execution
        if image_bytes and mime_type:
            formatted_text = target_chain.format(input=augmented_input)
            base64_image = base64.b64encode(image_bytes).decode('utf-8')
            msg = HumanMessage(
                content=[
                    {"type": "text", "text": formatted_text},
                    {
                        "type": "image_url",
                        "image_url": {"url": f"data:{mime_type};base64,{base64_image}"}
                    }
                ]
            )
            structured_result = await llm_with_structure.ainvoke([msg])
            
        else:
            # Format text directly
            formatted_text = target_chain.format(input=augmented_input)
            msg = HumanMessage(content=formatted_text)
            structured_result = await llm_with_structure.ainvoke([msg])
            
        # Convert response to dictionary
        result_dict = structured_result.model_dump()
        
        # Step 5: Save execution artifacts asynchronously to Memory and FAISS
        # Save to short term memory
        history_list.append(("Human", text_input))
        history_list.append(("AI", f"Generated {category} artifact."))
        self.session_memories[session_id] = history_list[-10:]
        
        # Save massive artifact to Vector DB
        self.vector_store.save_artifact(
            session_id=session_id, 
            task_category=category, 
            input_text=text_input, 
            result_json=result_dict
        )
            
        return result_dict

    def _get_template_for_category(self, category: str) -> PromptTemplate:
        mapping = {
            "functional_testing": functional_prompt,
            "responsive_testing": responsive_prompt,
            "ux_analysis": ux_prompt,
            "exploratory_testing": exploratory_prompt,
            "bug_report": bug_prompt
        }
        return mapping.get(category, exploratory_prompt)
        
    def _get_schema_for_category(self, category: str):
        mapping = {
            "functional_testing": FunctionalTestSuite,
            "responsive_testing": ResponsiveAnalysis,
            "ux_analysis": UXAnalysis,
            "exploratory_testing": ExploratoryGuide,
            "bug_report": BugReport
        }
        return mapping.get(category, ExploratoryGuide)
