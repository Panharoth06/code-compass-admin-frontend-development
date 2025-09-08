"use client"

import { useState, useEffect } from "react"
import { Search, Plus, Minus } from "lucide-react"

interface Problem {
  id: string
  title: string
  difficulty: "Easy" | "Medium" | "Hard"
  category: string
}

interface PackageItem {
  id: string
  name: string
  problems: string[]
  problemCount: number
}

interface ManageProblemsDialogProps {
  package: PackageItem | null
  open: boolean
  onClose: () => void
  onSave: (packageId: string, problems: string[]) => void
}

// Mock problems data
const availableProblems: Problem[] = [
  { id: "1", title: "Two Sum Problem", difficulty: "Easy", category: "Array" },
  { id: "2", title: "Binary Tree Traversal", difficulty: "Medium", category: "Tree" },
  { id: "3", title: "Maximum Subarray Sum", difficulty: "Medium", category: "Dynamic Programming" },
  { id: "4", title: "Graph Shortest Path", difficulty: "Hard", category: "Graph" },
  { id: "5", title: "String Palindrome Check", difficulty: "Easy", category: "String" },
  { id: "6", title: "Merge Sort Implementation", difficulty: "Medium", category: "Sorting" },
  { id: "7", title: "Binary Search Tree", difficulty: "Medium", category: "Tree" },
  { id: "8", title: "Fibonacci Sequence", difficulty: "Easy", category: "Dynamic Programming" },
]

export function ManageProblemsDialog({ package: pkg, open, onClose, onSave }: ManageProblemsDialogProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedProblems, setSelectedProblems] = useState<string[]>([])
  const [difficultyFilter, setDifficultyFilter] = useState("All")

  useEffect(() => {
    if (pkg) {
      setSelectedProblems(pkg.problems)
    }
  }, [pkg])

  if (!pkg || !open) return null

  const filteredProblems = availableProblems.filter((problem) => {
    const matchesSearch = problem.title.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesDifficulty = difficultyFilter === "All" || problem.difficulty === difficultyFilter
    return matchesSearch && matchesDifficulty
  })

  const handleProblemToggle = (problemId: string) => {
    setSelectedProblems((prev) =>
      prev.includes(problemId) ? prev.filter((p) => p !== problemId) : [...prev, problemId]
    )
  }

  const handleSave = () => {
    onSave(pkg.id, selectedProblems)
    onClose()
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Easy":
        return "bg-green-500 text-white"
      case "Medium":
        return "bg-yellow-500 text-white"
      case "Hard":
        return "bg-red-500 text-white"
      default:
        return "bg-gray-300 text-gray-700"
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-3xl max-h-[80vh] overflow-y-auto">
        {/* Header */}
        <div className="border-b px-6 py-4">
          <h2 className="text-lg font-semibold text-gray-900">Manage Problems - {pkg.name}</h2>
        </div>

        {/* Controls */}
        <div className="p-6 space-y-4">
          <div className="flex gap-4 items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search problems..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <select
              value={difficultyFilter}
              onChange={(e) => setDifficultyFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md bg-white"
            >
              <option value="All">All Difficulties</option>
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>
          </div>

          <div className="text-sm text-gray-500">{selectedProblems.length} problems selected</div>

          {/* Problem List */}
          <div className="space-y-2 max-h-96 overflow-y-auto">
            {filteredProblems.map((problem) => {
              const isSelected = selectedProblems.includes(problem.id)
              return (
                <div
                  key={problem.id}
                  className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => handleProblemToggle(problem.id)}
                      className="h-4 w-4"
                    />
                    <div>
                      <div className="font-medium text-gray-900">{problem.title}</div>
                      <div className="text-sm text-gray-500">{problem.category}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-1 text-xs font-medium rounded ${getDifficultyColor(problem.difficulty)}`}>
                      {problem.difficulty}
                    </span>
                    <button
                      onClick={() => handleProblemToggle(problem.id)}
                      className="h-8 w-8 flex items-center justify-center border border-gray-300 rounded hover:bg-gray-50"
                    >
                      {isSelected ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 border-t px-6 py-4">
          <button
            onClick={onClose}
            className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50 text-gray-700"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700"
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  )
}
