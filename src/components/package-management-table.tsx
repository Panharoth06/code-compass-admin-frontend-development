"use client"

import { useState } from "react"
import { Package as PackageIcon, MoreHorizontal, Eye, Edit, Trash2, Check, X, Plus } from "lucide-react"

interface PackageItem {
  id: string
  name: string
  description: string
  difficulty: "Beginner" | "Intermediate" | "Advanced"
  category: string
  creator: string
  status: "Pending" | "Approved" | "Rejected"
  createdDate: string
  problemCount: number
  problems: string[]
}

interface PackageManagementTableProps {
  packages: PackageItem[]
  onViewPackage: (pkg: PackageItem) => void
  onEditPackage: (pkg: PackageItem) => void
  onDeletePackage: (packageId: string) => void
  onApprovePackage: (packageId: string) => void
  onRejectPackage: (packageId: string) => void
  onManageProblems: (pkg: PackageItem) => void
}

export function PackageManagementTable({
  packages,
  onViewPackage,
  onEditPackage,
  onDeletePackage,
  onApprovePackage,
  onRejectPackage,
  onManageProblems,
}: PackageManagementTableProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const [difficultyFilter, setDifficultyFilter] = useState("All")
  const [statusFilter, setStatusFilter] = useState("All")
  const [categoryFilter, setCategoryFilter] = useState("All")
  const [dropdownOpen, setDropdownOpen] = useState<string | null>(null)

  const categories = Array.from(new Set(packages.map((p) => p.category)))

  const filteredPackages = packages.filter((pkg) => {
    const matchesSearch =
      pkg.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pkg.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pkg.creator.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesDifficulty = difficultyFilter === "All" || pkg.difficulty === difficultyFilter
    const matchesStatus = statusFilter === "All" || pkg.status === statusFilter
    const matchesCategory = categoryFilter === "All" || pkg.category === categoryFilter
    return matchesSearch && matchesDifficulty && matchesStatus && matchesCategory
  })

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Beginner":
        return "bg-green-500 text-white"
      case "Intermediate":
        return "bg-yellow-500 text-white"
      case "Advanced":
        return "bg-red-500 text-white"
      default:
        return "bg-gray-300 text-gray-700"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Approved":
        return "bg-blue-500 text-white"
      case "Pending":
        return "bg-yellow-500 text-white"
      case "Rejected":
        return "bg-red-500 text-white"
      default:
        return "bg-gray-300 text-gray-700"
    }
  }

  return (
    <div className="border rounded shadow-sm p-4 bg-white">
      {/* Header */}
      <div className="flex flex-col sm:flex-row gap-4 mb-4 items-center">
        <div className="relative flex-1">
          <input
            type="text"
            placeholder="Search packages..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-2 py-2 border rounded"
          />
          <MoreHorizontal className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
        </div>
        <div className="flex gap-2 flex-wrap">
          <select
            value={difficultyFilter}
            onChange={(e) => setDifficultyFilter(e.target.value)}
            className="px-3 py-2 border rounded"
          >
            <option value="All">All Difficulties</option>
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 border rounded"
          >
            <option value="All">All Status</option>
            <option value="Pending">Pending</option>
            <option value="Approved">Approved</option>
            <option value="Rejected">Rejected</option>
          </select>
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-3 py-2 border rounded"
          >
            <option value="All">All Categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full table-auto border-collapse">
          <thead>
            <tr className="border-b bg-gray-50">
              <th className="py-2 px-4 text-left">Package</th>
              <th className="py-2 px-4 text-left">Category</th>
              <th className="py-2 px-4 text-left">Difficulty</th>
              <th className="py-2 px-4 text-left">Problems</th>
              <th className="py-2 px-4 text-left">Creator</th>
              <th className="py-2 px-4 text-left">Status</th>
              <th className="py-2 px-4 text-left">Created</th>
              <th className="py-2 px-4 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredPackages.map((pkg) => (
              <tr key={pkg.id} className="border-b hover:bg-gray-50">
                <td className="py-2 px-4">
                  <div className="flex items-center gap-2">
                    <PackageIcon className="h-4 w-4 text-blue-500" />
                    <div>
                      <div className="font-medium">{pkg.name}</div>
                      <div className="text-sm text-gray-500 truncate max-w-xs">{pkg.description.substring(0, 60)}...</div>
                    </div>
                  </div>
                </td>
                <td className="py-2 px-4 text-gray-500">{pkg.category}</td>
                <td className="py-2 px-4">
                  <span className={`px-2 py-1 rounded text-sm ${getDifficultyColor(pkg.difficulty)}`}>
                    {pkg.difficulty}
                  </span>
                </td>
                <td className="py-2 px-4">
                  {pkg.problemCount} <span className="text-gray-500 text-sm">problems</span>
                </td>
                <td className="py-2 px-4 text-gray-500">{pkg.creator}</td>
                <td className="py-2 px-4">
                  <span className={`px-2 py-1 rounded text-sm ${getStatusColor(pkg.status)}`}>{pkg.status}</span>
                </td>
                <td className="py-2 px-4 text-gray-500">{pkg.createdDate}</td>
                <td className="py-2 px-4 relative">
                  <button
                    onClick={() => setDropdownOpen(dropdownOpen === pkg.id ? null : pkg.id)}
                    className="p-1 rounded hover:bg-gray-100"
                  >
                    <MoreHorizontal className="h-4 w-4" />
                  </button>
                  {dropdownOpen === pkg.id && (
                    <div className="absolute right-0 mt-1 w-44 bg-white border rounded shadow z-10">
                      <button
                        onClick={() => { onViewPackage(pkg); setDropdownOpen(null) }}
                        className="flex items-center gap-2 w-full px-2 py-1 hover:bg-gray-100 text-left"
                      >
                        <Eye className="h-4 w-4" /> View Details
                      </button>
                      <button
                        onClick={() => { onEditPackage(pkg); setDropdownOpen(null) }}
                        className="flex items-center gap-2 w-full px-2 py-1 hover:bg-gray-100 text-left"
                      >
                        <Edit className="h-4 w-4" /> Edit Package
                      </button>
                      <button
                        onClick={() => { onManageProblems(pkg); setDropdownOpen(null) }}
                        className="flex items-center gap-2 w-full px-2 py-1 hover:bg-gray-100 text-left"
                      >
                        <Plus className="h-4 w-4" /> Manage Problems
                      </button>
                      {pkg.status === "Pending" && (
                        <>
                          <button
                            onClick={() => { onApprovePackage(pkg.id); setDropdownOpen(null) }}
                            className="flex items-center gap-2 w-full px-2 py-1 hover:bg-gray-100 text-left text-green-600"
                          >
                            <Check className="h-4 w-4" /> Approve
                          </button>
                          <button
                            onClick={() => { onRejectPackage(pkg.id); setDropdownOpen(null) }}
                            className="flex items-center gap-2 w-full px-2 py-1 hover:bg-gray-100 text-left text-red-600"
                          >
                            <X className="h-4 w-4" /> Reject
                          </button>
                        </>
                      )}
                      <button
                        onClick={() => { onDeletePackage(pkg.id); setDropdownOpen(null) }}
                        className="flex items-center gap-2 w-full px-2 py-1 hover:bg-gray-100 text-left text-red-600"
                      >
                        <Trash2 className="h-4 w-4" /> Delete Package
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredPackages.length === 0 && (
          <div className="text-center py-8 text-gray-500">No packages found matching your criteria.</div>
        )}
      </div>
    </div>
  )
}
