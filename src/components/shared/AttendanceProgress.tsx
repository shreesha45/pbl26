import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

interface AttendanceProgressProps {
  subject: string;
  percentage: number;
}

export default function AttendanceProgress({ subject, percentage }: AttendanceProgressProps) {
  const getProgressColor = () => {
    if (percentage >= 75) return "bg-green-500";
    if (percentage >= 60) return "bg-amber-500";
    return "bg-destructive";
  };

  return (
    <div className="space-y-2 mb-4">
      <div className="flex justify-between text-sm">
        <span className="font-medium text-foreground truncate max-w-[70%]">{subject}</span>
        <span className={cn(
          "font-semibold",
          percentage >= 75 ? "text-green-600 dark:text-green-500" : 
          percentage >= 60 ? "text-amber-600 dark:text-amber-500" : "text-destructive"
        )}>
          {percentage}%
        </span>
      </div>
      <Progress 
        value={percentage} 
        className="h-2" 
        indicatorClassName={getProgressColor()}
      />
    </div>
  );
}