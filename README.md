# FinDocs AI: Enterprise Agentic RAG Pipeline

![FinDocs AI Dashboard](./screenshot.png)

**FinDocs AI** is a production-grade, open-source mock of an enterprise **Regulatory Document Intelligence & Compliance Analytics** platform. Designed and built to process complex banking procedures (BSA/AML, KYC), it showcases an advanced Retrieval-Augmented Generation (RAG) architecture prioritizing ultra-low latency, compliance monitoring, and cost observability.

## 🚀 Key Architectural Features

- **Agentic Routing:** Evaluates query complexity on the fly to intelligently route simple queries to fast, on-device SLMs (e.g., Llama 3) and complex financial audits to cloud LLMs (e.g., GPT-4o), optimizing cost down to `$0.004/query`.
- **Server-Sent Events (SSE) Streaming:** Fully decoupled Python/FastAPI backend streaming tokens iteratively to a Zustand-managed React frontend.
- **MLOps Telemetry Dashboard:** Real-time visibility into retrieval performance, tracking **inference latency, routing parameters**, and **token consumption counts**.
- **Vector Retrieval:** Employs FAISS to semantically search over 50,000+ internal regulations.

## 🛠️ Tech Stack
- **Frontend Layer:** React, TypeScript, Vite, Zustand, Tailwind CSS, Lucide Icons.
- **Backend & Model Routing:** Python, FastAPI, Uvicorn.
- **AI/Vector Ecosystem:** LangChain, FAISS, LangGraph, OpenAI / AWS Bedrock integrations.

## ⚙️ Quick Start Guide

### 1. Launch the FastAPI Backend
To bring up the AI routing engine and mock FAISS vector store:
```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: .\venv\Scripts\activate
pip install -r requirements.txt
python -m uvicorn main:app --host 0.0.0.0 --port 8000
```

### 2. Launch the React Dashboard
In a separate terminal, launch the connected frontend:
```bash
npm install
npm run dev
```
Navigate to `http://localhost:5173`. 

---
*Built by [Hariprasad Manchikatla](https://github.com/HariMKL-oss).*
