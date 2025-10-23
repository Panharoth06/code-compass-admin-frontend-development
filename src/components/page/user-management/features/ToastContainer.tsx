// components/ToastContainer.tsx
import { useEffect } from "react"
import { X } from "lucide-react"

export interface Toast {
  id: number
  title: string
  description?: string
  type: "success" | "error" | "warning"
}

interface ToastContainerProps {
  toasts: Toast[]
  removeToast: (id: number) => void
}

export function ToastContainer({ toasts, removeToast }: ToastContainerProps) {
  useEffect(() => {
    const timers = toasts.map((toast) => setTimeout(() => removeToast(toast.id), 4000))
    return () => timers.forEach(clearTimeout)
  }, [toasts, removeToast])

  return (
    <div className="fixed top-6 right-6 flex flex-col gap-3 z-50">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`px-4 py-3 rounded-lg shadow-lg text-white font-medium border-l-4 ${
            toast.type === "error"
              ? "bg-red-500 border-red-700"
              : toast.type === "warning"
                ? "bg-yellow-500 border-yellow-700"
                : "bg-green-500 border-green-700"
          }`}
        >
          <div className="flex justify-between items-start">
            <div>
              <div className="font-semibold">{toast.title}</div>
              {toast.description && <div className="text-sm opacity-90 mt-1">{toast.description}</div>}
            </div>
            <button onClick={() => removeToast(toast.id)} className="ml-4 text-white/80 hover:text-white">
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}