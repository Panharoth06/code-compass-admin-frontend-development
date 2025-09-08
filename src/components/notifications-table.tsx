"use client"

import { useState } from "react"
import {
  Search,
  MoreHorizontal,
  Eye,
  Check,
  X,
  UserPlus,
  FileText,
  Award,
  Package,
} from "lucide-react"

interface Notification {
  id: string
  type:
    | "creator_request"
    | "problem_submission"
    | "badge_submission"
    | "package_submission"
    | "general"
  title: string
  message: string
  sender: string
  senderEmail: string
  status: "Pending" | "Approved" | "Rejected" | "Read"
  createdDate: string
  priority: "Low" | "Medium" | "High"
}

interface NotificationsTableProps {
  notifications: Notification[]
  onViewNotification: (notification: Notification) => void
  onApproveNotification: (notificationId: string) => void
  onRejectNotification: (notificationId: string) => void
  onMarkAsRead: (notificationId: string) => void
}

const getTypeIcon = (type: string) => {
  switch (type) {
    case "creator_request":
      return UserPlus
    case "problem_submission":
      return FileText
    case "badge_submission":
      return Award
    case "package_submission":
      return Package
    default:
      return FileText
  }
}

const badgeStyle = {
  type: {
    creator_request: "bg-blue-100 text-blue-700",
    problem_submission: "bg-green-100 text-green-700",
    badge_submission: "bg-purple-100 text-purple-700",
    package_submission: "bg-orange-100 text-orange-700",
    general: "bg-gray-200 text-gray-700",
  },
  status: {
    Approved: "bg-green-100 text-green-700",
    Pending: "bg-yellow-100 text-yellow-700",
    Rejected: "bg-red-100 text-red-700",
    Read: "bg-gray-100 text-gray-600",
  },
  priority: {
    High: "bg-red-100 text-red-700",
    Medium: "bg-yellow-100 text-yellow-700",
    Low: "bg-gray-100 text-gray-600",
  },
}

