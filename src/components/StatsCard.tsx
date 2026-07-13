"use client";
import { cn } from "@/lib/utils";

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: string;
  change?: string;
  changeType?: "positive" | "negative" | "neutral";
  className?: string;
}

export function StatsCard({ title, value, icon, change, changeType = "neutral", className }: StatsCardProps) {
  return (
    <div className={cn("bg-white rounded-xl border border-gray-100 p-6 hover:shadow-md transition-shadow", className)}>
      <div className="flex items-center justify-between mb-4">
        <div className="w-10 h-10 rounded-lg bg-primary-50 flex items-center justify-center text-xl">
          {icon}
        </div>
        {change && (
          <span
            className={cn(
              "text-xs font-medium px-2 py-1 rounded-full",
              changeType === "positive" && "bg-emerald-50 text-emerald-600",
              changeType === "negative" && "bg-red-50 text-red-600",
              changeType === "neutral" && "bg-gray-50 text-gray-600"
            )}
          >
            {change}
          </span>
        )}
      </div>
      <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">{title}</p>
      <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
    </div>
  );
}
