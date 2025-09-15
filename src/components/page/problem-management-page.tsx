"use client"

import { useState, useEffect } from "react"
import { Plus, MoreHorizontal, Eye, Edit, Trash2, Check, X, Code, Calendar, User } from "lucide-react"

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

const mockProblems: Problem[] = [
  {
    id: "1",
    title: "Two Sum Problem",
    description:
      "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target. You may assume that each input would have exactly one solution, and you may not use the same element twice.",
    difficulty: "Easy",
    category: "Array",
    creator: "alex_thunder",
    status: "Approved",
    createdDate: "2024-03-01",
    tags: ["array", "hash-table", "two-pointers"],
  },
  {
    id: "2",
    title: "Binary Tree Traversal",
    description:
      "Implement inorder, preorder, and postorder traversal of a binary tree using both recursive and iterative approaches.",
    difficulty: "Medium",
    category: "Tree",
    creator: "james_dev",
    status: "Pending",
    createdDate: "2024-03-05",
    tags: ["tree", "recursion", "stack"],
  },
  {
    id: "3",
    title: "Maximum Subarray Sum",
    description: "Find the contiguous subarray within a one-dimensional array of numbers that has the largest sum.",
    difficulty: "Medium",
    category: "Dynamic Programming",
    creator: "sarah_code",
    status: "Approved",
    createdDate: "2024-02-28",
    tags: ["dynamic-programming", "array", "kadane-algorithm"],
  },
  {
    id: "4",
    title: "Graph Shortest Path",
    description: "Implement Dijkstra's algorithm to find the shortest path between two nodes in a weighted graph.",
    difficulty: "Hard",
    category: "Graph",
    creator: "mike_algo",
    status: "Pending",
    createdDate: "2024-03-08",
    tags: ["graph", "dijkstra", "shortest-path"],
  },
  {
    id: "5",
    title: "String Palindrome Check",
    description: "Write a function to check if a given string is a palindrome, ignoring spaces and case sensitivity.",
    difficulty: "Easy",
    category: "String",
    creator: "jenny_string",
    status: "Rejected",
    createdDate: "2024-03-03",
    tags: ["string", "palindrome", "two-pointers"],
  },
]

// --- Modern Button Component ---
function Button({ children, onClick, className = "", variant = "default" }: { 
  children: React.ReactNode; 
  onClick?: () => void; 
  className?: string;
  variant?: "default" | "primary" | "danger" | "success";
}) {
  const variants = {
    default: "bg-white hover:bg-gray-50 text-gray-700 border-gray-200",
    primary: "bg-blue-600 hover:bg-blue-700 text-white border-blue-600",
    danger: "bg-red-600 hover:bg-red-700 text-white border-red-600",
    success: "bg-green-600 hover:bg-green-700 text-white border-green-600"
  }
  
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-lg border font-medium text-sm transition-colors flex items-center gap-2 ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  )
}

// --- Modern Badge Component ---
function Badge({ children, variant }: { children: React.ReactNode; variant?: "default" | "secondary" | "destructive" | "warning" | "success" }) {
  const variants = {
    default: "bg-gray-100 text-gray-800 border-gray-200",
    secondary: "bg-blue-100 text-blue-800 border-blue-200",
    destructive: "bg-red-100 text-red-800 border-red-200",
    warning: "bg-yellow-100 text-yellow-800 border-yellow-200",
    success: "bg-green-100 text-green-800 border-green-200"
  }
  
  return (
    <span className={`px-3 py-1 rounded-full text-xs font-medium border ${variants[variant || "default"]}`}>
      {children}
    </span>
  )
}

// --- Dropdown Menu Component ---
function DropdownMenu({ children, trigger }: { children: React.ReactNode; trigger: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false)
  
  return (
    <div className="relative">
      <div onClick={() => setIsOpen(!isOpen)} className="cursor-pointer">
        {trigger}
      </div>
      {isOpen && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setIsOpen(false)} />
          <div className="absolute right-0 top-full mt-2 bg-white border border-gray-200 rounded-lg shadow-xl py-1 z-20 min-w-44">
            {children}
          </div>
        </>
      )}
    </div>
  )
}

