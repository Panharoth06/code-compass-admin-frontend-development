"use client"

import { useState } from "react"
import { Search, MoreHorizontal, Eye, Edit, Trash2, Check, X } from "lucide-react"

interface Problem {
  id: string
  title: string
  description: string
  difficulty: "Easy" | "Medium" | "Hard"
  category: string
  creator: string
  status: "Pending" | "Approved" | "Rejected"
  createdDate: string
  tags: string[]
}

interface ProblemManagementTableProps {
  problems: Problem[]
  onViewProblem: (problem: Problem) => void
  onEditProblem: (problem: Problem) => void
  onDeleteProblem: (problemId: string) => void
  onApproveProblem: (problemId: string) => void
  onRejectProblem: (problemId: string) => void
}

// Custom Badge component
const Badge = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <span className={`inline-block px-2 py-1 rounded text-xs font-semibold ${className}`}>{children}</span>
)

// Dropdown menu component
const DropdownMenu = ({
  children,
}: {
  children: React.ReactNode
}) => <div className="relative inline-block">{children}</div>

const DropdownMenuTrigger = ({ children }: { children: React.ReactNode }) => (
  <div>{children}</div>
)

const DropdownMenuContent = ({ children }: { children: React.ReactNode }) => (
  <div className="absolute right-0 mt-1 w-44 bg-white border rounded shadow-lg z-10">{children}</div>
)

const DropdownMenuItem = ({
  children,
  onClick,
  className,
}: {
  children: React.ReactNode
  onClick?: () => void
  className?: string
}) => (
  <button
    onClick={onClick}
    className={`flex items-center gap-2 px-3 py-2 text-sm w-full text-left hover:bg-gray-100 ${className}`}
  >
    {children}
  </button>
)

const getDifficultyBadgeVariant = (difficulty: Problem["difficulty"]) => {
  switch (difficulty) {
    case "Easy":
      return "bg-blue-100 text-blue-800"
    case "Medium":
      return "bg-yellow-500 text-white"
    case "Hard":
      return "bg-red-100 text-red-800"
    default:
      return "bg-gray-200 text-gray-800"
  }
}

const getStatusBadgeVariant = (status: Problem["status"]) => {
  switch (status) {
    case "Approved":
      return "bg-green-100 text-green-800"
    case "Pending":
      return "bg-yellow-500 text-white"
    case "Rejected":
      return "bg-red-100 text-red-800"
    default:
      return "bg-gray-200 text-gray-800"
  }
}

export function ProblemManagementTable({
  problems,
  onViewProblem,
  onEditProblem,
  onDeleteProblem,
  onApproveProblem,
  onRejectProblem,
}: ProblemManagementTableProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const [difficultyFilter, setDifficultyFilter] = useState("All")
  const [statusFilter, setStatusFilter] = useState("All")
  const [categoryFilter, setCategoryFilter] = useState("All")

  const categories = Array.from(new Set(problems.map((p) => p.category)))

  const filteredProblems = problems.filter((problem) => {
    const matchesSearch =
      problem.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      problem.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      problem.creator.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesDifficulty = difficultyFilter === "All" || problem.difficulty === difficultyFilter
    const matchesStatus = statusFilter === "All" || problem.status === statusFilter
    const matchesCategory = categoryFilter === "All" || problem.category === categoryFilter
    return matchesSearch && matchesDifficulty && matchesStatus && matchesCategory
  })

  return (
    <div className="border rounded shadow overflow-hidden">
      <div className="px-4 py-2 border-b flex flex-col sm:flex-row gap-4 items-center justify-between">
        <h2 className="font-bold text-lg">Problem Management</h2>
        <div className="flex flex-1 gap-2 flex-col sm:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search problems..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 border px-2 py-1 rounded w-full"
            />
          </div>
          <select
            value={difficultyFilter}
            onChange={(e) => setDifficultyFilter(e.target.value)}
            className="border px-2 py-1 rounded"
          >
            <option value="All">All Difficulties</option>
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="border px-2 py-1 rounded"
          >
            <option value="All">All Status</option>
            <option value="Pending">Pending</option>
            <option value="Approved">Approved</option>
            <option value="Rejected">Rejected</option>
          </select>
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="border px-2 py-1 rounded"
          >
            <option value="All">All Categories</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-2 text-left text-sm font-medium">Title</th>
              <th className="px-4 py-2 text-left text-sm font-medium">Category</th>
              <th className="px-4 py-2 text-left text-sm font-medium">Difficulty</th>
              <th className="px-4 py-2 text-left text-sm font-medium">Creator</th>
              <th className="px-4 py-2 text-left text-sm font-medium">Status</th>
              <th className="px-4 py-2 text-left text-sm font-medium">Created</th>
              <th className="px-4 py-2 text-left text-sm font-medium">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filteredProblems.map((problem) => (
              <tr key={problem.id} className="hover:bg-gray-50">
                <td className="px-4 py-2">
                  <div className="font-medium">{problem.title}</div>
                  <div className="text-sm text-gray-500 truncate max-w-xs">{problem.description.substring(0, 80)}...</div>
                </td>
                <td className="px-4 py-2">{problem.category}</td>
                <td className="px-4 py-2">
                  <Badge className={getDifficultyBadgeVariant(problem.difficulty)}>{problem.difficulty}</Badge>
                </td>
                <td className="px-4 py-2 text-gray-500">{problem.creator}</td>
                <td className="px-4 py-2">
                  <Badge className={getStatusBadgeVariant(problem.status)}>{problem.status}</Badge>
                </td>
                <td className="px-4 py-2 text-gray-500">{problem.createdDate}</td>
                <td className="px-4 py-2">
                  <DropdownMenu>
                    <DropdownMenuTrigger>
                      <button className="p-1 rounded hover:bg-gray-200">
                        <MoreHorizontal className="w-4 h-4" />
                      </button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                      <DropdownMenuItem onClick={() => onViewProblem(problem)}>
                        <Eye className="w-4 h-4" /> View
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => onEditProblem(problem)}>
                        <Edit className="w-4 h-4" /> Edit
                      </DropdownMenuItem>
                      {problem.status === "Pending" && (
                        <>
                          <DropdownMenuItem onClick={() => onApproveProblem(problem.id)}>
                            <Check className="w-4 h-4" /> Approve
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => onRejectProblem(problem.id)}>
                            <X className="w-4 h-4" /> Reject
                          </DropdownMenuItem>
                        </>
                      )}
                      <DropdownMenuItem onClick={() => onDeleteProblem(problem.id)} className="text-red-600">
                        <Trash2 className="w-4 h-4" /> Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredProblems.length === 0 && (
          <div className="text-center py-4 text-gray-500">No problems found matching your criteria.</div>
        )}
      </div>
    </div>
  )
}
