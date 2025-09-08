"use client"

import { useState, useEffect } from "react"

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

interface PackageDialogProps {
  package: PackageItem | null
  open: boolean
  onClose: () => void
  onSave?: (pkg: PackageItem) => void
  mode: "view" | "edit" | "create"
}

export function PackageDialog({ package: pkg, open, onClose, onSave, mode }: PackageDialogProps) {
  const [formData, setFormData] = useState<PackageItem | null>(null)
  const [difficultyDropdown, setDifficultyDropdown] = useState(false)
  const [statusDropdown, setStatusDropdown] = useState(false)

  useEffect(() => {
    if (pkg) {
      setFormData({ ...pkg })
    } else if (mode === "create") {
      setFormData({
        id: "",
        name: "",
        description: "",
        difficulty: "Beginner",
        category: "",
        creator: "Admin",
        status: "Approved",
        createdDate: new Date().toISOString().split("T")[0],
        problemCount: 0,
        problems: [],
      })
    }
  }, [pkg, mode])

  const handleSave = () => {
    if (formData && onSave) {
      onSave(formData)
      onClose()
    }
  }

  if (!formData || !open) return null

  const isReadOnly = mode === "view"

  return (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg w-full max-w-lg max-h-[80vh] overflow-y-auto p-6">
        {/* Header */}
        <h2 className="text-lg font-semibold mb-4">
          {mode === "view" ? "View Package" : mode === "edit" ? "Edit Package" : "Create Package"}
        </h2>

        {/* Form */}
        <div className="space-y-4">
          {/* Name */}
          <div className="grid grid-cols-4 items-center gap-2">
            <label className="text-right">Name</label>
            <input
              type="text"
              className="col-span-3 border border-gray-300 rounded px-2 py-1"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              readOnly={isReadOnly}
            />
          </div>

          {/* Description */}
          <div className="grid grid-cols-4 items-start gap-2">
            <label className="text-right mt-1">Description</label>
            <textarea
              className="col-span-3 border border-gray-300 rounded px-2 py-1 min-h-[100px]"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              readOnly={isReadOnly}
            />
          </div>

          {/* Category */}
          <div className="grid grid-cols-4 items-center gap-2">
            <label className="text-right">Category</label>
            <input
              type="text"
              className="col-span-3 border border-gray-300 rounded px-2 py-1"
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              readOnly={isReadOnly}
            />
          </div>

          {/* Difficulty */}
          <div className="grid grid-cols-4 items-center gap-2 relative">
            <label className="text-right">Difficulty</label>
            {isReadOnly ? (
              <span className={`col-span-3 px-2 py-1 rounded text-white ${getDifficultyColor(formData.difficulty)}`}>
                {formData.difficulty}
              </span>
            ) : (
              <div className="col-span-3 relative">
                <button
                  onClick={() => setDifficultyDropdown(!difficultyDropdown)}
                  className="w-full text-left px-2 py-1 border border-gray-300 rounded"
                >
                  {formData.difficulty}
                </button>
                {difficultyDropdown && (
                  <div className="absolute top-full left-0 w-full mt-1 border border-gray-300 rounded bg-white shadow z-10">
                    {["Beginner", "Intermediate", "Advanced"].map((level) => (
                      <div
                        key={level}
                        className="px-2 py-1 hover:bg-gray-100 cursor-pointer"
                        onClick={() => {
                          setFormData({ ...formData, difficulty: level as PackageItem["difficulty"] })
                          setDifficultyDropdown(false)
                        }}
                      >
                        {level}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Creator */}
          <div className="grid grid-cols-4 items-center gap-2">
            <label className="text-right">Creator</label>
            <input
              type="text"
              className="col-span-3 border border-gray-300 rounded px-2 py-1"
              value={formData.creator}
              onChange={(e) => setFormData({ ...formData, creator: e.target.value })}
              readOnly={isReadOnly}
            />
          </div>

          {/* Status */}
          {!isReadOnly && (
            <div className="grid grid-cols-4 items-center gap-2 relative">
              <label className="text-right">Status</label>
              <div className="col-span-3 relative">
                <button
                  onClick={() => setStatusDropdown(!statusDropdown)}
                  className="w-full text-left px-2 py-1 border border-gray-300 rounded"
                >
                  {formData.status}
                </button>
                {statusDropdown && (
                  <div className="absolute top-full left-0 w-full mt-1 border border-gray-300 rounded bg-white shadow z-10">
                    {["Pending", "Approved", "Rejected"].map((status) => (
                      <div
                        key={status}
                        className="px-2 py-1 hover:bg-gray-100 cursor-pointer"
                        onClick={() => {
                          setFormData({ ...formData, status: status as PackageItem["status"] })
                          setStatusDropdown(false)
                        }}
                      >
                        {status}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Problems */}
          <div className="grid grid-cols-4 gap-2">
            <label className="text-right mt-1">Problems</label>
            <div className="col-span-3">
              <div className="text-sm text-gray-500 mb-2">{formData.problemCount} problems in this package</div>
              {formData.problems.length > 0 ? (
                <div className="space-y-1 max-h-32 overflow-y-auto">
                  {formData.problems.map((problem, i) => (
                    <div key={i} className="px-2 py-1 bg-gray-100 rounded text-sm">
                      {problem}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-sm text-gray-400 italic">No problems assigned yet</div>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 flex justify-end gap-2">
          <button
            onClick={onClose}
            className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-100"
          >
            {isReadOnly ? "Close" : "Cancel"}
          </button>
          {!isReadOnly && onSave && (
            <button
              onClick={handleSave}
              className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
            >
              {mode === "create" ? "Create Package" : "Save Changes"}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

// Tailwind badge colors
function getDifficultyColor(difficulty: string) {
  switch (difficulty) {
    case "Beginner":
      return "bg-green-500"
    case "Intermediate":
      return "bg-yellow-500"
    case "Advanced":
      return "bg-red-500"
    default:
      return "bg-gray-300"
  }
}
