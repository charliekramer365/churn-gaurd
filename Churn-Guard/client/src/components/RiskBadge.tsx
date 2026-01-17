import { cn } from "@/lib/utils";

interface RiskBadgeProps {
  level: string | null;
  score: number;
  className?: string;
}

export function RiskBadge({ level, score, className }: RiskBadgeProps) {
  const normalizedLevel = (level || "low").toLowerCase();
  
  const variants = {
    low: "bg-emerald-50 text-emerald-700 border-emerald-200 ring-emerald-500/20",
    medium: "bg-amber-50 text-amber-700 border-amber-200 ring-amber-500/20",
    high: "bg-rose-50 text-rose-700 border-rose-200 ring-rose-500/20",
  };

  const style = variants[normalizedLevel as keyof typeof variants] || variants.low;

  return (
    <span className={cn(
      "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ring-1 ring-inset shadow-sm",
      style,
      className
    )}>
      <span className={cn(
        "relative flex h-2 w-2",
        normalizedLevel === "high" && "animate-pulse"
      )}>
        <span className={cn(
          "animate-ping absolute inline-flex h-full w-full rounded-full opacity-75",
          normalizedLevel === "low" ? "bg-emerald-400" :
          normalizedLevel === "medium" ? "bg-amber-400" : "bg-rose-400"
        )}></span>
        <span className={cn(
          "relative inline-flex rounded-full h-2 w-2",
          normalizedLevel === "low" ? "bg-emerald-500" :
          normalizedLevel === "medium" ? "bg-amber-500" : "bg-rose-500"
        )}></span>
      </span>
      {normalizedLevel.charAt(0).toUpperCase() + normalizedLevel.slice(1)} Risk ({score})
    </span>
  );
}