export function NotificationsTable({
  notifications,
  onViewNotification,
  onApproveNotification,
  onRejectNotification,
  onMarkAsRead,
}: NotificationsTableProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const [typeFilter, setTypeFilter] = useState("All")
  const [statusFilter, setStatusFilter] = useState("All")
  const [priorityFilter, setPriorityFilter] = useState("All")
  const [dropdownOpen, setDropdownOpen] = useState<string | null>(null)

  const filteredNotifications = notifications.filter((n) => {
    const matchesSearch =
      n.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      n.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
      n.sender.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = typeFilter === "All" || n.type === typeFilter
    const matchesStatus = statusFilter === "All" || n.status === statusFilter
    const matchesPriority =
      priorityFilter === "All" || n.priority === priorityFilter
    return matchesSearch && matchesType && matchesStatus && matchesPriority
  })

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <h2 className="text-xl font-semibold text-gray-900">
          Notifications & Requests
        </h2>
        <div className="flex flex-col sm:flex-row gap-3 flex-1">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-3 py-2 w-full border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          {/* Filters */}
          <div className="flex gap-2">
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500"
            >
              <option value="All">All Types</option>
              <option value="creator_request">Creator Requests</option>
              <option value="problem_submission">Problem Submissions</option>
              <option value="badge_submission">Badge Submissions</option>
              <option value="package_submission">Package Submissions</option>
              <option value="general">General</option>
            </select>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500"
            >
              <option value="All">All Status</option>
              <option value="Pending">Pending</option>
              <option value="Approved">Approved</option>
              <option value="Rejected">Rejected</option>
              <option value="Read">Read</option>
            </select>
            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
              className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500"
            >
              <option value="All">All Priorities</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="text-sm text-gray-600 border-b border-gray-200">
              <th className="py-3 px-3 font-medium">Notification</th>
              <th className="py-3 px-3 font-medium">Type</th>
              <th className="py-3 px-3 font-medium">Sender</th>
              <th className="py-3 px-3 font-medium">Priority</th>
              <th className="py-3 px-3 font-medium">Status</th>
              <th className="py-3 px-3 font-medium">Date</th>
              <th className="py-3 px-3 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            {filteredNotifications.length === 0 && (
              <tr>
                <td
                  colSpan={7}
                  className="text-center py-12 text-gray-400 text-base"
                >
                  No notifications found
                </td>
              </tr>
            )}
            {filteredNotifications.map((n) => {
              const Icon = getTypeIcon(n.type)
              const isPending = n.status === "Pending"
              return (
                <tr
                  key={n.id}
                  className={`border-b border-gray-100 transition ${
                    isPending ? "bg-blue-50" : "hover:bg-gray-50"
                  }`}
                >
                  {/* Notification Info */}
                  <td className="py-3 px-3">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-full bg-blue-100">
                        <Icon className="h-4 w-4 text-blue-600" />
                      </div>
                      <div className="truncate max-w-xs">
                        <div
                          className={`text-gray-900 ${
                            isPending ? "font-semibold" : "font-medium"
                          }`}
                        >
                          {n.title}
                        </div>
                        <div className="text-gray-500 truncate">
                          {n.message.substring(0, 80)}...
                        </div>
                      </div>
                    </div>
                  </td>

                  {/* Type */}
                  <td className="py-3 px-3">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        badgeStyle.type[n.type as keyof typeof badgeStyle.type]
                      }`}
                    >
                      {n.type.replace("_", " ")}
                    </span>
                  </td>

                  {/* Sender */}
                  <td className="py-3 px-3">
                    <div className="font-medium">{n.sender}</div>
                    <div className="text-gray-500 text-xs">{n.senderEmail}</div>
                  </td>

                  {/* Priority */}
                  <td className="py-3 px-3">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        badgeStyle.priority[
                          n.priority as keyof typeof badgeStyle.priority
                        ]
                      }`}
                    >
                      {n.priority}
                    </span>
                  </td>

                  {/* Status */}
                  <td className="py-3 px-3">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        badgeStyle.status[
                          n.status as keyof typeof badgeStyle.status
                        ]
                      }`}
                    >
                      {n.status}
                    </span>
                  </td>

                  {/* Date */}
                  <td className="py-3 px-3 text-gray-500">{n.createdDate}</td>

                  {/* Actions */}
                  <td className="py-3 px-3 relative">
                    <button
                      onClick={() =>
                        setDropdownOpen(dropdownOpen === n.id ? null : n.id)
                      }
                      className="p-2 rounded-lg hover:bg-gray-100 transition"
                    >
                      <MoreHorizontal className="h-4 w-4 text-gray-600" />
                    </button>
                    {dropdownOpen === n.id && (
                      <div className="absolute right-0 mt-2 w-44 bg-white border border-gray-200 rounded-lg shadow-lg z-10 overflow-hidden">
                        <button
                          onClick={() => {
                            onViewNotification(n)
                            setDropdownOpen(null)
                          }}
                          className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2"
                        >
                          <Eye className="h-4 w-4 text-gray-500" /> View Details
                        </button>
                        {n.status === "Pending" && (
                          <>
                            <button
                              onClick={() => {
                                onApproveNotification(n.id)
                                setDropdownOpen(null)
                              }}
                              className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2 text-green-600"
                            >
                              <Check className="h-4 w-4" /> Approve
                            </button>
                            <button
                              onClick={() => {
                                onRejectNotification(n.id)
                                setDropdownOpen(null)
                              }}
                              className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2 text-red-600"
                            >
                              <X className="h-4 w-4" /> Reject
                            </button>
                          </>
                        )}
                        {n.status !== "Read" && (
                          <button
                            onClick={() => {
                              onMarkAsRead(n.id)
                              setDropdownOpen(null)
                            }}
                            className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2 text-gray-600"
                          >
                            <Check className="h-4 w-4" /> Mark as Read
                          </button>
                        )}
                      </div>
                    )}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
