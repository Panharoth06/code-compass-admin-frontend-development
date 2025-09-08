"use client"

import { LucideIcon } from "lucide-react"

interface StatCardProps {
  title: string
  value: string | number
  change?: {
    value: number
    type: "increase" | "decrease"
  }
  icon: LucideIcon
  className?: string
}

// Utility function to merge class names
const cn = (...classes: (string | undefined | false)[]) => classes.filter(Boolean).join(" ")

export function StatCard({ title, value, change, icon: Icon, className }: StatCardProps) {
  return (
    <div
      className={cn(
        "bg-white border border-gray-200 rounded shadow hover:shadow-lg hover:scale-105 transition-all duration-200 cursor-pointer",
        className
      )}
    >
      <div className="p-6 flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500">{title}</p>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
          {change && (
            <p
              className={cn(
                "text-xs font-medium mt-1",
                change.type === "increase" ? "text-green-600" : "text-red-600"
              )}
            >
              {change.type === "increase" ? "+" : "-"}
              {Math.abs(change.value)}%
            </p>
          )}
        </div>
        <div className="p-3 bg-blue-100 rounded-full">
          <Icon className="h-6 w-6 text-blue-600" />
        </div>
      </div>
    </div>
  )
}
