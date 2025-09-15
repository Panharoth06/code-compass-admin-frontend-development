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

const mockPackages: PackageItem[] = [
  {
    id: "1",
    name: "Array Fundamentals",
    description: "Master the basics of array manipulation and common algorithms",
    difficulty: "Beginner",
    category: "Data Structures",
    creator: "alex_thunder",
    status: "Approved",
    createdDate: "2024-02-15",
    problemCount: 5,
    problems: ["Two Sum Problem", "Maximum Subarray Sum", "Array Rotation", "Find Duplicates", "Merge Arrays"],
  },
  {
    id: "2",
    name: "Tree Algorithms",
    description: "Comprehensive guide to binary trees, BSTs, and tree traversal techniques",
    difficulty: "Intermediate",
    category: "Algorithms",
    creator: "sarah_dev",
    status: "Pending",
    createdDate: "2024-03-01",
    problemCount: 8,
    problems: [
      "Binary Tree Traversal",
      "Binary Search Tree",
      "Tree Height Calculation",
      "Lowest Common Ancestor",
      "Tree Serialization",
      "Path Sum Problems",
      "Tree Validation",
      "Tree Construction",
    ],
  },
  {
    id: "3",
    name: "Dynamic Programming Mastery",
    description: "Advanced dynamic programming patterns and optimization techniques",
    difficulty: "Advanced",
    category: "Algorithms",
    creator: "mike_algo",
    status: "Approved",
    createdDate: "2024-02-28",
    problemCount: 12,
    problems: [
      "Fibonacci Sequence",
      "Longest Common Subsequence",
      "Knapsack Problem",
      "Edit Distance",
      "Coin Change",
      "House Robber",
      "Palindrome Partitioning",
      "Word Break",
      "Maximum Product Subarray",
      "Unique Paths",
      "Jump Game",
      "Stock Trading",
    ],
  },
  {
    id: "4",
    name: "Graph Theory Basics",
    description: "Introduction to graph algorithms and traversal methods",
    difficulty: "Intermediate",
    category: "Graph Theory",
    creator: "jenny_graph",
    status: "Pending",
    createdDate: "2024-03-05",
    problemCount: 6,
    problems: [
      "Graph Shortest Path",
      "DFS Implementation",
      "BFS Implementation",
      "Cycle Detection",
      "Topological Sort",
      "Connected Components",
    ],
  },
  {
    id: "5",
    name: "String Processing",
    description: "String manipulation algorithms and pattern matching",
    difficulty: "Beginner",
    category: "String Algorithms",
    creator: "tom_string",
    status: "Rejected",
    createdDate: "2024-03-03",
    problemCount: 4,
    problems: ["String Palindrome Check", "Anagram Detection", "String Rotation", "Pattern Matching"],
  },
]

// Custom Toast Hook (simplified)
function useToast() {
  const [toasts, setToasts] = useState<Array<{id: string, title: string, description: string, variant?: string}>>([])

  const toast = ({ title, description, variant }: { title: string, description: string, variant?: string }) => {
    const id = Math.random().toString(36).substr(2, 9)
    setToasts(prev => [...prev, { id, title, description, variant }])
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id))
    }, 3000)
  }

  return { toast, toasts }
}

// Modern Toast Component with animations
function ToastContainer({ toasts }: { toasts: Array<{id: string, title: string, description: string, variant?: string}> }) {
  if (toasts.length === 0) return null

  return (
    <div className="fixed top-6 right-6 z-50 space-y-3">
      {toasts.map(toast => (
        <div
          key={toast.id}
          className={`p-4 rounded-xl shadow-lg backdrop-blur-sm border max-w-sm transform transition-all duration-300 ease-out animate-in slide-in-from-right ${
            toast.variant === 'destructive' 
              ? 'bg-red-50/90 border-red-200/60 text-red-900' 
              : 'bg-green-50/90 border-green-200/60 text-green-900'
          }`}
        >
          <div className="font-semibold text-sm">{toast.title}</div>
          <div className="text-xs opacity-80 mt-1">{toast.description}</div>
        </div>
      ))}
    </div>
  )
}

