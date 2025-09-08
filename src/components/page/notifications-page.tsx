// notifications-page.tsx
"use client"

import { useState } from "react"
import { Bell, Eye, Check, X } from "lucide-react"
import { NotificationDialog } from "../notification-dialog"
import { NotificationsTable } from "../notifications-table"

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

// Mock data
const mockNotifications: Notification[] = [
  {
    id: "1",
    type: "creator_request",
    title: "Creator Account Request",
    message: "Hello Admin, I would like to request creator privileges for my account. I have been an active member of the community for over 6 months and have contributed several high-quality problems and solutions. I believe I can help expand our problem database with innovative algorithmic challenges.",
    sender: "alex_thunder",
    senderEmail: "alex.thunder@gmail.com",
    status: "Pending",
    createdDate: "2024-03-10",
    priority: "High",
  },
  {
    id: "2",
    type: "problem_submission",
    title: "New Problem Submission: Advanced Tree Algorithm",
    message: "I've submitted a new problem titled 'Binary Tree Path Sum Optimization' which focuses on dynamic programming techniques combined with tree traversal. The problem includes multiple test cases and a comprehensive solution explanation.",
    sender: "sarah_dev",
    senderEmail: "sarah.dev@gmail.com",
    status: "Pending",
    createdDate: "2024-03-09",
    priority: "Medium",
  },
  {
    id: "3",
    type: "badge_submission",
    title: "New Badge Proposal: Algorithm Speedster",
    message: "I'd like to propose a new achievement badge for users who solve problems in record time. The badge would be awarded to users who complete algorithms 50% faster than the average completion time.",
    sender: "mike_speed",
    senderEmail: "mike.speed@gmail.com",
    status: "Approved",
    createdDate: "2024-03-08",
    priority: "Low",
  },
  {
    id: "4",
    type: "package_submission",
    title: "New Learning Package: Graph Theory Fundamentals",
    message: "I've created a comprehensive learning package covering graph theory basics including BFS, DFS, shortest paths, and minimum spanning trees. It includes 15 progressive problems with detailed explanations.",
    sender: "graph_guru",
    senderEmail: "graph.guru@email.com",
    status: "Read",
    createdDate: "2024-03-07",
    priority: "Medium",
  },
  {
    id: "5",
    type: "general",
    title: "System Maintenance Notification",
    message: "Scheduled maintenance will occur this weekend from 2 AM to 6 AM EST. The platform will be temporarily unavailable during this time for database optimizations and security updates.",
    sender: "system",
    senderEmail: "admin@platform.com",
    status: "Read",
    createdDate: "2024-03-06",
    priority: "High",
  },
]

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications)
  const [selectedNotification, setSelectedNotification] = useState<Notification | null>(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  const handleViewNotification = (notification: Notification) => {
    setSelectedNotification(notification)
    setIsDialogOpen(true)
    // Don't automatically mark as read when viewing - let user choose
  }

  const handleApproveNotification = (id: string) => {
    const notification = notifications.find(n => n.id === id)
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, status: "Approved" as const } : n))
    if (notification) {
      alert(`${notification.sender}'s request has been approved.`)
    }
    setIsDialogOpen(false) // Close dialog if open
  }

  const handleRejectNotification = (id: string) => {
    const notification = notifications.find(n => n.id === id)
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, status: "Rejected" as const } : n))
    if (notification) {
      alert(`${notification.sender}'s request has been rejected.`)
    }
    setIsDialogOpen(false) // Close dialog if open
  }

  const handleMarkAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, status: "Read" as const } : n))
    // Don't close dialog when marking as read
  }

  const stats = {
    total: notifications.length,
    pending: notifications.filter(n => n.status === "Pending").length,
    highPriority: notifications.filter(n => n.priority === "High" && n.status === "Pending").length,
    unread: notifications.filter(n => n.status === "Pending").length
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-blue-600 rounded-lg">
              <Bell className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900">Notifications</h1>
          </div>
          <p className="text-gray-600">Manage creator requests, submissions, and system notifications</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total</p>
                <p className="text-3xl font-bold text-gray-900">{stats.total}</p>
              </div>
              <div className="p-3 bg-gray-100 rounded-lg">
                <Bell className="h-6 w-6 text-gray-600" />
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Pending</p>
                <p className="text-3xl font-bold text-yellow-600">{stats.pending}</p>
              </div>
              <div className="p-3 bg-yellow-100 rounded-lg">
                <Eye className="h-6 w-6 text-yellow-600" />
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">High Priority</p>
                <p className="text-3xl font-bold text-red-600">{stats.highPriority}</p>
              </div>
              <div className="p-3 bg-red-100 rounded-lg">
                <X className="h-6 w-6 text-red-600" />
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Unread</p>
                <p className="text-3xl font-bold text-blue-600">{stats.unread}</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-lg">
                <Check className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Notifications Table */}
        <NotificationsTable
          notifications={notifications}
          onViewNotification={handleViewNotification}
          onApproveNotification={handleApproveNotification}
          onRejectNotification={handleRejectNotification}
          onMarkAsRead={handleMarkAsRead}
        />
      </div>

      {/* Notification Dialog */}
      <NotificationDialog
        notification={selectedNotification}
        open={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        onApprove={handleApproveNotification}
        onReject={handleRejectNotification}
      />
    </div>
  )
}