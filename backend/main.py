from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from sse_starlette.sse import EventSourceResponse
import asyncio
import time
import json
import random

app = FastAPI(title="FinDocs AI Backend")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mocked LangGraph & FAISS logic for demonstration
@app.post("/api/chat/stream")
async def chat_stream(request: Request):
    data = await request.json()
    query = data.get("query", "")
    
    async def event_generator():
        start_time = time.time()
        
        # 1. Routing Simulation (LangGraph classifier node)
        is_complex = len(query) > 30 or "audit" in query.lower() or "aml" in query.lower()
        routing = "Tier 3 (GPT-4o)" if is_complex else "Tier 1 (Llama 3.2)"
        
        # 2. FAISS Retrieval Simulation
        await asyncio.sleep(0.6)  # Simulated retrieval latency
        retrieval_latency = round(time.time() - start_time, 2)
        
        mock_chunks = [
            {"id": "CHK-091", "source": "BSA_AML_Policy_2025.pdf", "score": 0.92},
            {"id": "CHK-112", "source": "KYC_Requirements_v4.pdf", "score": 0.88},
            {"id": "CHK-055", "source": "Audit_Standards_Q1.pdf", "score": 0.81}
        ]
        
        cost_simulated = f"${(150 * 0.00003):.4f}" if is_complex else f"${(150 * 0.000001):.5f}"
        
        # Yield retrieval metadata first
        yield_meta = {
            "type": "metadata",
            "chunks": mock_chunks,
            "telemetry": {
                "routing": routing,
                "latency": f"{retrieval_latency}s (Retrieval)",
                "cost": cost_simulated,
                "tokens": 0
            }
        }
        yield {"data": json.dumps(yield_meta)}
        
        # 3. Generation Simulation
        response_text = f"Based on the internal **BSA/AML Guidelines** and **KYC Procedures**, here is the extracted information regarding your query: '{query}'\n\n* Required compliance checks MUST be enforced for high-risk accounts.\n* Please review chunk `CHK-091` for exact legal definitions.\n\nAutomated monitoring systems correctly identified the pattern."
        words = response_text.split(" ")
        
        current_tokens = 0
        for i, word in enumerate(words):
            await asyncio.sleep(random.uniform(0.02, 0.06))
            current_tokens += 1
            
            chunk_data = {
                "type": "content",
                "delta": word + " "
            }
            if i % 5 == 0 or i == len(words) - 1:
                chunk_data["telemetry"] = {
                    "tokens": current_tokens,
                    "latency": f"{round(time.time() - start_time, 2)}s"
                }
                
            yield {"data": json.dumps(chunk_data)}
        
        # Final event closing
        yield {"data": json.dumps({"type": "done", "telemetry": {
            "tokens": current_tokens,
            "latency": f"{round(time.time() - start_time, 2)}s (Total)"
        }})}

    return EventSourceResponse(event_generator())
