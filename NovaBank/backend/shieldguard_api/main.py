from fastapi import FastAPI

app = FastAPI(
    title="ShieldGuard API",
    version="1.0"
)


@app.get("/")
def root():
    return {
        "message": "ShieldGuard Running"
    }