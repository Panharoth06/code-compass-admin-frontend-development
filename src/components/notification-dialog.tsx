// components/notification-dialog.tsx
"use client"

import { UserPlus, FileText, Award, Package } from "lucide-react"

interface Notification {
  id: string
  type: "creator_request" | "problem_submission" | "badge_submission" | "package_submission" | "general"
  title: string
  message: string
  sender: string
  senderEmail: string
  status: "Pending" | "Approved" | "Rejected" | "Read"
  createdDate: string
  priority: "Low" | "Medium" | "High"
}

interface NotificationDialogProps {
  notification: Notification | null
  open: boolean
  onClose: () => void
  onApprove?: (notificationId: string) => void
  onReject?: (notificationId: string) => void
}

const getTypeIcon = (type: string) => {
  switch (type) {
    case "creator_request": return UserPlus
    case "problem_submission": return FileText
    case "badge_submission": return Award
    case "package_submission": return Package
    default: return FileText
  }
}

const getTypeConfig = (type: string) => {
  switch (type) {
    case "creator_request":
      return { color: "bg-blue-500", bg: "bg-blue-50", text: "text-blue-700", label: "Creator Request" }
    case "problem_submission":
      return { color: "bg-green-500", bg: "bg-green-50", text: "text-green-700", label: "Problem Submission" }
    case "badge_submission":
      return { color: "bg-purple-500", bg: "bg-purple-50", text: "text-purple-700", label: "Badge Submission" }
    case "package_submission":
      return { color: "bg-orange-500", bg: "bg-orange-50", text: "text-orange-700", label: "Package Submission" }
    default:
      return { color: "bg-gray-500", bg: "bg-gray-50", text: "text-gray-700", label: "General" }
  }
}

const getStatusConfig = (status: string) => {
  switch (status) {
    case "Pending": return { bg: "bg-yellow-50", text: "text-yellow-700", border: "border-yellow-200" }
    case "Approved": return { bg: "bg-green-50", text: "text-green-700", border: "border-green-200" }
    case "Rejected": return { bg: "bg-red-50", text: "text-red-700", border: "border-red-200" }
    case "Read": return { bg: "bg-gray-50", text: "text-gray-600", border: "border-gray-200" }
    default: return { bg: "bg-gray-50", text: "text-gray-600", border: "border-gray-200" }
  }
}

const getPriorityConfig = (priority: string) => {
  switch (priority) {
    case "High": return { bg: "bg-red-50", text: "text-red-700", border: "border-red-200", dot: "bg-red-500" }
    case "Medium": return { bg: "bg-yellow-50", text: "text-yellow-700", border: "border-yellow-200", dot: "bg-yellow-500" }
    case "Low": return { bg: "bg-green-50", text: "text-green-700", border: "border-green-200", dot: "bg-green-500" }
    default: return { bg: "bg-gray-50", text: "text-gray-600", border: "border-gray-200", dot: "bg-gray-500" }
  }
}

export function NotificationDialog({ notification, open, onClose, onApprove, onReject }: NotificationDialogProps) {
  if (!notification || !open) return null

  const IconComponent = getTypeIcon(notification.type)
  const typeConfig = getTypeConfig(notification.type)
  const statusConfig = getStatusConfig(notification.status)
  const priorityConfig = getPriorityConfig(notification.priority)
  const isPending = notification.status === "Pending"

  const handleApprove = () => {
    if (onApprove) {
      onApprove(notification.id)
    }
  }

  const handleReject = () => {
    if (onReject) {
      onReject(notification.id)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl mx-4 max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="border-b border-gray-100 px-6 py-4">
          <div className="flex items-start gap-4">
            <div className={`p-3 ${typeConfig.bg} rounded-lg`}>
              <IconComponent className={`h-6 w-6 ${typeConfig.color.replace('bg-', 'text-')}`} />
            </div>
            <div className="flex-1 min-w-0">
              <h2 className="text-xl font-semibold text-gray-900 mb-2">{notification.title}</h2>
              <div className="flex flex-wrap gap-2">
                <span className={`px-3 py-1 rounded-full text-sm font-medium border ${typeConfig.bg} ${typeConfig.text} ${typeConfig.bg.replace('bg-', 'border-').replace('50', '200')}`}>
                  {typeConfig.label}
                </span>
                <span className={`px-3 py-1 rounded-full text-sm font-medium border ${priorityConfig.bg} ${priorityConfig.text} ${priorityConfig.border}`}>
                  <span className={`inline-block w-2 h-2 rounded-full mr-2 ${priorityConfig.dot}`}></span>
                  {notification.priority} Priority
                </span>
                <span className={`px-3 py-1 rounded-full text-sm font-medium border ${statusConfig.bg} ${statusConfig.text} ${statusConfig.border}`}>
                  {notification.status}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 max-h-96 overflow-y-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div className="space-y-1">
              <div className="text-sm font-medium text-gray-500">From</div>
              <div className="text-gray-900">{notification.sender}</div>
            </div>
            <div className="space-y-1">
              <div className="text-sm font-medium text-gray-500">Email</div>
              <div className="text-gray-900">{notification.senderEmail}</div>
            </div>
            <div className="space-y-1">
              <div className="text-sm font-medium text-gray-500">Date</div>
              <div className="text-gray-900">{new Date(notification.createdDate).toLocaleDateString()}</div>
            </div>
            <div className="space-y-1">
              <div className="text-sm font-medium text-gray-500">Type</div>
              <div className="text-gray-900">{typeConfig.label}</div>
            </div>
          </div>

          <div className="space-y-2">
            <div className="text-sm font-medium text-gray-500">Message</div>
            <div className="p-4 bg-gray-50 rounded-lg text-gray-800 leading-relaxed">
              {notification.message}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-gray-100 px-6 py-4 bg-gray-50">
          <div className="flex justify-end gap-3">
            <button
              onClick={onClose}
              className="px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Close
            </button>
            {isPending && onReject && (
              <button
                onClick={handleReject}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                Reject
              </button>
            )}
            {isPending && onApprove && (
              <button
                onClick={handleApprove}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Approve
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}