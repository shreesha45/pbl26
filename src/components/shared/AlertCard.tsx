import { AlertCircle, AlertTriangle, Info } from "lucide-react";
import { cn } from "@/lib/utils";

interface AlertCardProps {
  type: string;
  severity: "low" | "medium" | "high";
  message: string;
  date: string;
  isRead: boolean;
}

export default function AlertCard({ severity, message, date, isRead }: AlertCardProps) {
  const getSeverityStyles = () => {
    switch (severity) {
      case "high":
        return "border-l-destructive bg-destructive/5 text-destructive";
      case "medium":
        return "border-l-amber-500 bg-amber-500/5 text-amber-600 dark:text-amber-500";
      case "low":
      default:
        return "border-l-blue-500 bg-blue-500/5 text-blue-600 dark:text-blue-500";
    }
  };

  const Icon = severity === "high" ? AlertCircle : severity === "medium" ? AlertTriangle : Info;

  return (
    <div className={cn(
      "flex items-start gap-4 p-4 rounded-lg border border-l-4 shadow-sm mb-3 transition-all",
      getSeverityStyles(),
      isRead ? "opacity-70" : "opacity-100 font-medium"
    )}>
      <div className="mt-0.5">
        <Icon className="h-5 w-5" />
      </div>
      <div className="flex-1 space-y-1">
        <p className={cn("text-sm leading-tight text-foreground", !isRead && "font-semibold")}>
          {message}
        </p>
        <p className="text-xs text-muted-foreground opacity-80">{date}</p>
      </div>
    </div>
  );
}