"use client"

import { useState } from "react"
import { Search, MoreHorizontal, Eye, Edit, Trash2, Check, X, Award, Star, Trophy, Target } from "lucide-react"

interface BadgeItem {
  id: string
  name: string
  description: string
  icon: string
  color: string
  criteria: string
  creator: string
  status: "Pending" | "Approved" | "Rejected"
  createdDate: string
  category: "Achievement" | "Progress" | "Special" | "Milestone"
}

interface BadgeManagementTableProps {
  badges: BadgeItem[]
  onViewBadge: (badge: BadgeItem) => void
  onEditBadge: (badge: BadgeItem) => void
  onDeleteBadge: (badgeId: string) => void
  onApproveBadge: (badgeId: string) => void
  onRejectBadge: (badgeId: string) => void
}

const getIconComponent = (iconName: string) => {
  switch (iconName) {
    case "Award":
      return Award
    case "Star":
      return Star
    case "Trophy":
      return Trophy
    case "Target":
      return Target
    default:
      return Award
  }
}

const getCategoryBadgeClass = (category: string) => {
  switch (category) {
    case "Achievement":
      return "bg-green-500 text-white"
    case "Progress":
      return "bg-blue-500 text-white"
    case "Special":
      return "bg-purple-500 text-white"
    case "Milestone":
      return "bg-yellow-500 text-white"
    default:
      return "bg-gray-500 text-white"
  }
}

const getStatusBadgeClass = (status: string) => {
  switch (status) {
    case "Approved":
      return "bg-green-500 text-white"
    case "Pending":
      return "bg-yellow-500 text-white"
    case "Rejected":
      return "bg-red-500 text-white"
    default:
      return "bg-gray-500 text-white"
  }
}

export function BadgeManagementTable({
  badges,
  onViewBadge,
  onEditBadge,
  onDeleteBadge,
  onApproveBadge,
  onRejectBadge,
}: BadgeManagementTableProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const [categoryFilter, setCategoryFilter] = useState("All")
  const [statusFilter, setStatusFilter] = useState("All")
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)

  const filteredBadges = badges.filter((badge) => {
    const matchesSearch =
      badge.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      badge.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      badge.creator.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = categoryFilter === "All" || badge.category === categoryFilter
    const matchesStatus = statusFilter === "All" || badge.status === statusFilter
    return matchesSearch && matchesCategory && matchesStatus
  })

  const handleDropdownToggle = (badgeId: string) => {
    setOpenDropdown(openDropdown === badgeId ? null : badgeId)
  }

  const handleAction = (action: () => void) => {
    action()
    setOpenDropdown(null)
  }

  return (
    <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
      {/* Header */}
      <div className="p-6 pb-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Badge Management</h3>
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search badges..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div className="flex gap-2">
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="All">All Categories</option>
              <option value="Achievement">Achievement</option>
              <option value="Progress">Progress</option>
              <option value="Special">Special</option>
              <option value="Milestone">Milestone</option>
            </select>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="All">All Status</option>
              <option value="Pending">Pending</option>
              <option value="Approved">Approved</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 pt-0">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-semibold text-gray-900">Badge</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-900">Category</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-900">Creator</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-900">Status</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-900">Created</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-900">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredBadges.map((badge) => {
                const IconComponent = getIconComponent(badge.icon)
                const isDropdownOpen = openDropdown === badge.id
                
                return (
                  <tr key={badge.id} className="border-b border-gray-200 hover:bg-gray-50 transition-colors">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <div
                          className="p-2 rounded-full flex items-center justify-center"
                          style={{ backgroundColor: badge.color }}
                        >
                          <IconComponent className="h-4 w-4 text-white" />
                        </div>
                        <div>
                          <div className="font-medium text-gray-900">{badge.name}</div>
                          <div className="text-sm text-gray-500 truncate max-w-xs">
                            {badge.description.length > 60 
                              ? badge.description.substring(0, 60) + "..." 
                              : badge.description}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getCategoryBadgeClass(badge.category)}`}>
                        {badge.category}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-gray-600">{badge.creator}</td>
                    <td className="py-3 px-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusBadgeClass(badge.status)}`}>
                        {badge.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-gray-600">{badge.createdDate}</td>
                    <td className="py-3 px-4">
                      <div className="relative">
                        <button
                          onClick={() => handleDropdownToggle(badge.id)}
                          className="inline-flex items-center justify-center px-2 py-1 text-sm rounded-md hover:bg-gray-100 text-gray-600 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                          <MoreHorizontal className="h-4 w-4" />
                        </button>
                        
                        {isDropdownOpen && (
                          <div className="absolute right-0 z-10 mt-2 w-48 bg-white border border-gray-200 rounded-md shadow-lg">
                            <div className="py-1">
                              <button
                                onClick={() => handleAction(() => onViewBadge(badge))}
                                className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100 focus:outline-none focus:bg-gray-100 flex items-center"
                              >
                                <Eye className="h-4 w-4 mr-2" />
                                View Details
                              </button>
                              <button
                                onClick={() => handleAction(() => onEditBadge(badge))}
                                className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100 focus:outline-none focus:bg-gray-100 flex items-center"
                              >
                                <Edit className="h-4 w-4 mr-2" />
                                Edit Badge
                              </button>
                              {badge.status === "Pending" && (
                                <>
                                  <button
                                    onClick={() => handleAction(() => onApproveBadge(badge.id))}
                                    className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100 focus:outline-none focus:bg-gray-100 flex items-center"
                                  >
                                    <Check className="h-4 w-4 mr-2" />
                                    Approve
                                  </button>
                                  <button
                                    onClick={() => handleAction(() => onRejectBadge(badge.id))}
                                    className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100 focus:outline-none focus:bg-gray-100 flex items-center"
                                  >
                                    <X className="h-4 w-4 mr-2" />
                                    Reject
                                  </button>
                                </>
                              )}
                              <button
                                onClick={() => handleAction(() => onDeleteBadge(badge.id))}
                                className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 focus:outline-none focus:bg-red-50 flex items-center"
                              >
                                <Trash2 className="h-4 w-4 mr-2" />
                                Delete Badge
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
          {filteredBadges.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              No badges found matching your criteria.
            </div>
          )}
        </div>
      </div>
    </div>
  )
}