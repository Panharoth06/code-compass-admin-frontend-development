"use client"

import { useState, ReactNode, ChangeEvent, MouseEvent } from "react"
import {
  Search,
  MoreHorizontal,
  Check,
  X,
  Eye,
  Flag,
  FileText,
  Award,
  Package,
  User,
  UserPlus,
  Clock,
  CheckCircle,
  XCircle,
  Filter,
  AlertTriangle,
  Calendar,
  TrendingUp,
} from "lucide-react"

// Type definitions
interface CardProps {
  children: ReactNode;
  className?: string;
}

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "default" | "outline" | "ghost" | "destructive" | "success";
  size?: "default" | "sm" | "lg";
  className?: string;
  onClick?: (e: MouseEvent<HTMLButtonElement>) => void;
  disabled?: boolean;
}

interface BadgeProps {
  children: ReactNode;
  variant?: "default" | "destructive" | "secondary" | "outline" | "warning";
  className?: string;
}

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  className?: string;
  placeholder?: string;
  value?: string;
  onChange?: (e: ChangeEvent<HTMLInputElement>) => void;
}

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  className?: string;
  rows?: number;
  placeholder?: string;
  value?: string;
  onChange?: (e: ChangeEvent<HTMLTextAreaElement>) => void;
}

interface TableProps {
  children: ReactNode;
  className?: string;
}

interface TableCellProps {
  children: ReactNode;
  className?: string;
}

interface CheckboxProps {
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  className?: string;
}

interface SelectProps {
  children: ReactNode;
  value?: string;
  onValueChange?: (value: string) => void;
  className?: string;
}

interface DropdownMenuTriggerProps {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
}

interface DropdownMenuContentProps {
  children: ReactNode;
  isOpen?: boolean;
  onClose?: () => void;
  align?: "left" | "right";
}

interface DropdownMenuItemProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: "default" | "destructive" | "success";
  icon?: ReactNode;
}

