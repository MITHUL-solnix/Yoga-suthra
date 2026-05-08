from fastapi import FastAPI
from pydantic import BaseModel
from typing import List, Optional
import uvicorn
import asyncio
from fastapi.middleware.cors import CORSMiddleware

from nanobot.agent.loop import AgentLoop
from nanobot.bus.queue import MessageBus
from nanobot.cli.commands import _load_runtime_config, _make_provider

app = FastAPI(title="Nanobot Custom API Bridge")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize standard nanobot components
config = _load_runtime_config(None, None)
bus = MessageBus()
provider = _make_provider(config)

agent_loop = AgentLoop(
    bus=bus,
    provider=provider,
    workspace=config.workspace_path,
    model=config.agents.defaults.model,
    max_iterations=config.agents.defaults.max_tool_iterations,
    context_window_tokens=config.agents.defaults.context_window_tokens,
    web_search_config=config.tools.web.search,
    exec_config=config.tools.exec,
    restrict_to_workspace=config.tools.restrict_to_workspace,
    mcp_servers=config.tools.mcp_servers,
    channels_config=config.channels,
    timezone=config.agents.defaults.timezone,
)

class Message(BaseModel):
    role: str
    content: str

class ChatRequest(BaseModel):
    messages: List[Message]
    session_id: Optional[str] = "api:default"

@app.get("/health")
async def health():
    return {"status": "ok"}

@app.post("/v1/chat/completions")
async def chat_completions(req: ChatRequest):
    user_msg = req.messages[-1].content
    
    # Use internal process_direct to get the agent response
    response_msg = await agent_loop.process_direct(user_msg, req.session_id)
    
    return {
        "choices": [
            {
                "message": {
                    "role": "assistant",
                    "content": response_msg.content if response_msg else ""
                }
            }
        ]
    }

if __name__ == "__main__":
    print("Starting Nanobot Custom Bridge on http://127.0.0.1:8900 ...")
    uvicorn.run("nanobot_server:app", host="127.0.0.1", port=8900, reload=False)
