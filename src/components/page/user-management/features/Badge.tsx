// components/Badge.tsx
import { ReactNode } from "react"

interface BadgeProps {
  children: ReactNode
  variant?: "default" | "secondary" | "destructive" | "warning"
}

export function Badge({ children, variant = "default" }: BadgeProps) {
  const variants = {
    default: "bg-green-100 text-green-800 border-green-200",
    secondary: "bg-blue-100 text-blue-800 border-blue-200",
    destructive: "bg-red-100 text-red-800 border-red-200",
    warning: "bg-yellow-100 text-yellow-800 border-yellow-200",
  }

  return (
    <span className={`px-3 py-1 rounded-full text-xs font-medium border ${variants[variant]}`}>
      {children}
    </span>
  )
}