interface DialogProps {
  children: ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

// Enhanced Custom Components
const Card = ({ children, className = "" }: CardProps) => (
  <div className={`bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200 ${className}`}>
    {children}
  </div>
)

const CardHeader = ({ children, className = "" }: CardProps) => (
  <div className={`px-6 py-4 ${className}`}>
    {children}
  </div>
)

const CardContent = ({ children, className = "" }: CardProps) => (
  <div className={`px-6 pb-6 ${className}`}>
    {children}
  </div>
)

const CardTitle = ({ children, className = "" }: CardProps) => (
  <h3 className={`text-lg font-semibold text-gray-900 ${className}`}>
    {children}
  </h3>
)

const CardDescription = ({ children, className = "" }: CardProps) => (
  <p className={`text-sm text-gray-500 mt-1 ${className}`}>
    {children}
  </p>
)

const Badge = ({ children, variant = "default", className = "" }: BadgeProps) => {
  const variants = {
    default: "bg-emerald-100 text-emerald-800 border-emerald-200",
    destructive: "bg-red-100 text-red-800 border-red-200",
    secondary: "bg-amber-100 text-amber-800 border-amber-200",
    outline: "bg-gray-50 text-gray-600 border-gray-200",
    warning: "bg-orange-100 text-orange-800 border-orange-200"
  }
  
  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${variants[variant]} ${className}`}>
      {children}
    </span>
  )
}

const Button = ({ children, variant = "default", size = "default", className = "", onClick, disabled, ...props }: ButtonProps) => {
  const variants = {
    default: "bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:from-blue-700 hover:to-blue-800 shadow-sm",
    outline: "border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 hover:border-gray-400",
    ghost: "text-gray-700 hover:bg-gray-100",
    destructive: "bg-gradient-to-r from-red-600 to-red-700 text-white hover:from-red-700 hover:to-red-800 shadow-sm",
    success: "bg-gradient-to-r from-emerald-600 to-emerald-700 text-white hover:from-emerald-700 hover:to-emerald-800 shadow-sm"
  }
  
  const sizes = {
    default: "px-4 py-2 text-sm",
    sm: "px-3 py-1.5 text-sm",
    lg: "px-6 py-3 text-base",
  }
  
  return (
    <button
      className={`inline-flex items-center justify-center rounded-lg font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ${variants[variant]} ${sizes[size]} ${className}`}
      onClick={onClick}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  )
}

const Input = ({ className = "", ...props }: InputProps) => (
  <input
    className={`flex h-11 w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:opacity-50 transition-colors ${className}`}
    {...props}
  />
)

const Textarea = ({ className = "", rows = 3, ...props }: TextareaProps) => (
  <textarea
    className={`flex w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:opacity-50 transition-colors ${className}`}
    rows={rows}
    {...props}
  />
)

const Table = ({ children, className = "" }: TableProps) => (
  <div className="overflow-hidden rounded-lg border border-gray-200">
    <div className="overflow-x-auto">
      <table className={`w-full table-auto ${className}`}>
        {children}
      </table>
    </div>
  </div>
)

const TableHeader = ({ children }: { children: ReactNode }) => (
  <thead className="bg-gradient-to-r from-gray-50 to-gray-100">
    {children}
  </thead>
)

const TableBody = ({ children }: { children: ReactNode }) => (
  <tbody className="divide-y divide-gray-200 bg-white">
    {children}
  </tbody>
)

const TableRow = ({ children, className = "" }: CardProps) => (
  <tr className={`hover:bg-gray-50 transition-colors ${className}`}>
    {children}
  </tr>
)

const TableHead = ({ children, className = "" }: CardProps) => (
  <th className={`px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider ${className}`}>
    {children}
  </th>
)

const TableCell = ({ children, className = "" }: TableCellProps) => (
  <td className={`px-6 py-4 whitespace-nowrap text-sm ${className}`}>
    {children}
  </td>
)

const Checkbox = ({ checked, onCheckedChange, className = "" }: CheckboxProps) => (
  <input
    type="checkbox"
    checked={checked}
    onChange={(e) => onCheckedChange?.(e.target.checked)}
    className={`h-4 w-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500 focus:ring-offset-0 ${className}`}
  />
)

const Select = ({ children, value, onValueChange, className = "" }: SelectProps) => {
  return (
    <select
      value={value}
      onChange={(e) => onValueChange?.(e.target.value)}
      className={`flex h-11 w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${className}`}
    >
      {children}
    </select>
  )
}

const DropdownMenu = ({ children }: { children: ReactNode }) => (
  <div className="relative inline-block text-left">
    {children}
  </div>
)

const DropdownMenuTrigger = ({ children, onClick, className = "" }: DropdownMenuTriggerProps) => (
  <button
    onClick={onClick}
    className={`inline-flex items-center justify-center rounded-lg p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors ${className}`}
  >
    {children}
  </button>
)

const DropdownMenuContent = ({ children, isOpen, onClose, align = "right" }: DropdownMenuContentProps) => {
  if (!isOpen) return null
  
  const alignClasses = align === "left" ? "left-0" : "right-0"
  
  return (
    <>
      <div className="fixed inset-0 z-10" onClick={onClose} />
      <div className={`absolute ${alignClasses} top-full mt-2 w-48 rounded-lg shadow-lg bg-white ring-1 ring-black ring-opacity-5 z-20 border border-gray-200`}>
        <div className="py-1">
          {children}
        </div>
      </div>
    </>
  )
}

const DropdownMenuItem = ({ children, onClick, variant = "default", icon }: DropdownMenuItemProps) => {
  const variants = {
    default: "text-gray-700 hover:bg-gray-50",
    destructive: "text-red-600 hover:bg-red-50",
    success: "text-emerald-600 hover:bg-emerald-50"
  }
  
  return (
    <button
      onClick={onClick}
      className={`flex items-center w-full px-4 py-2 text-sm transition-colors ${variants[variant]}`}
    >
      {icon && <span className="mr-3">{icon}</span>}
      {children}
    </button>
  )
}

const Dialog = ({ children, open, onOpenChange }: DialogProps) => {
  if (!open) return null
  
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm" onClick={() => onOpenChange?.(false)} />
      <div className="relative bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-gray-200">
        {children}
      </div>
    </div>
  )
}

const DialogContent = ({ children, className = "" }: CardProps) => (
  <div className={`p-6 ${className}`}>
    {children}
  </div>
)

const DialogHeader = ({ children }: { children: ReactNode }) => (
  <div className="mb-6 pb-4 border-b border-gray-200">
    {children}
  </div>
)

const DialogTitle = ({ children, className = "" }: CardProps) => (
  <h2 className={`text-xl font-semibold text-gray-900 ${className}`}>
    {children}
  </h2>
)

const DialogDescription = ({ children, className = "" }: CardProps) => (
  <p className={`text-sm text-gray-500 mt-2 ${className}`}>
    {children}
  </p>
)

const DialogFooter = ({ children, className = "" }: CardProps) => (
  <div className={`flex justify-end space-x-3 mt-8 pt-4 border-t border-gray-200 ${className}`}>
    {children}
  </div>
)

// Type definitions for data
interface Report {
  id: string;
  reporter: string;
  reportedEntity: string;
  entityType: string;
  reason: string;
  reportCount: number;
  status: string;
  dateSubmitted: string;
  description: string;
  priority: string;
}

interface CreatorRequest {
  id: string;
  creator: string;
  type: string;
  title: string;
  status: string;
  date: string;
  description: string;
  difficulty: string;
}

// Mock data (keeping the same as original)
const mockReports: Report[] = [
  {
    id: "R001",
    reporter: "user123",
    reportedEntity: "Problem: Binary Tree Traversal",
    entityType: "Problem",
    reason: "Inappropriate content",
    reportCount: 3,
    status: "Pending",
    dateSubmitted: "2024-01-20",
    description: "The problem contains offensive language in the description.",
    priority: "High"
  },
  {
    id: "R002",
    reporter: "coder456",
    reportedEntity: "User: spam_user",
    entityType: "User",
    reason: "Spam behavior",
    reportCount: 7,
    status: "Resolved",
    dateSubmitted: "2024-01-19",
    description: "User is posting spam solutions and comments.",
    priority: "Critical"
  },
  {
    id: "R003",
    reporter: "dev789",
    reportedEntity: "Badge: Fake Achievement",
    entityType: "Badge",
    reason: "Misleading criteria",
    reportCount: 2,
    status: "Pending",
    dateSubmitted: "2024-01-18",
    description: "Badge criteria is impossible to achieve as described.",
    priority: "Medium"
  },
  {
    id: "R004",
    reporter: "algo_master",
    reportedEntity: "Package: Broken Collection",
    entityType: "Package",
    reason: "Technical issues",
    reportCount: 5,
    status: "Ignored",
    dateSubmitted: "2024-01-17",
    description: "Package contains problems with incorrect test cases.",
    priority: "Low"
  },
  {
    id: "R005",
    reporter: "student_dev",
    reportedEntity: "Problem: Plagiarized Code",
    entityType: "Problem",
    reason: "Copyright violation",
    reportCount: 1,
    status: "Pending",
    dateSubmitted: "2024-01-16",
    description: "Problem appears to be copied from another platform.",
    priority: "High"
  },
]

const mockCreatorRequests: CreatorRequest[] = [
  {
    id: "CR001",
    creator: "alex_dev",
    type: "Problem",
    title: "Advanced Graph Algorithms",
    status: "Pending",
    date: "2024-01-20",
    description: "Comprehensive problem covering Dijkstra's algorithm and variations.",
    difficulty: "Hard"
  },
  {
    id: "CR002",
    creator: "sarah_code",
    type: "Badge",
    title: "Code Review Master",
    status: "Approved",
    date: "2024-01-19",
    description: "Badge for users who provide helpful code reviews.",
    difficulty: "N/A"
  },
  {
    id: "CR003",
    creator: "mike_algo",
    type: "Package",
    title: "Dynamic Programming Mastery",
    status: "Rejected",
    date: "2024-01-18",
    description: "Collection of advanced DP problems for experienced developers.",
    difficulty: "Expert"
  },
  {
    id: "CR004",
    creator: "jenny_data",
    type: "Role Upgrade",
    title: "Senior Creator Application",
    status: "Pending",
    date: "2024-01-17",
    description: "Application for senior creator role with additional privileges.",
    difficulty: "N/A"
  },
  {
    id: "CR005",
    creator: "tom_ml",
    type: "Problem",
    title: "Machine Learning Optimization",
    status: "Approved",
    date: "2024-01-16",
    description: "Problem focusing on ML model optimization techniques.",
    difficulty: "Medium"
  },
  {
    id: "CR006",
    creator: "emma_ui",
    type: "Badge",
    title: "UI/UX Champion",
    status: "Pending",
    date: "2024-01-15",
    description: "Badge for solving frontend and design-related problems.",
    difficulty: "N/A"
  },
]

export default function ReportsAndModeration() {
  const [reports, setReports] = useState<Report[]>(mockReports)
  const [creatorRequests, setCreatorRequests] = useState<CreatorRequest[]>(mockCreatorRequests)
  const [selectedReports, setSelectedReports] = useState<string[]>([])
  const [selectedRequests, setSelectedRequests] = useState<string[]>([])
  const [reportSearchTerm, setReportSearchTerm] = useState("")
  const [requestSearchTerm, setRequestSearchTerm] = useState("")
  const [reportStatusFilter, setReportStatusFilter] = useState("all")
  const [reportTypeFilter, setReportTypeFilter] = useState("all")
  const [requestStatusFilter, setRequestStatusFilter] = useState("all")
  const [requestTypeFilter, setRequestTypeFilter] = useState("all")
  const [selectedItem, setSelectedItem] = useState<Report | CreatorRequest | null>(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [dialogType, setDialogType] = useState<"report" | "request">("report")
  const [responseMessage, setResponseMessage] = useState("")
  const [activeTab, setActiveTab] = useState<"reports" | "requests">("reports")
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)

  // Filter reports
  const filteredReports = reports.filter((report) => {
    const matchesSearch =
      report.reporter.toLowerCase().includes(reportSearchTerm.toLowerCase()) ||
      report.reportedEntity.toLowerCase().includes(reportSearchTerm.toLowerCase()) ||
      report.reason.toLowerCase().includes(reportSearchTerm.toLowerCase())

    const matchesStatus = reportStatusFilter === "all" || report.status === reportStatusFilter
    const matchesType = reportTypeFilter === "all" || report.entityType === reportTypeFilter

    return matchesSearch && matchesStatus && matchesType
  })

  // Filter creator requests
  const filteredRequests = creatorRequests.filter((request) => {
    const matchesSearch =
      request.creator.toLowerCase().includes(requestSearchTerm.toLowerCase()) ||
      request.title.toLowerCase().includes(requestSearchTerm.toLowerCase()) ||
      request.type.toLowerCase().includes(requestSearchTerm.toLowerCase())

    const matchesStatus = requestStatusFilter === "all" || request.status === requestStatusFilter
    const matchesType = requestTypeFilter === "all" || request.type === requestTypeFilter

    return matchesSearch && matchesStatus && matchesType
  })

  const handleSelectAllReports = (checked: boolean) => {
    if (checked) {
      setSelectedReports(filteredReports.map((report) => report.id))
    } else {
      setSelectedReports([])
    }
  }

  const handleSelectAllRequests = (checked: boolean) => {
    if (checked) {
      setSelectedRequests(filteredRequests.map((request) => request.id))
    } else {
      setSelectedRequests([])
    }
  }

  const handleSelectReport = (reportId: string, checked: boolean) => {
    if (checked) {
      setSelectedReports([...selectedReports, reportId])
    } else {
      setSelectedReports(selectedReports.filter((id) => id !== reportId))
    }
  }

  const handleSelectRequest = (requestId: string, checked: boolean) => {
    if (checked) {
      setSelectedRequests([...selectedRequests, requestId])
    } else {
      setSelectedRequests(selectedRequests.filter((id) => id !== requestId))
    }
  }

  const handleViewItem = (item: Report | CreatorRequest, type: "report" | "request") => {
    setSelectedItem(item)
    setDialogType(type)
    setIsDialogOpen(true)
    setResponseMessage("")
    setOpenDropdown(null)
  }

  const handleItemAction = (item: Report | CreatorRequest, action: string, type: "report" | "request") => {
    console.log(`${action} ${type}:`, item.id)
    if (type === "report") {
      setReports(reports.map(r => 
        r.id === item.id 
          ? { ...r, status: action === "resolve" ? "Resolved" : action === "ignore" ? "Ignored" : r.status }
          : r
      ))
    } else {
      setCreatorRequests(creatorRequests.map(r => 
        r.id === item.id 
          ? { ...r, status: action === "approve" ? "Approved" : action === "reject" ? "Rejected" : r.status }
          : r
      ))
    }
    setOpenDropdown(null)
  }

  const handleRespond = (action: string) => {
    if (selectedItem) {
      handleItemAction(selectedItem, action, dialogType)
      setIsDialogOpen(false)
      setSelectedItem(null)
      setResponseMessage("")
    }
  }

  const getStatusBadgeVariant = (status: string): "default" | "destructive" | "secondary" | "outline" => {
    switch (status) {
      case "Approved":
      case "Resolved":
        return "default"
      case "Rejected":
        return "destructive"
      case "Pending":
        return "secondary"
      case "Ignored":
        return "outline"
      default:
        return "outline"
    }
  }

  const getPriorityBadgeVariant = (priority: string): "default" | "destructive" | "warning" | "secondary" | "outline" => {
    switch (priority) {
      case "Critical":
        return "destructive"
      case "High":
        return "warning"
      case "Medium":
        return "secondary"
      case "Low":
        return "outline"
      default:
        return "outline"
    }
  }

  const getEntityTypeIcon = (entityType: string): ReactNode => {
    switch (entityType) {
      case "Problem":
        return <FileText className="h-4 w-4" />
      case "Badge":
        return <Award className="h-4 w-4" />
      case "Package":
        return <Package className="h-4 w-4" />
      case "User":
        return <User className="h-4 w-4" />
      case "Role Upgrade":
        return <UserPlus className="h-4 w-4" />
      default:
        return <Flag className="h-4 w-4" />
    }
  }

  const getReportStats = () => {
    return {
      total: reports.length,
      pending: reports.filter((r) => r.status === "Pending").length,
      resolved: reports.filter((r) => r.status === "Resolved").length,
      ignored: reports.filter((r) => r.status === "Ignored").length,
    }
  }

  const getRequestStats = () => {
    return {
      total: creatorRequests.length,
      pending: creatorRequests.filter((r) => r.status === "Pending").length,
      approved: creatorRequests.filter((r) => r.status === "Approved").length,
      rejected: creatorRequests.filter((r) => r.status === "Rejected").length,
    }
  }

  const reportStats = getReportStats()
  const requestStats = getRequestStats()

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
      <div className="p-6 space-y-8 max-w-7xl mx-auto">
        {/* Enhanced Header */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                <Flag className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Reports & Moderation</h1>
                <p className="text-gray-600 flex items-center">
                  <Calendar className="w-4 h-4 mr-2" />
                  Manage user reports and creator requests efficiently
                </p>
              </div>
            </div>
            
          </div>
        </div>

        {/* Enhanced Tab Navigation */}
        <div className="bg-white rounded-xl p-2 shadow-sm border border-gray-200">
          <div className="flex space-x-1">
            <button
              onClick={() => setActiveTab("reports")}
              className={`flex items-center px-6 py-3 text-sm font-medium rounded-lg transition-all duration-200 ${
                activeTab === "reports" 
                  ? "bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg shadow-blue-500/25" 
                  : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
              }`}
            >
              <Flag className="w-4 h-4 mr-2" />
              User Reports
              {reportStats.pending > 0 && (
                <span className={`ml-2 px-2 py-1 text-xs rounded-full ${
                  activeTab === "reports" 
                    ? "bg-white/20 text-white" 
                    : "bg-red-100 text-red-600"
                }`}>
                  {reportStats.pending}
                </span>
              )}
            </button>
            <button
              onClick={() => setActiveTab("requests")}
              className={`flex items-center px-6 py-3 text-sm font-medium rounded-lg transition-all duration-200 ${
                activeTab === "requests" 
                  ? "bg-gradient-to-r from-emerald-500 to-emerald-600 text-white shadow-lg shadow-emerald-500/25" 
                  : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
              }`}
            >
              <FileText className="w-4 h-4 mr-2" />
              Creator Requests
              {requestStats.pending > 0 && (
                <span className={`ml-2 px-2 py-1 text-xs rounded-full ${
                  activeTab === "requests" 
                    ? "bg-white/20 text-white" 
                    : "bg-orange-100 text-orange-600"
                }`}>
                  {requestStats.pending}
                </span>
              )}
            </button>
          </div>
        </div>

        {activeTab === "reports" && (
          <div className="space-y-6">
            {/* Enhanced Report Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
                <CardHeader className="flex flex-row items-center justify-between pb-3">
                  <CardTitle className="text-sm font-medium text-blue-900">Total Reports</CardTitle>
                  <div className="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center">
                    <Flag className="h-5 w-5 text-white" />
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="text-3xl font-bold text-blue-900">{reportStats.total}</div>
                  <div className="flex items-center text-sm text-blue-700 mt-2">
                    <TrendingUp className="w-4 h-4 mr-1" />
                    +12% from last month
                  </div>
                </CardContent>
              </Card>
              
              <Card className="bg-gradient-to-br from-amber-50 to-amber-100 border-amber-200">
                <CardHeader className="flex flex-row items-center justify-between pb-3">
                  <CardTitle className="text-sm font-medium text-amber-900">Pending</CardTitle>
                  <div className="w-10 h-10 bg-amber-500 rounded-xl flex items-center justify-center">
                    <Clock className="h-5 w-5 text-white" />
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="text-3xl font-bold text-amber-900">{reportStats.pending}</div>
                  <div className="text-sm text-amber-700 mt-2">Requires attention</div>
                </CardContent>
              </Card>
              
              <Card className="bg-gradient-to-br from-emerald-50 to-emerald-100 border-emerald-200">
                <CardHeader className="flex flex-row items-center justify-between pb-3">
                  <CardTitle className="text-sm font-medium text-emerald-900">Resolved</CardTitle>
                  <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center">
                    <CheckCircle className="h-5 w-5 text-white" />
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="text-3xl font-bold text-emerald-900">{reportStats.resolved}</div>
                  <div className="text-sm text-emerald-700 mt-2">Successfully handled</div>
                </CardContent>
              </Card>
              
              <Card className="bg-gradient-to-br from-gray-50 to-gray-100 border-gray-200">
                <CardHeader className="flex flex-row items-center justify-between pb-3">
                  <CardTitle className="text-sm font-medium text-gray-900">Ignored</CardTitle>
                  <div className="w-10 h-10 bg-gray-500 rounded-xl flex items-center justify-center">
                    <XCircle className="h-5 w-5 text-white" />
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="text-3xl font-bold text-gray-900">{reportStats.ignored}</div>
                  <div className="text-sm text-gray-700 mt-2">No action needed</div>
                </CardContent>
              </Card>
            </div>

            {/* Enhanced Report Filters */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Filter className="w-5 h-5 mr-2" />
                  Filter Reports
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                  <div className="lg:col-span-1">
                    <div className="relative">
                      <Search className="absolute left-3 top-3.5 h-4 w-4 text-gray-400" />
                      <Input
                        placeholder="Search reports..."
                        value={reportSearchTerm}
                        onChange={(e) => setReportSearchTerm(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>
                  <Select value={reportTypeFilter} onValueChange={setReportTypeFilter}>
                    <option value="all">All Types</option>
                    <option value="Problem">Problem</option>
                    <option value="User">User</option>
                    <option value="Badge">Badge</option>
                    <option value="Package">Package</option>
                  </Select>
                  <Select value={reportStatusFilter} onValueChange={setReportStatusFilter}>
                    <option value="all">All Statuses</option>
                    <option value="Pending">Pending</option>
                    <option value="Resolved">Resolved</option>
                    <option value="Ignored">Ignored</option>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* Enhanced Report Bulk Actions */}
            {selectedReports.length > 0 && (
              <Card className="border-blue-200 bg-blue-50">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center mr-3">
                        <Check className="w-4 h-4 text-white" />
                      </div>
                      <span className="text-sm font-medium text-blue-900">
                        {selectedReports.length} report{selectedReports.length > 1 ? "s" : ""} selected
                      </span>
                    </div>
                    <div className="flex gap-3">
                      <Button variant="success" size="sm">
                        <Check className="w-4 h-4 mr-2" />
                        Resolve Selected
                      </Button>
                      <Button variant="outline" size="sm">
                        <X className="w-4 h-4 mr-2" />
                        Ignore Selected
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Enhanced Reports Table */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-xl">User Reports ({filteredReports.length})</CardTitle>
                    <CardDescription>Manage user-submitted reports and complaints</CardDescription>
                  </div>
                  <Badge variant="secondary" className="text-sm">
                    {filteredReports.filter(r => r.status === "Pending").length} pending review
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-12">
                        <Checkbox
                          checked={selectedReports.length === filteredReports.length && filteredReports.length > 0}
                          onCheckedChange={handleSelectAllReports}
                        />
                      </TableHead>
                      <TableHead>Report Details</TableHead>
                      <TableHead>Reporter</TableHead>
                      <TableHead>Entity Type</TableHead>
                      <TableHead>Priority</TableHead>
                      <TableHead>Count</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredReports.map((report) => (
                      <TableRow key={report.id}>
                        <TableCell>
                          <Checkbox
                            checked={selectedReports.includes(report.id)}
                            onCheckedChange={(checked) => handleSelectReport(report.id, checked)}
                          />
                        </TableCell>
                        <TableCell>
                          <div className="space-y-1">
                            <div className="font-mono text-xs text-gray-500">{report.id}</div>
                            <div className="font-medium text-gray-900 max-w-[200px] truncate">{report.reportedEntity}</div>
                            <div className="text-xs text-gray-500 max-w-[200px] truncate">{report.reason}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                              <User className="w-4 h-4 text-gray-600" />
                            </div>
                            <span className="font-medium text-gray-900">{report.reporter}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
                              {getEntityTypeIcon(report.entityType)}
                            </div>
                            <span className="text-sm font-medium">{report.entityType}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant={getPriorityBadgeVariant(report.priority)} className="font-medium">
                            {report.priority}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center">
                            <div className="w-6 h-6 bg-red-100 rounded-full flex items-center justify-center mr-2">
                              <span className="text-xs font-bold text-red-600">{report.reportCount}</span>
                            </div>
                            <span className="text-sm text-gray-600">reports</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant={getStatusBadgeVariant(report.status)} className="font-medium">
                            {report.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="text-sm text-gray-600">{report.dateSubmitted}</div>
                        </TableCell>
                        <TableCell className="text-right">
                          <DropdownMenu>
                            <DropdownMenuTrigger
                              onClick={() => setOpenDropdown(openDropdown === report.id ? null : report.id)}
                            >
                              <MoreHorizontal className="h-4 w-4" />
                            </DropdownMenuTrigger>
                            <DropdownMenuContent
                              isOpen={openDropdown === report.id}
                              onClose={() => setOpenDropdown(null)}
                            >
                              <DropdownMenuItem 
                                onClick={() => handleViewItem(report, "report")}
                                icon={<Eye className="h-4 w-4" />}
                              >
                                View Details
                              </DropdownMenuItem>
                              <DropdownMenuItem 
                                onClick={() => handleItemAction(report, "resolve", "report")}
                                variant="success"
                                icon={<Check className="h-4 w-4" />}
                              >
                                Resolve Report
                              </DropdownMenuItem>
                              <DropdownMenuItem 
                                onClick={() => handleItemAction(report, "ignore", "report")}
                                variant="destructive"
                                icon={<X className="h-4 w-4" />}
                              >
                                Ignore Report
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === "requests" && (
          <div className="space-y-6">
            {/* Enhanced Request Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
                <CardHeader className="flex flex-row items-center justify-between pb-3">
                  <CardTitle className="text-sm font-medium text-purple-900">Total Requests</CardTitle>
                  <div className="w-10 h-10 bg-purple-500 rounded-xl flex items-center justify-center">
                    <FileText className="h-5 w-5 text-white" />
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="text-3xl font-bold text-purple-900">{requestStats.total}</div>
                  <div className="flex items-center text-sm text-purple-700 mt-2">
                    <TrendingUp className="w-4 h-4 mr-1" />
                    +8% from last month
                  </div>
                </CardContent>
              </Card>
              
              <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
                <CardHeader className="flex flex-row items-center justify-between pb-3">
                  <CardTitle className="text-sm font-medium text-orange-900">Pending</CardTitle>
                  <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center">
                    <Clock className="h-5 w-5 text-white" />
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="text-3xl font-bold text-orange-900">{requestStats.pending}</div>
                  <div className="text-sm text-orange-700 mt-2">Awaiting review</div>
                </CardContent>
              </Card>
              
              <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
                <CardHeader className="flex flex-row items-center justify-between pb-3">
                  <CardTitle className="text-sm font-medium text-green-900">Approved</CardTitle>
                  <div className="w-10 h-10 bg-green-500 rounded-xl flex items-center justify-center">
                    <CheckCircle className="h-5 w-5 text-white" />
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="text-3xl font-bold text-green-900">{requestStats.approved}</div>
                  <div className="text-sm text-green-700 mt-2">Successfully approved</div>
                </CardContent>
              </Card>
              
              <Card className="bg-gradient-to-br from-red-50 to-red-100 border-red-200">
                <CardHeader className="flex flex-row items-center justify-between pb-3">
                  <CardTitle className="text-sm font-medium text-red-900">Rejected</CardTitle>
                  <div className="w-10 h-10 bg-red-500 rounded-xl flex items-center justify-center">
                    <XCircle className="h-5 w-5 text-white" />
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="text-3xl font-bold text-red-900">{requestStats.rejected}</div>
                  <div className="text-sm text-red-700 mt-2">Did not meet criteria</div>
                </CardContent>
              </Card>
            </div>

            {/* Enhanced Request Filters */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Filter className="w-5 h-5 mr-2" />
                  Filter Creator Requests
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                  <div className="lg:col-span-1">
                    <div className="relative">
                      <Search className="absolute left-3 top-3.5 h-4 w-4 text-gray-400" />
                      <Input
                        placeholder="Search requests..."
                        value={requestSearchTerm}
                        onChange={(e) => setRequestSearchTerm(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>
                  <Select value={requestTypeFilter} onValueChange={setRequestTypeFilter}>
                    <option value="all">All Types</option>
                    <option value="Problem">Problem</option>
                    <option value="Badge">Badge</option>
                    <option value="Package">Package</option>
                    <option value="Role Upgrade">Role Upgrade</option>
                  </Select>
                  <Select value={requestStatusFilter} onValueChange={setRequestStatusFilter}>
                    <option value="all">All Statuses</option>
                    <option value="Pending">Pending</option>
                    <option value="Approved">Approved</option>
                    <option value="Rejected">Rejected</option>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* Enhanced Request Bulk Actions */}
            {selectedRequests.length > 0 && (
              <Card className="border-emerald-200 bg-emerald-50">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center mr-3">
                        <FileText className="w-4 h-4 text-white" />
                      </div>
                      <span className="text-sm font-medium text-emerald-900">
                        {selectedRequests.length} request{selectedRequests.length > 1 ? "s" : ""} selected
                      </span>
                    </div>
                    <div className="flex gap-3">
                      <Button variant="success" size="sm">
                        <Check className="w-4 h-4 mr-2" />
                        Approve Selected
                      </Button>
                      <Button variant="destructive" size="sm">
                        <X className="w-4 h-4 mr-2" />
                        Reject Selected
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Enhanced Requests Table */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-xl">Creator Requests ({filteredRequests.length})</CardTitle>
                    <CardDescription>Manage creator submissions and requests</CardDescription>
                  </div>
                  <Badge variant="secondary" className="text-sm">
                    {filteredRequests.filter(r => r.status === "Pending").length} pending review
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-12">
                        <Checkbox
                          checked={selectedRequests.length === filteredRequests.length && filteredRequests.length > 0}
                          onCheckedChange={handleSelectAllRequests}
                        />
                      </TableHead>
                      <TableHead>Request Details</TableHead>
                      <TableHead>Creator</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Difficulty</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredRequests.map((request) => (
                      <TableRow key={request.id}>
                        <TableCell>
                          <Checkbox
                            checked={selectedRequests.includes(request.id)}
                            onCheckedChange={(checked) => handleSelectRequest(request.id, checked)}
                          />
                        </TableCell>
                        <TableCell>
                          <div className="space-y-1">
                            <div className="font-mono text-xs text-gray-500">{request.id}</div>
                            <div className="font-medium text-gray-900 max-w-[200px] truncate">{request.title}</div>
                            <div className="text-xs text-gray-500 max-w-[200px] truncate">{request.description}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <div className="w-8 h-8 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full flex items-center justify-center">
                              <User className="w-4 h-4 text-white" />
                            </div>
                            <span className="font-medium text-gray-900">{request.creator}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
                              {getEntityTypeIcon(request.type)}
                            </div>
                            <span className="text-sm font-medium">{request.type}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          {request.difficulty !== "N/A" && (
                            <Badge variant="outline" className="font-medium">
                              {request.difficulty}
                            </Badge>
                          )}
                        </TableCell>
                        <TableCell>
                          <Badge variant={getStatusBadgeVariant(request.status)} className="font-medium">
                            {request.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="text-sm text-gray-600">{request.date}</div>
                        </TableCell>
                        <TableCell className="text-right">
                          <DropdownMenu>
                            <DropdownMenuTrigger
                              onClick={() => setOpenDropdown(openDropdown === request.id ? null : request.id)}
                            >
                              <MoreHorizontal className="h-4 w-4" />
                            </DropdownMenuTrigger>
                            <DropdownMenuContent
                              isOpen={openDropdown === request.id}
                              onClose={() => setOpenDropdown(null)}
                            >
                              <DropdownMenuItem 
                                onClick={() => handleViewItem(request, "request")}
                                icon={<Eye className="h-4 w-4" />}
                              >
                                View Details
                              </DropdownMenuItem>
                              <DropdownMenuItem 
                                onClick={() => handleItemAction(request, "approve", "request")}
                                variant="success"
                                icon={<Check className="h-4 w-4" />}
                              >
                                Approve Request
                              </DropdownMenuItem>
                              <DropdownMenuItem 
                                onClick={() => handleItemAction(request, "reject", "request")}
                                variant="destructive"
                                icon={<X className="h-4 w-4" />}
                              >
                                Reject Request
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
        )}
      </div>

      {/* Enhanced Detail Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                {selectedItem && getEntityTypeIcon(dialogType === "report" ? (selectedItem as Report).entityType : (selectedItem as CreatorRequest).type)}
              </div>
              <div>
                <div className="text-xl font-bold">
                  {dialogType === "report" ? "Report Details" : "Request Details"}
                </div>
                <div className="text-sm font-normal text-gray-500">
                  {selectedItem?.id}
                </div>
              </div>
            </DialogTitle>
            <DialogDescription className="flex items-center justify-between">
              <div className="flex items-center space-x-4 text-sm">
                <span className="flex items-center">
                  <User className="w-4 h-4 mr-1" />
                  {dialogType === "report" ? (selectedItem as Report)?.reporter : (selectedItem as CreatorRequest)?.creator}
                </span>
                <span className="flex items-center">
                  <Calendar className="w-4 h-4 mr-1" />
                  {dialogType === "report" ? (selectedItem as Report)?.dateSubmitted : (selectedItem as CreatorRequest)?.date}
                </span>
              </div>
              {selectedItem && (
                <Badge variant={getStatusBadgeVariant(selectedItem.status)} className="font-medium">
                  {selectedItem.status}
                </Badge>
              )}
            </DialogDescription>
          </DialogHeader>

          {selectedItem && (
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 mb-2 flex items-center">
                  <FileText className="w-4 h-4 mr-2" />
                  {dialogType === "report" ? "Reported Entity" : "Title"}
                </h4>
                <p className="text-gray-700">
                  {dialogType === "report" ? (selectedItem as Report).reportedEntity : (selectedItem as CreatorRequest).title}
                </p>
              </div>

              <div className="bg-blue-50 rounded-lg p-4">
                <h4 className="font-semibold text-blue-900 mb-2 flex items-center">
                  <AlertTriangle className="w-4 h-4 mr-2" />
                  {dialogType === "report" ? "Reason" : "Description"}
                </h4>
                <p className="text-blue-800">
                  {dialogType === "report" ? (selectedItem as Report).reason : (selectedItem as CreatorRequest).description}
                </p>
              </div>

              {dialogType === "report" && (selectedItem as Report).description && (
                <div className="bg-amber-50 rounded-lg p-4">
                  <h4 className="font-semibold text-amber-900 mb-2">Additional Details</h4>
                  <p className="text-amber-800">{(selectedItem as Report).description}</p>
                </div>
              )}

              {dialogType === "report" && (
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-red-50 rounded-lg p-4">
                    <h4 className="font-semibold text-red-900 mb-1">Report Count</h4>
                    <p className="text-2xl font-bold text-red-700">{(selectedItem as Report).reportCount}</p>
                  </div>
                  <div className="bg-purple-50 rounded-lg p-4">
                    <h4 className="font-semibold text-purple-900 mb-1">Priority</h4>
                    <Badge variant={getPriorityBadgeVariant((selectedItem as Report).priority)} className="text-sm">
                      {(selectedItem as Report).priority}
                    </Badge>
                  </div>
                </div>
              )}

              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Response Message (Optional)</h4>
                <Textarea
                  placeholder="Add a response message for the user..."
                  value={responseMessage}
                  onChange={(e) => setResponseMessage(e.target.value)}
                  rows={4}
                  className="resize-none"
                />
              </div>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              Cancel
            </Button>
            {dialogType === "report" ? (
              <>
                <Button variant="outline" onClick={() => handleRespond("ignore")}>
                  <X className="w-4 h-4 mr-2" />
                  Ignore Report
                </Button>
                <Button variant="success" onClick={() => handleRespond("resolve")}>
                  <Check className="w-4 h-4 mr-2" />
                  Resolve Report
                </Button>
              </>
            ) : (
              <>
                <Button variant="destructive" onClick={() => handleRespond("reject")}>
                  <X className="w-4 h-4 mr-2" />
                  Reject Request
                </Button>
                <Button variant="success" onClick={() => handleRespond("approve")}>
                  <Check className="w-4 h-4 mr-2" />
                  Approve Request
                </Button>
              </>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}