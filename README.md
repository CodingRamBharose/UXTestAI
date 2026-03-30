# UXTest AI - Black Box QA Copilot

UXTest AI is a powerful, full-stack Generative AI application designed for QA Engineers, Designers, and Product Managers. It leverages Gemini 2.5 Flash to automatically generate comprehensive Functional Test Suites, Desktop/Mobile Responsive Matrices, UX/Accessibility Audits, Exploratory Testing Scenarios, and structured Bug Defect tickets from natural language or uploaded mockups.

## Features
- **Multimodal AI Vision**: Upload application screenshots/wireframes for instant UX/UI and Bug validation.
- **Auto-Formatting Engine**: Powered by LangChain, FastAPI, and Pydantic robust structured schemas.
- **RAG Memory Network**: Automatically syncs test artifacts to a long-term FAISS Vector Database for cross-session contextual recall.
- **Dynamic Workspaces**: Beautiful, responsive, glowing React UI that dynamically compiles glowing CSS matrices based on the exact Pydantic structured intelligence output by the LLM.

## Tech Stack
* **Frontend**: Next.js 14, React, Tailwind CSS, Framer Motion, Axios, html-to-image
* **Backend**: FastAPI, Python 3.12, Uvicorn, LangChain, Pydantic
* **AI & Memory**: Google GenAI (`gemini-2.5-flash`), FAISS Vector Database

## Prerequisites
- Node.js (v18+)
- Python (3.12+)
- Google AI Studio API Key

## Getting Started

### 1. Clone the repository
```bash
git clone <repository_url>
cd uxtest-ai
```

### 2. Configure Environment Variables
Inside the `backend/` directory, create a `.env` file and add your Google Gemini API key:
```env
GOOGLE_API_KEY="your_api_key_here"
```

### 3. Start the Backend (FastAPI)
```bash
cd backend
python -m venv venv

# Windows
.\venv\Scripts\activate
# Mac/Linux
source venv/bin/activate

pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

### 4. Start the Frontend (Next.js)
Open a new terminal window:
```bash
cd frontend
npm install
npm run dev
```

Navigate to `http://localhost:3000` to start using your personal QA companion!

## 🚀 Future Roadmap
We are actively building integrations to fully automate QA and Defect pipelines inside modern Agile squads:

- **Figma Auto-Audit API**: Paste a Figma URL into the chat. The orchestrator will automatically pull vector nodes, extract layout data, and autonomously run WCAG and responsive UI audits without needing manual screenshot uploads.
- **Playwright / Cypress E2E Generators**: Instead of generating purely natural language Functional Test Suites, the system will instantly compile executable Playwright or Cypress TypeScript files mapped directly to the user story, ready to launch.
- **Autopilot Jira Webhooks**: Generated Defect Reports and Bug Matrices will feature a 1-click 'Push to Jira' button, instantly mapping the parsed JSON payload to Jira Cloud via OAuth webhooks to populate Sprint boards natively.