function DropdownItem({ children, onClick, className = "" }: { 
  children: React.ReactNode; 
  onClick: () => void; 
  className?: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`w-full px-4 py-2.5 text-left text-sm hover:bg-gray-50 flex items-center gap-3 transition-colors font-medium ${className}`}
    >
      {children}
    </button>
  )
}

// --- Modern Table Components ---
function Table({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
      <table className="w-full">{children}</table>
    </div>
  )
}

function TableHead({ children }: { children: React.ReactNode }) {
  return <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider bg-gray-50">{children}</th>
}

function TableRow({ children }: { children: React.ReactNode }) {
  return <tr className="hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-b-0">{children}</tr>
}

function TableCell({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <td className={`px-6 py-4 text-sm ${className}`}>{children}</td>
}

// --- Modern Toast System ---
interface ToastProps {
  id: number
  title: string
  description?: string
  type?: "success" | "error"
}

function ToastContainer({ toasts, removeToast }: { toasts: ToastProps[]; removeToast: (id: number) => void }) {
  useEffect(() => {
    const timers = toasts.map((toast) =>
      setTimeout(() => removeToast(toast.id), 4000)
    )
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
              : "bg-green-500 border-green-700"
          }`}
        >
          <div className="flex justify-between items-start">
            <div>
              <div className="font-semibold">{toast.title}</div>
              {toast.description && <div className="text-sm opacity-90 mt-1">{toast.description}</div>}
            </div>
            <button 
              onClick={() => removeToast(toast.id)}
              className="ml-4 text-white/80 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}

// --- Delete Confirmation Dialog ---
function DeleteConfirmDialog({ 
  problem, 
  open, 
  onClose, 
  onConfirm 
}: { 
  problem: Problem | null; 
  open: boolean; 
  onClose: () => void; 
  onConfirm: () => void;
}) {
  if (!open || !problem) return null
  
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-xl font-semibold text-gray-900">Delete Problem</h3>
        </div>
        
        <div className="p-6">
          <div className="flex items-center mb-4">
            <div className="h-12 w-12 rounded-full bg-red-100 flex items-center justify-center mr-4">
              <Trash2 className="h-6 w-6 text-red-600" />
            </div>
            <div>
              <p className="text-gray-900 font-medium">Are you sure you want to delete this problem?</p>
              <p className="text-sm text-gray-500 mt-1">This action cannot be undone.</p>
            </div>
          </div>
          
          <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
            <div className="flex items-start">
              <div className="h-10 w-10 rounded-lg bg-gradient-to-r from-purple-500 to-pink-600 flex items-center justify-center text-white font-bold text-sm mr-3">
                <Code className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <div className="font-medium text-gray-900">{problem.title}</div>
                <div className="text-sm text-gray-500 mt-1">{problem.category}</div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="px-6 py-4 bg-gray-50 rounded-b-xl flex justify-end gap-3">
          <Button onClick={onClose}>Cancel</Button>
          <Button onClick={onConfirm} variant="danger">
            <Trash2 className="h-4 w-4" />
            Delete Problem
          </Button>
        </div>
      </div>
    </div>
  )
}

// --- Problem Dialog ---
function ProblemDialog({
  problem,
  open,
  onClose,
  onSave,
  mode,
}: {
  problem: Problem | null
  open: boolean
  onClose: () => void
  onSave: (problem: Problem) => void
  mode: "view" | "edit" | "create"
}) {
  const [formProblem, setFormProblem] = useState<Problem | null>(problem)

  useEffect(() => {
    if (mode === "create" && open) {
      setFormProblem({
        id: "",
        title: "",
        description: "",
        difficulty: "Easy",
        category: "",
        creator: "current_user", // You can replace this with actual current user
        status: "Pending",
        createdDate: new Date().toISOString().split('T')[0],
        tags: []
      })
    } else {
      setFormProblem(problem)
    }
  }, [problem, open, mode])

  if (!open) return null
  
  const isView = mode === "view"
  const isCreate = mode === "create"
  
  const handleSave = () => {
    if (!formProblem) return
    
    if (isCreate) {
      const newProblem = {
        ...formProblem,
        id: Date.now().toString()
      }
      onSave(newProblem)
    } else {
      onSave(formProblem)
    }
    onClose()
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Easy": return "text-green-600 bg-green-50"
      case "Medium": return "text-yellow-600 bg-yellow-50"
      case "Hard": return "text-red-600 bg-red-50"
      default: return "text-gray-600 bg-gray-50"
    }
  }

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-semibold text-gray-900">
              {isCreate ? "Create New Problem" : isView ? "Problem Details" : "Edit Problem"}
            </h3>
            {isView && formProblem && (
              <Badge variant={
                formProblem.status === "Approved" ? "success" : 
                formProblem.status === "Pending" ? "warning" : "destructive"
              }>
                {formProblem.status}
              </Badge>
            )}
          </div>
        </div>
        
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">Problem Title</label>
              <input
                value={formProblem?.title || ""}
                disabled={isView}
                onChange={(e) => setFormProblem(formProblem ? { ...formProblem, title: e.target.value } : null)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-50"
                placeholder="Enter problem title"
              />
            </div>
            
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <textarea
                value={formProblem?.description || ""}
                disabled={isView}
                onChange={(e) => setFormProblem(formProblem ? { ...formProblem, description: e.target.value } : null)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-50"
                placeholder="Describe the problem in detail"
                rows={6}
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Difficulty</label>
              {isView ? (
                <div className={`inline-flex items-center px-3 py-2 rounded-lg font-medium text-sm ${getDifficultyColor(formProblem?.difficulty || "")}`}>
                  {formProblem?.difficulty}
                </div>
              ) : (
                <select
                  value={formProblem?.difficulty || "Easy"}
                  onChange={(e) => setFormProblem(formProblem ? { ...formProblem, difficulty: e.target.value as Problem["difficulty"] } : null)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="Easy">Easy</option>
                  <option value="Medium">Medium</option>
                  <option value="Hard">Hard</option>
                </select>
              )}
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
              <input
                value={formProblem?.category || ""}
                disabled={isView}
                onChange={(e) => setFormProblem(formProblem ? { ...formProblem, category: e.target.value } : null)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-50"
                placeholder="e.g., Array, Tree, Graph"
              />
            </div>
            
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">Tags</label>
              {isView ? (
                <div className="flex flex-wrap gap-2">
                  {formProblem?.tags.map((tag, index) => (
                    <Badge key={index} variant="secondary">{tag}</Badge>
                  ))}
                </div>
              ) : (
                <input
                  value={formProblem?.tags.join(", ") || ""}
                  onChange={(e) =>
                    setFormProblem(formProblem ? { ...formProblem, tags: e.target.value.split(",").map((t) => t.trim()).filter(t => t) } : null)
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter tags separated by commas"
                />
              )}
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Creator</label>
              <input 
                value={formProblem?.creator || ""} 
                disabled 
                className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-500" 
              />
            </div>
            
            {!isCreate && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                {isView ? (
                  <Badge variant={
                    formProblem?.status === "Approved" ? "success" : 
                    formProblem?.status === "Pending" ? "warning" : "destructive"
                  }>
                    {formProblem?.status}
                  </Badge>
                ) : (
                  <select
                    value={formProblem?.status || "Pending"}
                    onChange={(e) => setFormProblem(formProblem ? { ...formProblem, status: e.target.value as Problem["status"] } : null)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="Pending">Pending</option>
                    <option value="Approved">Approved</option>
                    <option value="Rejected">Rejected</option>
                  </select>
                )}
              </div>
            )}
            
            {isView && (
              <div className="md:col-span-2 pt-4 border-t border-gray-200">
                <div className="flex items-center gap-6 text-sm text-gray-500">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    Created: {new Date(formProblem?.createdDate || "").toLocaleDateString()}
                  </div>
                  <div className="flex items-center gap-2">
                    <User className="h-4 w-4" />
                    By: {formProblem?.creator}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
        
        <div className="px-6 py-4 bg-gray-50 rounded-b-xl flex justify-end gap-3">
          <Button onClick={onClose}>
            {isView ? "Close" : "Cancel"}
          </Button>
          {!isView && (
            <Button onClick={handleSave} variant="primary">
              {isCreate ? "Create Problem" : "Save Changes"}
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}

// --- Main Component ---
export default function ProblemManagementPage() {
  const [problems, setProblems] = useState<Problem[]>(mockProblems)
  const [selectedProblem, setSelectedProblem] = useState<Problem | null>(null)
  const [deletingProblem, setDeletingProblem] = useState<Problem | null>(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [dialogMode, setDialogMode] = useState<"view" | "edit" | "create">("view")
  const [toasts, setToasts] = useState<ToastProps[]>([])

  const addToast = (toast: Omit<ToastProps, "id">) => {
    const id = new Date().getTime()
    setToasts((prev) => [...prev, { ...toast, id }])
  }
  
  const removeToast = (id: number) => setToasts((prev) => prev.filter((t) => t.id !== id))

  const handleViewProblem = (problem: Problem) => {
    setSelectedProblem(problem)
    setDialogMode("view")
    setIsDialogOpen(true)
  }

  const handleEditProblem = (problem: Problem) => {
    setSelectedProblem(problem)
    setDialogMode("edit")
    setIsDialogOpen(true)
  }

  const handleCreateProblem = () => {
    setSelectedProblem(null)
    setDialogMode("create")
    setIsDialogOpen(true)
  }

  const handleDeleteProblem = (problem: Problem) => {
    setDeletingProblem(problem)
    setIsDeleteDialogOpen(true)
  }

  const confirmDeleteProblem = () => {
    if (!deletingProblem) return
    
    setProblems(problems.filter((problem) => problem.id !== deletingProblem.id))
    addToast({
      title: "Problem Deleted",
      description: `${deletingProblem.title} has been successfully deleted.`,
      type: "error",
    })
    
    setIsDeleteDialogOpen(false)
    setDeletingProblem(null)
  }

  const handleSaveProblem = (problemData: Problem) => {
    if (dialogMode === "create") {
      setProblems([problemData, ...problems])
      addToast({
        title: "Problem Created",
        description: `${problemData.title} has been successfully created.`,
        type: "success",
      })
    } else {
      setProblems(problems.map((problem) => (problem.id === problemData.id ? problemData : problem)))
      addToast({
        title: "Problem Updated",
        description: `${problemData.title} has been successfully updated.`,
        type: "success",
      })
    }
  }

  const handleApproveProblem = (problemId: string) => {
    const problem = problems.find((p) => p.id === problemId)
    setProblems(problems.map((problem) => (problem.id === problemId ? { ...problem, status: "Approved" as const } : problem)))
    addToast({
      title: "Problem Approved",
      description: `${problem?.title} has been approved.`,
      type: "success",
    })
  }

  const handleRejectProblem = (problemId: string) => {
    const problem = problems.find((p) => p.id === problemId)
    setProblems(problems.map((problem) => (problem.id === problemId ? { ...problem, status: "Rejected" as const } : problem)))
    addToast({
      title: "Problem Rejected",
      description: `${problem?.title} has been rejected.`,
      type: "error",
    })
  }

  const getDifficultyVariant = (difficulty: string) => {
    switch (difficulty) {
      case "Easy": return "success"
      case "Medium": return "warning"
      case "Hard": return "destructive"
      default: return "default"
    }
  }

  const getStatusVariant = (status: string) => {
    switch (status) {
      case "Approved": return "success"
      case "Pending": return "warning"
      case "Rejected": return "destructive"
      default: return "secondary"
    }
  }

  const pendingCount = problems.filter(p => p.status === "Pending").length
  const approvedCount = problems.filter(p => p.status === "Approved").length

  return (
    <div className="min-h-screen bg-gray-50">
      <ToastContainer toasts={toasts} removeToast={removeToast} />
      
      <div className="max-w-7xl mx-auto p-6">
        <div className="mb-8">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Problem Management</h1>
              <p className="text-gray-600">Review and manage coding problems from creators</p>
              <div className="flex items-center gap-6 mt-3">
                <div className="flex items-center gap-2 text-sm">
                  <div className="h-3 w-3 rounded-full bg-yellow-400"></div>
                  <span className="text-gray-600">{pendingCount} Pending Review</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <div className="h-3 w-3 rounded-full bg-green-400"></div>
                  <span className="text-gray-600">{approvedCount} Approved</span>
                </div>
              </div>
            </div>
            <Button onClick={handleCreateProblem} variant="primary">
              <Plus className="h-4 w-4" />
              Create Problem
            </Button>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">All Problems ({problems.length})</h2>
          </div>
          
          <Table>
            <thead>
              <TableRow>
                <TableHead>Problem</TableHead>
                <TableHead>Difficulty</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Creator</TableHead>
                <TableHead>Created</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </thead>
            <tbody>
              {problems.map((problem) => (
                <TableRow key={problem.id}>
                  <TableCell>
                    <div className="flex items-start">
                      <div className="h-10 w-10 rounded-lg bg-gradient-to-r from-purple-500 to-pink-600 flex items-center justify-center text-white font-bold text-sm mr-3 mt-0.5">
                        <Code className="h-5 w-5" />
                      </div>
                      <div className="flex-1">
                        <div className="font-medium text-gray-900 line-clamp-1">{problem.title}</div>
                        <div className="text-sm text-gray-500 mt-1">{problem.category}</div>
                        <div className="flex flex-wrap gap-1 mt-2">
                          {problem.tags.slice(0, 3).map((tag, index) => (
                            <Badge key={index} variant="secondary">{tag}</Badge>
                          ))}
                          {problem.tags.length > 3 && (
                            <Badge variant="default">+{problem.tags.length - 3}</Badge>
                          )}
                        </div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={getDifficultyVariant(problem.difficulty)}>
                      {problem.difficulty}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant={getStatusVariant(problem.status)}>
                      {problem.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center">
                      <div className="h-8 w-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-white font-medium text-xs mr-2">
                        {problem.creator.charAt(0).toUpperCase()}
                      </div>
                      <span className="text-gray-900 font-medium">{problem.creator}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-gray-600">
                    {new Date(problem.createdDate).toLocaleDateString()}
                  </TableCell>
                  <TableCell>
                    <DropdownMenu
                      trigger={
                        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                          <MoreHorizontal className="h-4 w-4 text-gray-500" />
                        </button>
                      }
                    >
                      <DropdownItem onClick={() => handleViewProblem(problem)}>
                        <Eye className="h-4 w-4 text-gray-600" />
                        <span>View Details</span>
                      </DropdownItem>
                      <DropdownItem onClick={() => handleEditProblem(problem)}>
                        <Edit className="h-4 w-4 text-gray-600" />
                        <span>Edit Problem</span>
                      </DropdownItem>
                      {problem.status === "Pending" && (
                        <>
                          <DropdownItem 
                            onClick={() => handleApproveProblem(problem.id)}
                            className="text-green-600 hover:bg-green-50"
                          >
                            <Check className="h-4 w-4 text-green-600" />
                            <span>Approve</span>
                          </DropdownItem>
                          <DropdownItem 
                            onClick={() => handleRejectProblem(problem.id)}
                            className="text-yellow-600 hover:bg-yellow-50"
                          >
                            <X className="h-4 w-4 text-yellow-600" />
                            <span>Reject</span>
                          </DropdownItem>
                        </>
                      )}
                      <DropdownItem 
                        onClick={() => handleDeleteProblem(problem)} 
                        className="text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="h-4 w-4 text-red-600" />
                        <span>Delete Problem</span>
                      </DropdownItem>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </tbody>
          </Table>
        </div>

        <ProblemDialog
          problem={selectedProblem}
          open={isDialogOpen}
          onClose={() => {
            setIsDialogOpen(false)
            setSelectedProblem(null)
          }}
          onSave={handleSaveProblem}
          mode={dialogMode}
        />

        <DeleteConfirmDialog
          problem={deletingProblem}
          open={isDeleteDialogOpen}
          onClose={() => {
            setIsDeleteDialogOpen(false)
            setDeletingProblem(null)
          }}
          onConfirm={confirmDeleteProblem}
        />
      </div>
    </div>
  )
}