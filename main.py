from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from executor import execute_plan

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],   # frontend access
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/execute")
def execute_task(goal: str):
    steps = [
        "Understand the goal",
        "Generate an outline",
        "Write detailed content",
        "Review and refine output"
    ]

    result = execute_plan(goal, steps)

    return {
        "goal": goal,
        "steps": steps,
        "result": result
    }