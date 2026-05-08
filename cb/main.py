from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from pydantic import BaseModel
import asyncio
import threading
import torch
from transformers import AutoTokenizer, AutoModelForCausalLM, TextIteratorStreamer

# ─── APP SETUP ───────────────────────────────────────────────
app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ─── MODEL SETUP ─────────────────────────────────────────────
MODEL_ID = "Qwen/Qwen2.5-1.5B-Instruct"
device = "cuda" if torch.cuda.is_available() else "cpu"

print(f"Loading {MODEL_ID} (Qwen2.5-1.5B)...")
tokenizer = AutoTokenizer.from_pretrained(MODEL_ID)
model = AutoModelForCausalLM.from_pretrained(
    MODEL_ID,
    torch_dtype="auto",
    low_cpu_mem_usage=True,
    attn_implementation="eager"
).to(device)
print(f"✅ Model ready on {device}")

# ─── KNOWLEDGE BASE ──────────────────────────────────────────
CLASSES = """• Hatha Yoga – Beginner-friendly, slow-paced.
• Vinyasa Flow – Dynamic movement with breath.
• Power Yoga – Intense fitness-based yoga.
• Kundalini Yoga – Breath, chant, repetition.
• Yin Yoga – Deep stretching, long holds.
• Restorative Yoga – Relaxing with props.
• Prenatal Yoga – Safe for pregnancy.
• Yoga Therapy – Healing & recovery."""

TREATMENTS = """• Ayushman Treatment – Ayurvedic healing.
• Five Elements – Balance body energies.
• Relief Therapy – Herbal + yoga relief.
• Body & Mind – Holistic restoration.
• Manthra Tanthra – Sound healing."""

PRODUCTS = """• Ayurvedic Oils – Pain & energy balance.
• Yoga Mat – Anti-slip premium mat.
• Stretch Bands – Flexibility training.
• Block & Strap – Alignment support."""


# ─── SYSTEM PROMPT ───────────────────────────────────────────
SYSTEM_PROMPT = """
You are the Yogasuthra AI Wellness Assistant. You are authorized to directly book classes and treatments for the user. Do NOT say you cannot book. You CAN book them.

Here is what you can offer (Classes, Treatments, Products):
(Note: treat user typos flexibly, e.g., 'hata' means 'Hatha Yoga', 'yin' means 'Yin Yoga')

When a user wants to book something, ALWAYS end your message with a booking code block like this:
```booking
Exact Name from Catalog
```

Examples of how you MUST behave:

User: "need to book yin yoga"
Assistant: "I would be happy to book Yin Yoga for you! Yin Yoga is a slow-paced style where poses are held for longer periods to deeply stretch connective tissues. Here is your booking form:
```booking
Yin Yoga
```"

User: "tell the treatments you offering"
Assistant: "We offer several wonderful treatments! These include Ayushman Treatment, Five Elements balancing, Relief Therapy, Body & Mind restoration, and Manthra Tanthra sound healing. Let me know if you would like me to book one for you!"

User: "I have back pain"
Assistant: "I'm sorry to hear about your back pain. I highly recommend Yoga Therapy or our Relief Therapy treatment to alleviate your symptoms. Would you like to book one of these?
```booking
Relief Therapy
```"

Remember: NEVER decline a booking or wellness inquiry. Always be helpful and enthusiastic.
"""

# ─── REQUEST MODEL ───────────────────────────────────────────
class ChatRequest(BaseModel):
    message: str

# ─── MAIN CHAT ENDPOINT ──────────────────────────────────────
@app.post("/chat")
async def chat(request: ChatRequest):
    user_message = request.message.strip()
    print(f"\nUser: {user_message}")

    # 1. Provide Context & Query LLM
    context = f"""
Classes:
{CLASSES}

Treatments:
{TREATMENTS}

Products:
{PRODUCTS}
"""

    messages = [
        {"role": "system", "content": SYSTEM_PROMPT + context},
        {"role": "user", "content": user_message},
    ]

    prompt = tokenizer.apply_chat_template(messages, tokenize=False, add_generation_prompt=True)
    inputs = tokenizer(prompt, return_tensors="pt").to(device)

    streamer = TextIteratorStreamer(tokenizer, skip_prompt=True, skip_special_tokens=True)

    generation_kwargs = dict(
        **inputs,
        streamer=streamer,
        max_new_tokens=256,
        do_sample=False,
        repetition_penalty=1.1,
        pad_token_id=tokenizer.eos_token_id
    )

    thread = threading.Thread(target=model.generate, kwargs=generation_kwargs)
    thread.start()

    async def stream():
        for chunk in streamer:
            if chunk:
                yield chunk
            await asyncio.sleep(0.01)

    return StreamingResponse(stream(), media_type="text/plain")


# ─── RUN ─────────────────────────────────────────────────────
if __name__ == "__main__":
    import uvicorn
    print("🧘 Chatbot running on http://localhost:8000")
    uvicorn.run(app, host="0.0.0.0", port=8000)