// Modern Icons
function PlusIcon() {
  return (
    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
    </svg>
  )
}

function MoreOptionsIcon() {
  return (
    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
    </svg>
  )
}

function EyeIcon() {
  return (
    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
    </svg>
  )
}

// Modern Dropdown Menu Component
function DropdownMenu({
  trigger,
  children,
  open,
  onOpenChange,
}: {
  trigger: React.ReactNode
  children: React.ReactNode
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  return (
    <div className="relative">
      <div onClick={() => onOpenChange(!open)} className="cursor-pointer">
        {trigger}
      </div>
      {open && (
        <>
          <div 
            className="fixed inset-0 z-10" 
            onClick={() => onOpenChange(false)}
          />
          <div className="absolute right-0 mt-2 w-52 bg-white/95 backdrop-blur-xl rounded-xl shadow-xl border border-gray-200/60 z-20 py-2 overflow-hidden">
            {children}
          </div>
        </>
      )}
    </div>
  )
}

// Modern Dropdown Menu Item Component
function DropdownMenuItem({
  children,
  onClick,
  className = "",
  icon,
}: {
  children: React.ReactNode
  onClick: () => void
  className?: string
  icon?: React.ReactNode
}) {
  return (
    <button
      onClick={onClick}
      className={`w-full text-left px-4 py-3 text-sm hover:bg-gray-50/80 transition-all duration-200 flex items-center gap-3 ${className}`}
    >
      {icon && <span className="text-gray-500">{icon}</span>}
      {children}
    </button>
  )
}

// Modern Button Component
function Button({ 
  children, 
  onClick, 
  className = "", 
  variant = "default" 
}: { 
  children: React.ReactNode
  onClick?: () => void
  className?: string
  variant?: "default" | "primary" | "ghost"
}) {
  const baseClasses = "inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2"
  
  let variantClasses = ""
  if (variant === "primary") {
    variantClasses = "bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-lg hover:shadow-xl focus:ring-blue-500 transform hover:scale-[1.02]"
  } else if (variant === "ghost") {
    variantClasses = "bg-white/80 hover:bg-gray-50 text-gray-700 border border-gray-200/60 backdrop-blur-sm hover:border-gray-300/60"
  } else {
    variantClasses = "bg-white/90 hover:bg-gray-50 text-gray-700 border border-gray-200/60 backdrop-blur-sm hover:border-gray-300/60 shadow-sm"
  }

  return (
    <button
      onClick={onClick}
      className={`${baseClasses} ${variantClasses} ${className}`}
    >
      {children}
    </button>
  )
}

// Modern Badge Component
function Badge({ 
  children, 
  variant 
}: { 
  children: React.ReactNode
  variant?: "default" | "secondary" | "destructive" | "success"
}) {
  let classes = ""
  if (variant === "secondary") {
    classes = "bg-blue-100/80 text-blue-800 border border-blue-200/60"
  } else if (variant === "destructive") {
    classes = "bg-red-100/80 text-red-800 border border-red-200/60"
  } else if (variant === "success") {
    classes = "bg-green-100/80 text-green-800 border border-green-200/60"
  } else {
    classes = "bg-gray-100/80 text-gray-800 border border-gray-200/60"
  }
  
  return (
    <span className={`px-3 py-1 rounded-full text-xs font-medium backdrop-blur-sm ${classes}`}>
      {children}
    </span>
  )
}

// Modern Table Components
function Table({ children }: { children: React.ReactNode }) {
  return (
    <div className="overflow-hidden">
      <table className="w-full">{children}</table>
    </div>
  )
}

function TableHead({ children }: { children: React.ReactNode }) {
  return (
    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider bg-gray-50/80 backdrop-blur-sm">
      {children}
    </th>
  )
}

function TableRow({ children }: { children: React.ReactNode }) {
  return (
    <tr className="hover:bg-gray-50/50 transition-colors duration-200 border-b border-gray-100/60">
      {children}
    </tr>
  )
}

function TableCell({ children }: { children: React.ReactNode }) {
  return (
    <td className="px-6 py-4 text-sm text-gray-900">
      {children}
    </td>
  )
}

// Modern Package Dialog
function PackageDialog({
  packageItem,
  open,
  onClose,
  onSave,
  mode,
}: {
  packageItem: PackageItem | null
  open: boolean
  onClose: () => void
  onSave: (pkg: PackageItem) => void
  mode: "view" | "edit" | "create"
}) {
  const [formPackage, setFormPackage] = useState<PackageItem | null>(packageItem)

  useEffect(() => {
    setFormPackage(packageItem)
  }, [packageItem])

  if (!open) return null
  const isView = mode === "view"

  const defaultPackage: PackageItem = {
    id: "",
    name: "",
    description: "",
    difficulty: "Beginner",
    category: "",
    creator: "current_user",
    status: "Pending",
    createdDate: new Date().toISOString().split('T')[0],
    problemCount: 0,
    problems: []
  }

  const currentPackage = formPackage || defaultPackage

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/20 backdrop-blur-sm z-50">
      <div className="bg-white/95 backdrop-blur-xl p-8 rounded-2xl w-[500px] max-h-[90vh] overflow-y-auto shadow-2xl border border-gray-200/60">
        <h3 className="text-2xl font-bold mb-6 bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
          {mode === "create" ? "Create Package" : mode === "edit" ? "Edit Package" : "View Package"}
        </h3>
        <div className="space-y-5">
          <div>
            <label className="block text-sm font-semibold mb-2 text-gray-700">Package Name</label>
            <input
              value={currentPackage.name}
              disabled={isView}
              onChange={(e) => setFormPackage({ ...currentPackage, name: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-gray-200/60 bg-white/80 backdrop-blur-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/60 transition-all duration-200"
              placeholder="Enter package name..."
            />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-2 text-gray-700">Description</label>
            <textarea
              value={currentPackage.description}
              disabled={isView}
              onChange={(e) => setFormPackage({ ...currentPackage, description: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-gray-200/60 bg-white/80 backdrop-blur-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/60 transition-all duration-200 resize-none"
              rows={3}
              placeholder="Describe the package content..."
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-700">Difficulty</label>
              <select
                value={currentPackage.difficulty}
                disabled={isView}
                onChange={(e) => setFormPackage({ ...currentPackage, difficulty: e.target.value as PackageItem['difficulty'] })}
                className="w-full px-4 py-3 rounded-xl border border-gray-200/60 bg-white/80 backdrop-blur-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/60 transition-all duration-200"
              >
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-700">Category</label>
              <input
                value={currentPackage.category}
                disabled={isView}
                onChange={(e) => setFormPackage({ ...currentPackage, category: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-200/60 bg-white/80 backdrop-blur-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/60 transition-all duration-200"
                placeholder="e.g., Data Structures"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-700">Creator</label>
              <input 
                value={currentPackage.creator} 
                disabled 
                className="w-full px-4 py-3 rounded-xl border border-gray-200/60 bg-gray-50/80 text-gray-500" 
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-700">Status</label>
              <select
                value={currentPackage.status}
                disabled={isView}
                onChange={(e) => setFormPackage({ ...currentPackage, status: e.target.value as PackageItem['status'] })}
                className="w-full px-4 py-3 rounded-xl border border-gray-200/60 bg-white/80 backdrop-blur-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/60 transition-all duration-200"
              >
                <option value="Pending">Pending</option>
                <option value="Approved">Approved</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>
          </div>
        </div>
        <div className="mt-8 flex justify-end gap-3">
          <Button onClick={onClose} variant="ghost">
            Cancel
          </Button>
          {!isView && (
            <Button
              onClick={() => {
                onSave(currentPackage)
                onClose()
              }}
              variant="primary"
            >
              {mode === "create" ? "Create Package" : "Save Changes"}
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}

// Modern Manage Problems Dialog
function ManageProblemsDialog({
  packageItem,
  open,
  onClose,
  onSave,
}: {
  packageItem: PackageItem | null
  open: boolean
  onClose: () => void
  onSave: (packageId: string, problems: string[]) => void
}) {
  const [problems, setProblems] = useState<string[]>(packageItem?.problems || [])

  useEffect(() => {
    setProblems(packageItem?.problems || [])
  }, [packageItem])

  if (!open || !packageItem) return null

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/20 backdrop-blur-sm z-50">
      <div className="bg-white/95 backdrop-blur-xl p-8 rounded-2xl w-[500px] max-h-[90vh] overflow-y-auto shadow-2xl border border-gray-200/60">
        <h3 className="text-2xl font-bold mb-6 bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
          Manage Problems
        </h3>
        <div className="mb-4">
          <div className="text-sm text-gray-600 mb-1">Package: <span className="font-semibold text-gray-900">{packageItem.name}</span></div>
        </div>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold mb-2 text-gray-700">Problems (one per line)</label>
            <textarea
              value={problems.join("\n")}
              onChange={(e) => setProblems(e.target.value.split("\n").map((t) => t.trim()).filter(t => t.length > 0))}
              className="w-full px-4 py-3 rounded-xl border border-gray-200/60 bg-white/80 backdrop-blur-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/60 transition-all duration-200 resize-none h-80 font-mono text-sm"
              placeholder="Two Sum Problem&#10;Maximum Subarray Sum&#10;Array Rotation&#10;..."
            />
            <div className="mt-2 flex items-center justify-between">
              <p className="text-sm text-gray-500">Enter each problem on a new line</p>
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 bg-green-500 rounded-full"></div>
                <p className="text-sm font-medium text-gray-700">{problems.length} problems</p>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-8 flex justify-end gap-3">
          <Button onClick={onClose} variant="ghost">
            Cancel
          </Button>
          <Button
            onClick={() => {
              onSave(packageItem.id, problems)
              onClose()
            }}
            variant="primary"
          >
            Save Problems
          </Button>
        </div>
      </div>
    </div>
  )
}

// Modern Package Management Table
function PackageManagementTable({
  packages,
  onViewPackage,
  onEditPackage,
  onDeletePackage,
  onApprovePackage,
  onRejectPackage,
  onManageProblems,
}: {
  packages: PackageItem[]
  onViewPackage: (pkg: PackageItem) => void
  onEditPackage: (pkg: PackageItem) => void
  onDeletePackage: (id: string) => void
  onApprovePackage: (id: string) => void
  onRejectPackage: (id: string) => void
  onManageProblems: (pkg: PackageItem) => void
}) {
  const [openDropdowns, setOpenDropdowns] = useState<Record<string, boolean>>({})

  const toggleDropdown = (packageId: string) => {
    setOpenDropdowns(prev => ({
      ...prev,
      [packageId]: !prev[packageId]
    }))
  }

  const closeDropdown = (packageId: string) => {
    setOpenDropdowns(prev => ({
      ...prev,
      [packageId]: false
    }))
  }

  return (
    <div className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-xl border border-gray-200/60 overflow-hidden">
      <Table>
        <thead>
          <TableRow>
            <TableHead>Package</TableHead>
            <TableHead>Difficulty</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Problems</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </thead>
        <tbody>
          {packages.map((pkg) => (
            <TableRow key={pkg.id}>
              <TableCell>
                <div className="space-y-1">
                  <div className="font-semibold text-gray-900">{pkg.name}</div>
                  <div className="text-xs text-gray-500 font-medium px-2 py-1 bg-gray-100/60 rounded-lg inline-block">
                    {pkg.category}
                  </div>
                </div>
              </TableCell>
              <TableCell>
                <Badge
                  variant={pkg.difficulty === "Beginner" ? "default" : pkg.difficulty === "Intermediate" ? "secondary" : "destructive"}
                >
                  {pkg.difficulty}
                </Badge>
              </TableCell>
              <TableCell>
                <Badge
                  variant={pkg.status === "Pending" ? "secondary" : pkg.status === "Approved" ? "success" : "destructive"}
                >
                  {pkg.status}
                </Badge>
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 bg-blue-500 rounded-full"></div>
                  <span className="font-medium">{pkg.problemCount}</span>
                </div>
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-2">
                  <Button onClick={() => onViewPackage(pkg)} variant="ghost" className="px-3 py-2">
                    <EyeIcon />
                    View
                  </Button>
                  <DropdownMenu
                    trigger={
                      <Button variant="ghost" className="px-3 py-2">
                        <MoreOptionsIcon />
                      </Button>
                    }
                    open={openDropdowns[pkg.id] || false}
                    onOpenChange={(open) => open ? toggleDropdown(pkg.id) : closeDropdown(pkg.id)}
                  >
                    <DropdownMenuItem 
                      onClick={() => {
                        onEditPackage(pkg)
                        closeDropdown(pkg.id)
                      }}
                      icon={
                        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                      }
                    >
                      Edit Package
                    </DropdownMenuItem>
                    
                    <DropdownMenuItem 
                      onClick={() => {
                        onManageProblems(pkg)
                        closeDropdown(pkg.id)
                      }}
                      icon={
                        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                        </svg>
                      }
                    >
                      Manage Problems
                    </DropdownMenuItem>
                    
                    {pkg.status === "Pending" && (
                      <>
                        <DropdownMenuItem 
                          onClick={() => {
                            onApprovePackage(pkg.id)
                            closeDropdown(pkg.id)
                          }}
                          className="text-green-700"
                          icon={
                            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                          }
                        >
                          Approve Package
                        </DropdownMenuItem>
                        
                        <DropdownMenuItem 
                          onClick={() => {
                            onRejectPackage(pkg.id)
                            closeDropdown(pkg.id)
                          }}
                          className="text-red-700"
                          icon={
                            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                          }
                        >
                          Reject Package
                        </DropdownMenuItem>
                      </>
                    )}
                    
                    <div className="my-1 h-px bg-gray-200/60"></div>
                    <DropdownMenuItem 
                      onClick={() => {
                        onDeletePackage(pkg.id)
                        closeDropdown(pkg.id)
                      }}
                      className="text-red-700"
                      icon={
                        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      }
                    >
                      Delete Package
                    </DropdownMenuItem>
                  </DropdownMenu>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </tbody>
      </Table>
    </div>
  )
}

// Modern Main Page
export default function PackageManagementPage() {
  const [packages, setPackages] = useState<PackageItem[]>(mockPackages)
  const [selectedPackage, setSelectedPackage] = useState<PackageItem | null>(null)
  const [dialogMode, setDialogMode] = useState<"view" | "edit" | "create">("view")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [isProblemsDialogOpen, setIsProblemsDialogOpen] = useState(false)
  const { toast, toasts } = useToast()

  const handleViewPackage = (pkg: PackageItem) => {
    setSelectedPackage(pkg)
    setDialogMode("view")
    setIsDialogOpen(true)
  }
  
  const handleEditPackage = (pkg: PackageItem) => {
    setSelectedPackage(pkg)
    setDialogMode("edit")
    setIsDialogOpen(true)
  }
  
  const handleCreatePackage = () => {
    setSelectedPackage(null)
    setDialogMode("create")
    setIsDialogOpen(true)
  }
  
  const handleManageProblems = (pkg: PackageItem) => {
    setSelectedPackage(pkg)
    setIsProblemsDialogOpen(true)
  }
  
  const handleSavePackage = (updatedPackage: PackageItem) => {
    if (dialogMode === "create") {
      const newPackage = { 
        ...updatedPackage, 
        id: Date.now().toString(),
        createdDate: new Date().toISOString().split('T')[0]
      }
      setPackages([newPackage, ...packages])
      toast({ title: "Package Created", description: `${newPackage.name} has been successfully created.` })
    } else {
      setPackages(packages.map((pkg) => (pkg.id === updatedPackage.id ? updatedPackage : pkg)))
      toast({ title: "Package Updated", description: `${updatedPackage.name} has been successfully updated.` })
    }
  }
  
  const handleSaveProblems = (packageId: string, problems: string[]) => {
    setPackages(packages.map((pkg) => (pkg.id === packageId ? { ...pkg, problems, problemCount: problems.length } : pkg)))
    const pkg = packages.find((p) => p.id === packageId)
    toast({ title: "Problems Updated", description: `${pkg?.name} now contains ${problems.length} problems.` })
  }
  
  const handleDeletePackage = (packageId: string) => {
    const pkg = packages.find((p) => p.id === packageId)
    setPackages(packages.filter((pkg) => pkg.id !== packageId))
    toast({ title: "Package Deleted", description: `${pkg?.name} has been successfully deleted.`, variant: "destructive" })
  }
  
  const handleApprovePackage = (packageId: string) => {
    const pkg = packages.find((p) => p.id === packageId)
    setPackages(packages.map((pkg) => (pkg.id === packageId ? { ...pkg, status: "Approved" as const } : pkg)))
    toast({ title: "Package Approved", description: `${pkg?.name} has been approved.` })
  }
  
  const handleRejectPackage = (packageId: string) => {
    const pkg = packages.find((p) => p.id === packageId)
    setPackages(packages.map((pkg) => (pkg.id === packageId ? { ...pkg, status: "Rejected" as const } : pkg)))
    toast({ title: "Package Rejected", description: `${pkg?.name} has been rejected.`, variant: "destructive" })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/40">
      <div className="max-w-7xl mx-auto p-8 space-y-8">
        {/* Modern Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="space-y-2">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 via-blue-900 to-indigo-900 bg-clip-text text-transparent">
              Package Management
            </h1>
            <p className="text-gray-600 text-lg">
              Organize and manage learning packages with modern efficiency
            </p>
            <div className="flex items-center gap-4 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse"></div>
                <span>{packages.filter(p => p.status === 'Approved').length} Approved</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 bg-yellow-500 rounded-full animate-pulse"></div>
                <span>{packages.filter(p => p.status === 'Pending').length} Pending</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 bg-blue-500 rounded-full animate-pulse"></div>
                <span>{packages.reduce((sum, p) => sum + p.problemCount, 0)} Total Problems</span>
              </div>
            </div>
          </div>
          <Button onClick={handleCreatePackage} variant="primary" className="shadow-xl">
            <PlusIcon />
            Create Package
          </Button>
        </div>

        {/* Modern Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { 
              label: "Total Packages", 
              value: packages.length, 
              color: "blue", 
              icon: (
                <svg className="h-8 w-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
              )
            },
            { 
              label: "Approved", 
              value: packages.filter(p => p.status === 'Approved').length, 
              color: "green", 
              icon: (
                <svg className="h-8 w-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              )
            },
            { 
              label: "Pending Review", 
              value: packages.filter(p => p.status === 'Pending').length, 
              color: "yellow", 
              icon: (
                <svg className="h-8 w-8 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              )
            },
            { 
              label: "Total Problems", 
              value: packages.reduce((sum, p) => sum + p.problemCount, 0), 
              color: "purple", 
              icon: (
                <svg className="h-8 w-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
              )
            }
          ].map((stat, index) => (
            <div key={index} className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 shadow-lg border border-gray-200/60 hover:shadow-xl transition-all duration-300">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                  <p className="text-3xl font-bold text-gray-900 mt-1">{stat.value}</p>
                </div>
                <div className="opacity-80">
                  {stat.icon}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modern Table Container */}
        <PackageManagementTable
          packages={packages}
          onViewPackage={handleViewPackage}
          onEditPackage={handleEditPackage}
          onDeletePackage={handleDeletePackage}
          onApprovePackage={handleApprovePackage}
          onRejectPackage={handleRejectPackage}
          onManageProblems={handleManageProblems}
        />

        {/* Dialogs */}
        <PackageDialog
          packageItem={selectedPackage}
          open={isDialogOpen}
          onClose={() => {
            setIsDialogOpen(false)
            setSelectedPackage(null)
          }}
          onSave={handleSavePackage}
          mode={dialogMode}
        />

        <ManageProblemsDialog
          packageItem={selectedPackage}
          open={isProblemsDialogOpen}
          onClose={() => {
            setIsProblemsDialogOpen(false)
            setSelectedPackage(null)
          }}
          onSave={handleSaveProblems}
        />

        {/* Toast Container */}
        <ToastContainer toasts={toasts} />
      </div>
    </div>
  )
}