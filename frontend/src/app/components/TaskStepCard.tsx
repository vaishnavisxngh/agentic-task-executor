import { CheckCircle, Loader2 } from "lucide-react";

interface TaskStepCardProps {
  stepNumber: number;
  stepName: string;
  output: string;
  status: "pending" | "running" | "completed";
}

export function TaskStepCard({ stepNumber, stepName, output, status }: TaskStepCardProps) {
  return (
    <div className="border border-neutral-700 rounded-lg bg-neutral-800/50 p-6 backdrop-blur-sm">
      <div className="flex items-start gap-3 mb-4">
        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-neutral-700 text-neutral-200 shrink-0">
          {status === "completed" ? (
            <CheckCircle className="w-5 h-5 text-green-400" />
          ) : status === "running" ? (
            <Loader2 className="w-5 h-5 animate-spin text-blue-400" />
          ) : (
            <span className="text-sm">{stepNumber}</span>
          )}
        </div>
        <div className="flex-1">
          <h3 className="text-neutral-200 mb-2">{stepName}</h3>
          {status === "pending" ? (
            <p className="text-neutral-500 italic">Waiting...</p>
          ) : (
            <div className="bg-neutral-900/60 border border-neutral-700 rounded p-4">
              <pre className="text-neutral-300 text-sm whitespace-pre-wrap font-mono">
                {output || "Executing..."}
              </pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
