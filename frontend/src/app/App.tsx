import { useState } from "react";
import { TaskStepCard } from "./components/TaskStepCard";
import { Button } from "./components/ui/button";
import { Textarea } from "./components/ui/textarea";
import { Play } from "lucide-react";

interface TaskStep {
  stepNumber: number;
  stepName: string;
  output: string;
  status: "pending" | "running" | "completed";
}

export default function App() {
  const [taskGoal, setTaskGoal] = useState("");
  const [isExecuting, setIsExecuting] = useState(false);
  const [steps, setSteps] = useState<TaskStep[]>([]);

  /* ---------------- BACKEND CALL ---------------- */

  const executeTaskFromBackend = async (goal: string) => {
    const response = await fetch(
      "http://127.0.0.1:8000/execute?goal=" + encodeURIComponent(goal),
      { method: "POST" }
    );

    if (!response.ok) {
      throw new Error("Backend error");
    }

    return response.json();
  };

  /* ---------------- HANDLE EXECUTION ---------------- */

  const handleExecute = async () => {
    if (!taskGoal.trim() || isExecuting) return;

    setIsExecuting(true);
    setSteps([]);

    try {
      const data = await executeTaskFromBackend(taskGoal);

      // Convert backend response → frontend format
      const formattedSteps: TaskStep[] = data.result.map(
        (item: any, index: number) => ({
          stepNumber: index + 1,
          stepName: item.step,
          output: item.output,
          status: "completed",
        })
      );

      setSteps(formattedSteps);
    } catch (error) {
      console.error(error);
      alert("Failed to execute task");
    } finally {
      setIsExecuting(false);
    }
  };

  const handleReset = () => {
    setTaskGoal("");
    setSteps([]);
    setIsExecuting(false);
  };

  /* ---------------- UI ---------------- */

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100">
      <div className="max-w-5xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-neutral-100 mb-2">Agentic Task Executor</h1>
          <p className="text-neutral-400">
            Enter a high-level goal and watch the AI agent break it down into
            executable steps
          </p>
        </div>

        {/* Input */}
        <div className="mb-8 space-y-4">
          <label className="block text-neutral-300">
            Enter your task goal
          </label>
          <Textarea
            value={taskGoal}
            onChange={(e) => setTaskGoal(e.target.value)}
            placeholder='Example: "Create a structured report on renewable energy trends in India"'
            className="min-h-[120px] bg-neutral-900 border-neutral-700"
            disabled={isExecuting}
          />

          <div className="flex gap-3">
            <Button
              onClick={handleExecute}
              disabled={!taskGoal.trim() || isExecuting}
              className="bg-blue-600 hover:bg-blue-700"
            >
              <Play className="w-4 h-4 mr-2" />
              {isExecuting ? "Executing..." : "Execute Task"}
            </Button>

            {steps.length > 0 && (
              <Button
                onClick={handleReset}
                variant="outline"
                className="border-neutral-700"
              >
                Reset
              </Button>
            )}
          </div>
        </div>

        {/* Results */}
        {steps.length > 0 && (
          <div className="space-y-4">
            <div className="flex justify-between text-sm text-neutral-400">
              <span>Execution Steps</span>
              <span>{steps.length} / {steps.length} completed</span>
            </div>

            {steps.map((step) => (
              <TaskStepCard
                key={step.stepNumber}
                stepNumber={step.stepNumber}
                stepName={step.stepName}
                output={step.output}
                status={step.status}
              />
            ))}
          </div>
        )}

        {/* Empty State */}
        {steps.length === 0 && !isExecuting && (
          <div className="mt-16 text-center text-neutral-500">
            Enter a task goal and click “Execute Task” to begin
          </div>
        )}
      </div>
    </div>
  );
}