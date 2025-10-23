// components/Button.tsx
import { ReactNode, MouseEvent } from "react"

interface ButtonProps {
  children: ReactNode
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void
  className?: string
  variant?: "default" | "primary" | "danger" | "secondary"
  disabled?: boolean
}

export function Button({
  children,
  onClick,
  className = "",
  variant = "default",
  disabled = false,
}: ButtonProps) {
  const variants = {
    default: "bg-white hover:bg-gray-50 text-gray-700 border-gray-200",
    primary: "bg-blue-600 hover:bg-blue-700 text-white border-blue-600",
    danger: "bg-red-600 hover:bg-red-700 text-white border-red-600",
    secondary: "bg-gray-100 hover:bg-gray-200 text-gray-700 border-gray-300",
  }

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`px-4 py-2 rounded-lg border font-medium text-sm transition-colors flex items-center gap-2 ${
        variants[variant]
      } ${disabled ? "opacity-50 cursor-not-allowed" : ""} ${className}`}
    >
      {children}
    </button>
  )
}