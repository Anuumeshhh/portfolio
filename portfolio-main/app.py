from pathlib import Path
from fastapi import FastAPI, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
import httpx
from pydantic import BaseModel
from slowapi import Limiter, _rate_limit_exceeded_handler
from slowapi.util import get_remote_address
from slowapi.errors import RateLimitExceeded
from dotenv import load_dotenv
import os

load_dotenv()

BASE_DIR = Path(__file__).resolve().parent

app = FastAPI(
    title="Anumesh Adhikari Portfolio API",
    description="Backend API and static server for Anumesh Adhikari's developer portfolio.",
    version="1.0.0",
)

# Rate limiter
limiter = Limiter(key_func=get_remote_address)
app.state.limiter = limiter
app.add_exception_handler(RateLimitExceeded, _rate_limit_exceeded_handler)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/api/health")
def health_check():
    return {"status": "ok", "developer": "Anumesh Adhikari", "github": "https://github.com/Anuumeshhh"}


@app.get("/api/profile")
def get_profile():
    return {
        "name": "Anumesh Adhikari",
        "location": "Itahari, Koshi Province, Nepal",
        "education": "Class 11 PCM",
        "community": "Koshi Tech Circle",
        "github": "https://github.com/Anuumeshhh",
        "focus": ["Python", "FastAPI", "Flask", "Django", "WebSockets", "PHP", "JavaScript", "Interactive UI"],
    }


@app.get("/api/projects")
def get_projects():
    return [
        {
            "id": "rapidaid",
            "title": "RapidAid",
            "stack": ["FastAPI", "WebSockets", "Leaflet", "Python", "JavaScript"],
            "github": "https://github.com/Anuumeshhh/rapidaid",
        },
        {
            "id": "imposter-game",
            "title": "Guess the Imposter",
            "stack": ["Python", "FastAPI", "WebSockets", "JavaScript"],
            "github": "https://github.com/Anuumeshhh/imposter-game",
        },
        {
            "id": "signal-reader",
            "title": "Signal Reader",
            "stack": ["Python"],
            "github": "https://github.com/Anuumeshhh/signal-reader",
        },
        {
            "id": "callanuu",
            "title": "CallAnuu",
            "stack": ["HTML5", "CSS3", "JavaScript"],
            "github": "https://github.com/Anuumeshhh/CallAnuu",
        },
    ]


# CallAnuu notification endpoint
class MessagePayload(BaseModel):
    message: str
    sender: str
    recipient: str


# Get topic URL from environment variable with fallback
NTFY_TOPIC_URL = os.getenv("NTFY_TOPIC_URL", "https://ntfy.sh/Ragerdebest")

TOPICS = {
    "anumesh": NTFY_TOPIC_URL,
}


@app.post("/send")
@limiter.limit("5/minute")
async def send_ntfy(request: Request, payload: MessagePayload):
    recipient_key = payload.recipient.lower()
    if recipient_key not in TOPICS:
        raise HTTPException(status_code=400, detail="Unknown recipient")

    topic_url = TOPICS[recipient_key]
    full_message = f"From: {payload.sender}\n\n{payload.message}"

    async with httpx.AsyncClient(timeout=10.0) as client:
        try:
            response = await client.post(
                topic_url,
                content=full_message.encode("utf-8"),
                headers={
                    "Title": f"Message for {payload.recipient.capitalize()}",
                    "Tags": "incoming_envelope",
                    "Priority": "default",
                },
            )
        except httpx.ConnectError:
            raise HTTPException(status_code=502, detail="Could not connect to notification service")
        except httpx.TimeoutException:
            raise HTTPException(status_code=504, detail="Notification service timeout")
        except httpx.HTTPError as e:
            raise HTTPException(status_code=502, detail=f"Notification service error: {str(e)}")

    if response.status_code >= 400:
        raise HTTPException(status_code=502, detail="Notification service error")
    return {"status": "success", "recipient": payload.recipient.capitalize()}


app.mount("/css", StaticFiles(directory=BASE_DIR / "css"), name="css")
app.mount("/js", StaticFiles(directory=BASE_DIR / "js"), name="js")
app.mount("/assets", StaticFiles(directory=BASE_DIR / "assets"), name="assets")


@app.get("/favicon.ico")
def serve_favicon():
    return FileResponse(BASE_DIR / "assets" / "favicon.svg", media_type="image/svg+xml")


@app.get("/")
def serve_index():
    return FileResponse(BASE_DIR / "index.html")