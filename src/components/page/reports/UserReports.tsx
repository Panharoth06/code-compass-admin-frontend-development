// // UserReports.tsx
// "use client"

// import { useState } from "react"
// import {
//   Search,
//   MoreHorizontal,
//   Check,
//   X,
//   Eye,
//   Flag,
//   FileText,
//   Award,
//   Package,
//   User,
//   Clock,
//   CheckCircle,
//   XCircle,
//   Filter,
//   TrendingUp,
// } from "lucide-react"
// import {
//   Card,
//   CardHeader,
//   CardContent,
//   CardTitle,
//   CardDescription,
//   Badge,
//   Button,
//   Input,
//   Table,
//   TableHeader,
//   TableBody,
//   TableRow,
//   TableHead,
//   TableCell,
//   Checkbox,
//   Select,
//   DropdownMenu,
//   DropdownMenuTrigger,
//   DropdownMenuContent,
//   DropdownMenuItem,
// } from "./ui-components"

// export interface Report {
//   id: string;
//   reporter: string;
//   reportedEntity: string;
//   entityType: string;
//   reason: string;
//   reportCount: number;
//   status: string;
//   dateSubmitted: string;
//   description: string;
//   priority: string;
// }

// interface UserReportsProps {
//   reports: Report[];
//   onUpdateReport: (reportId: string, status: string) => void;
//   onViewReport: (report: Report) => void;
// }

// export default function UserReports({ reports, onUpdateReport, onViewReport }: UserReportsProps) {
//   const [selectedReports, setSelectedReports] = useState<string[]>([])
//   const [searchTerm, setSearchTerm] = useState("")
//   const [statusFilter, setStatusFilter] = useState("all")
//   const [typeFilter, setTypeFilter] = useState("all")
//   const [openDropdown, setOpenDropdown] = useState<string | null>(null)

//   // Filter reports
//   const filteredReports = reports.filter((report) => {
//     const matchesSearch =
//       report.reporter.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       report.reportedEntity.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       report.reason.toLowerCase().includes(searchTerm.toLowerCase())

//     const matchesStatus = statusFilter === "all" || report.status === statusFilter
//     const matchesType = typeFilter === "all" || report.entityType === typeFilter

//     return matchesSearch && matchesStatus && matchesType
//   })

//   const handleSelectAll = (checked: boolean) => {
//     if (checked) {
//       setSelectedReports(filteredReports.map((report) => report.id))
//     } else {
//       setSelectedReports([])
//     }
//   }

//   const handleSelectReport = (reportId: string, checked: boolean) => {
//     if (checked) {
//       setSelectedReports([...selectedReports, reportId])
//     } else {
//       setSelectedReports(selectedReports.filter((id) => id !== reportId))
//     }
//   }

//   const handleAction = (report: Report, action: string) => {
//     const status = action === "resolve" ? "Resolved" : action === "ignore" ? "Ignored" : report.status
//     onUpdateReport(report.id, status)
//     setOpenDropdown(null)
//   }

//   const getStatusBadgeVariant = (status: string): "default" | "destructive" | "secondary" | "outline" => {
//     switch (status) {
//       case "Resolved":
//         return "default"
//       case "Pending":
//         return "secondary"
//       case "Ignored":
//         return "outline"
//       default:
//         return "outline"
//     }
//   }

//   const getPriorityBadgeVariant = (priority: string): "default" | "destructive" | "warning" | "secondary" | "outline" => {
//     switch (priority) {
//       case "Critical":
//         return "destructive"
//       case "High":
//         return "warning"
//       case "Medium":
//         return "secondary"
//       case "Low":
//         return "outline"
//       default:
//         return "outline"
//     }
//   }

//   const getEntityTypeIcon = (entityType: string) => {
//     switch (entityType) {
//       case "Problem":
//         return <FileText className="h-4 w-4" />
//       case "Badge":
//         return <Award className="h-4 w-4" />
//       case "Package":
//         return <Package className="h-4 w-4" />
//       case "User":
//         return <User className="h-4 w-4" />
//       default:
//         return <Flag className="h-4 w-4" />
//     }
//   }

//   const reportStats = {
//     total: reports.length,
//     pending: reports.filter((r) => r.status === "Pending").length,
//     resolved: reports.filter((r) => r.status === "Resolved").length,
//     ignored: reports.filter((r) => r.status === "Ignored").length,
//   }

//   return (
//     <div className="space-y-6">
//       {/* Report Stats */}
//       <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
//         <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
//           <CardHeader className="flex flex-row items-center justify-between pb-3">
//             <CardTitle className="text-sm font-medium text-blue-900">Total Reports</CardTitle>
//             <div className="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center">
//               <Flag className="h-5 w-5 text-white" />
//             </div>
//           </CardHeader>
//           <CardContent className="pt-0">
//             <div className="text-3xl font-bold text-blue-900">{reportStats.total}</div>
//             <div className="flex items-center text-sm text-blue-700 mt-2">
//               <TrendingUp className="w-4 h-4 mr-1" />
//               +12% from last month
//             </div>
//           </CardContent>
//         </Card>
        
//         <Card className="bg-gradient-to-br from-amber-50 to-amber-100 border-amber-200">
//           <CardHeader className="flex flex-row items-center justify-between pb-3">
//             <CardTitle className="text-sm font-medium text-amber-900">Pending</CardTitle>
//             <div className="w-10 h-10 bg-amber-500 rounded-xl flex items-center justify-center">
//               <Clock className="h-5 w-5 text-white" />
//             </div>
//           </CardHeader>
//           <CardContent className="pt-0">
//             <div className="text-3xl font-bold text-amber-900">{reportStats.pending}</div>
//             <div className="text-sm text-amber-700 mt-2">Requires attention</div>
//           </CardContent>
//         </Card>
        
//         <Card className="bg-gradient-to-br from-emerald-50 to-emerald-100 border-emerald-200">
//           <CardHeader className="flex flex-row items-center justify-between pb-3">
//             <CardTitle className="text-sm font-medium text-emerald-900">Resolved</CardTitle>
//             <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center">
//               <CheckCircle className="h-5 w-5 text-white" />
//             </div>
//           </CardHeader>
//           <CardContent className="pt-0">
//             <div className="text-3xl font-bold text-emerald-900">{reportStats.resolved}</div>
//             <div className="text-sm text-emerald-700 mt-2">Successfully handled</div>
//           </CardContent>
//         </Card>
        
//         <Card className="bg-gradient-to-br from-gray-50 to-gray-100 border-gray-200">
//           <CardHeader className="flex flex-row items-center justify-between pb-3">
//             <CardTitle className="text-sm font-medium text-gray-900">Ignored</CardTitle>
//             <div className="w-10 h-10 bg-gray-500 rounded-xl flex items-center justify-center">
//               <XCircle className="h-5 w-5 text-white" />
//             </div>
//           </CardHeader>
//           <CardContent className="pt-0">
//             <div className="text-3xl font-bold text-gray-900">{reportStats.ignored}</div>
//             <div className="text-sm text-gray-700 mt-2">No action needed</div>
//           </CardContent>
//         </Card>
//       </div>

//       {/* Filters */}
//       <Card>
//         <CardHeader>
//           <CardTitle className="flex items-center">
//             <Filter className="w-5 h-5 mr-2" />
//             Filter Reports
//           </CardTitle>
//         </CardHeader>
//         <CardContent>
//           <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
//             <div className="lg:col-span-1">
//               <div className="relative">
//                 <Search className="absolute left-3 top-3.5 h-4 w-4 text-gray-400" />
//                 <Input
//                   placeholder="Search reports..."
//                   value={searchTerm}
//                   onChange={(e) => setSearchTerm(e.target.value)}
//                   className="pl-10"
//                 />
//               </div>
//             </div>
//             <Select value={typeFilter} onValueChange={setTypeFilter}>
//               <option value="all">All Types</option>
//               <option value="Problem">Problem</option>
//               <option value="User">User</option>
//               <option value="Badge">Badge</option>
//               <option value="Package">Package</option>
//             </Select>
//             <Select value={statusFilter} onValueChange={setStatusFilter}>
//               <option value="all">All Statuses</option>
//               <option value="Pending">Pending</option>
//               <option value="Resolved">Resolved</option>
//               <option value="Ignored">Ignored</option>
//             </Select>
//           </div>
//         </CardContent>
//       </Card>

//       {/* Bulk Actions */}
//       {selectedReports.length > 0 && (
//         <Card className="border-blue-200 bg-blue-50">
//           <CardContent className="pt-6">
//             <div className="flex items-center justify-between">
//               <div className="flex items-center">
//                 <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center mr-3">
//                   <Check className="w-4 h-4 text-white" />
//                 </div>
//                 <span className="text-sm font-medium text-blue-900">
//                   {selectedReports.length} report{selectedReports.length > 1 ? "s" : ""} selected
//                 </span>
//               </div>
//               <div className="flex gap-3">
//                 <Button variant="success" size="sm">
//                   <Check className="w-4 h-4 mr-2" />
//                   Resolve Selected
//                 </Button>
//                 <Button variant="outline" size="sm">
//                   <X className="w-4 h-4 mr-2" />
//                   Ignore Selected
//                 </Button>
//               </div>
//             </div>
//           </CardContent>
//         </Card>
//       )}

//       {/* Reports Table */}
//       <Card>
//         <CardHeader>
//           <div className="flex items-center justify-between">
//             <div>
//               <CardTitle className="text-xl">User Reports ({filteredReports.length})</CardTitle>
//               <CardDescription>Manage user-submitted reports and complaints</CardDescription>
//             </div>
//             <Badge variant="secondary" className="text-sm">
//               {filteredReports.filter(r => r.status === "Pending").length} pending review
//             </Badge>
//           </div>
//         </CardHeader>
//         <CardContent className="p-0">
//           <Table>
//             <TableHeader>
//               <TableRow>
//                 <TableHead className="w-12">
//                   <Checkbox
//                     checked={selectedReports.length === filteredReports.length && filteredReports.length > 0}
//                     onCheckedChange={handleSelectAll}
//                   />
//                 </TableHead>
//                 <TableHead>Report Details</TableHead>
//                 <TableHead>Reporter</TableHead>
//                 <TableHead>Entity Type</TableHead>
//                 <TableHead>Priority</TableHead>
//                 <TableHead>Count</TableHead>
//                 <TableHead>Status</TableHead>
//                 <TableHead>Date</TableHead>
//                 <TableHead className="text-right">Actions</TableHead>
//               </TableRow>
//             </TableHeader>
//             <TableBody>
//               {filteredReports.map((report) => (
//                 <TableRow key={report.id}>
//                   <TableCell>
//                     <Checkbox
//                       checked={selectedReports.includes(report.id)}
//                       onCheckedChange={(checked) => handleSelectReport(report.id, checked)}
//                     />
//                   </TableCell>
//                   <TableCell>
//                     <div className="space-y-1">
//                       <div className="font-mono text-xs text-gray-500">{report.id}</div>
//                       <div className="font-medium text-gray-900 max-w-[200px] truncate">{report.reportedEntity}</div>
//                       <div className="text-xs text-gray-500 max-w-[200px] truncate">{report.reason}</div>
//                     </div>
//                   </TableCell>
//                   <TableCell>
//                     <div className="flex items-center space-x-2">
//                       <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
//                         <User className="w-4 h-4 text-gray-600" />
//                       </div>
//                       <span className="font-medium text-gray-900">{report.reporter}</span>
//                     </div>
//                   </TableCell>
//                   <TableCell>
//                     <div className="flex items-center gap-2">
//                       <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
//                         {getEntityTypeIcon(report.entityType)}
//                       </div>
//                       <span className="text-sm font-medium">{report.entityType}</span>
//                     </div>
//                   </TableCell>
//                   <TableCell>
//                     <Badge variant={getPriorityBadgeVariant(report.priority)} className="font-medium">
//                       {report.priority}
//                     </Badge>
//                   </TableCell>
//                   <TableCell>
//                     <div className="flex items-center">
//                       <div className="w-6 h-6 bg-red-100 rounded-full flex items-center justify-center mr-2">
//                         <span className="text-xs font-bold text-red-600">{report.reportCount}</span>
//                       </div>
//                       <span className="text-sm text-gray-600">reports</span>
//                     </div>
//                   </TableCell>
//                   <TableCell>
//                     <Badge variant={getStatusBadgeVariant(report.status)} className="font-medium">
//                       {report.status}
//                     </Badge>
//                   </TableCell>
//                   <TableCell>
//                     <div className="text-sm text-gray-600">{report.dateSubmitted}</div>
//                   </TableCell>
//                   <TableCell className="text-right">
//                     <DropdownMenu>
//                       <DropdownMenuTrigger
//                         onClick={() => setOpenDropdown(openDropdown === report.id ? null : report.id)}
//                       >
//                         <MoreHorizontal className="h-4 w-4" />
//                       </DropdownMenuTrigger>
//                       <DropdownMenuContent
//                         isOpen={openDropdown === report.id}
//                         onClose={() => setOpenDropdown(null)}
//                       >
//                         <DropdownMenuItem 
//                           onClick={() => onViewReport(report)}
//                           icon={<Eye className="h-4 w-4" />}
//                         >
//                           View Details
//                         </DropdownMenuItem>
//                         <DropdownMenuItem 
//                           onClick={() => handleAction(report, "resolve")}
//                           variant="success"
//                           icon={<Check className="h-4 w-4" />}
//                         >
//                           Resolve Report
//                         </DropdownMenuItem>
//                         <DropdownMenuItem 
//                           onClick={() => handleAction(report, "ignore")}
//                           variant="destructive"
//                           icon={<X className="h-4 w-4" />}
//                         >
//                           Ignore Report
//                         </DropdownMenuItem>
//                       </DropdownMenuContent>
//                     </DropdownMenu>
//                   </TableCell>
//                 </TableRow>
//               ))}
//             </TableBody>
//           </Table>
//         </CardContent>
//       </Card>
//     </div>
//   )
// }
"use client"

import { useState, useEffect, useCallback } from "react"
import {
  Search,
  Flag,
  User,
  Clock,
  Filter,
  TrendingUp,
  Loader,
  AlertCircle,
  Ban,
  Lock,
  ShieldAlert,
} from "lucide-react"
import {
  Card,
  CardHeader,
  CardContent,
  CardTitle,
  CardDescription,
  Badge,
  Button,
  Input,
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
  Checkbox,
} from "./ui-components"
import {
  useGetCommentReportsQuery,
  useChangeCommentStatusMutation,
  useBanCommentUserMutation,
  useAllowCommentUserMutation,
  useGetCommentDetailQuery,
  type CommentReport,
} from "@/lib/services/admin/reports/commentReportApi"

export interface Report extends CommentReport {
  id: string
  reportedEntity: string
  entityType: string
  reportCount: number
  priority: string
  description: string
  reporter: string
  commentOwnerUsername?: string
}

interface UserReportsProps {
  onViewReport?: (report: Report) => void
}

const statusMap = {
  PENDING: "Pending",
  PUBLIC: "Banned",
  HIDE: "Pending",
}

function CommentOwnerLoader({
  commentId,
  onOwnerLoaded,
}: {
  commentId: number
  onOwnerLoaded: (id: number, username: string, isBanned?: boolean) => void
}) {
  const { data, isLoading, error } = useGetCommentDetailQuery(commentId)

  useEffect(() => {
    if (data?.username) {
      console.log(`[v0] Loaded comment owner for comment ${commentId}:`, data.username, `Banned:`, data.isBanned)
      onOwnerLoaded(commentId, data.username, data.isBanned)
    }
  }, [data, commentId, onOwnerLoaded])

  useEffect(() => {
    if (error) {
      console.error(`[v0] Error loading comment ${commentId}:`, error)
    }
  }, [error, commentId])

  return null
}

export default function UserReports({ onViewReport }: UserReportsProps) {
  const [selectedReports, setSelectedReports] = useState<string[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [bannedUsers, setBannedUsers] = useState<Set<string>>(new Set())
  const [toastMessage, setToastMessage] = useState<{ text: string; type: "success" | "error" } | null>(null)
  const [commentOwners, setCommentOwners] = useState<Map<number, string>>(new Map())

  // API hooks
  const { data: commentReports = [], isLoading, error, isError, refetch } = useGetCommentReportsQuery()
  const [changeCommentStatus] = useChangeCommentStatusMutation()
  const [banCommentUser] = useBanCommentUserMutation()
  const [allowCommentUser] = useAllowCommentUserMutation()

  const handleOwnerLoaded = useCallback((commentId: number, username: string, isBanned?: boolean) => {
    console.log(`[v0] Setting comment owner for ${commentId}: ${username}, banned: ${isBanned}`)
    setCommentOwners((prev) => {
      // Don't update if the value is already set
      if (prev.get(commentId) === username) {
        return prev
      }
      const newMap = new Map(prev)
      newMap.set(commentId, username)
      return newMap
    })
    
    // Update banned users set based on API response
    if (isBanned) {
      setBannedUsers(prev => new Set([...prev, username]))
    }
  }, [])

  useEffect(() => {
    if (commentReports.length > 0) {
      console.log("[v0] Comment reports received:", commentReports)
      console.log("[v0] Sample report structure:", commentReports[0])
    }
  }, [commentReports])

  useEffect(() => {
    if (commentOwners.size > 0) {
      console.log("[v0] Comment owners map:", Array.from(commentOwners.entries()))
    }
  }, [commentOwners])

  // Transform API data to Report format
  const reports: Report[] = commentReports.map((report, index) => {
    const commentOwner = commentOwners.get(report.commentId)

    return {
      ...report,
      id: `${report.commentId}-${index}`,
      reportedEntity: `Comment #${report.commentId}`,
      entityType: "Comment",
      reportCount: 1,
      priority: report.status === "PENDING" ? "High" : "Low",
      description: report.reason,
      reporter: report.username, // This is the person who reported
      commentOwnerUsername: commentOwner, // This is the person who wrote the comment
    }
  })

  // Filter reports
  const filteredReports = reports.filter((report) => {
    const mappedStatus = statusMap[report.status as keyof typeof statusMap]
    const matchesSearch =
      report.reporter.toLowerCase().includes(searchTerm.toLowerCase()) ||
      report.reportedEntity.toLowerCase().includes(searchTerm.toLowerCase()) ||
      report.reason.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (report.commentOwnerUsername?.toLowerCase().includes(searchTerm.toLowerCase()) ?? false)

    const matchesStatus = statusFilter === "all" || mappedStatus === statusFilter

    return matchesSearch && matchesStatus
  })

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedReports(filteredReports.map((report) => report.id))
    } else {
      setSelectedReports([])
    }
  }

  const handleSelectReport = (reportId: string, checked: boolean) => {
    if (checked) {
      setSelectedReports([...selectedReports, reportId])
    } else {
      setSelectedReports(selectedReports.filter((id) => id !== reportId))
    }
  }

  const showToast = (text: string, type: "success" | "error") => {
    setToastMessage({ text, type })
    setTimeout(() => setToastMessage(null), 3000)
  }

  const handleAction = async (report: Report, action: string) => {
    try {
      const commentOwner = report.commentOwnerUsername

      if (!commentOwner && (action === "ban" || action === "allow")) {
        showToast("Comment owner information is still loading. Please wait...", "error")
        return
      }

      if (action === "ban" && commentOwner) {
        console.log(`[v0] Banning comment owner: ${commentOwner}`)
        
        // Check if already banned
        if (bannedUsers.has(commentOwner)) {
          showToast(`User "${commentOwner}" is already banned`, "error")
          return
        }
        
        await banCommentUser({ username: commentOwner }).unwrap()
        setBannedUsers(new Set([...bannedUsers, commentOwner]))
        showToast(`User "${commentOwner}" has been banned from commenting`, "success")
        
        // Refetch to get updated data
        refetch()
      } else if (action === "allow" && commentOwner) {
        console.log(`[v0] Allowing comment owner: ${commentOwner}`)
        await allowCommentUser({ username: commentOwner }).unwrap()
        setBannedUsers(new Set([...bannedUsers].filter((u) => u !== commentOwner)))
        showToast(`User "${commentOwner}" can now comment again`, "success")
        
        // Refetch to get updated data
        refetch()
      } else {
        const newStatus = action === "resolve" ? "PUBLIC" : action === "ignore" ? "HIDE" : report.status
        await changeCommentStatus({
          id: report.commentId,
          status: newStatus as "PENDING" | "PUBLIC" | "HIDE",
        }).unwrap()
        showToast(`Report has been ${action === "resolve" ? "resolved" : "ignored"}`, "success")
      }
    } catch (err) {
      console.error("[v0] Failed to perform action:", err)
      // More detailed error logging
      if (err && typeof err === 'object') {
        console.error("[v0] Error details:", JSON.stringify(err, null, 2))
        
        // Handle specific error cases
        if ('data' in err && err.data && typeof err.data === 'object' && 'details' in err.data) {
          const details = (err.data as any).details
          if (details === "This user has already banned or suspended") {
            // Update UI to reflect banned status
            if (report.commentOwnerUsername) {
              setBannedUsers(prev => new Set([...prev, report.commentOwnerUsername!]))
            }
            showToast(`User is already banned`, "error")
            return
          }
        }
      }
      
      const errorMessage = err && typeof err === 'object' && 'data' in err && err.data && typeof err.data === 'object' && 'details' in err.data
        ? `Failed: ${(err.data as any).details}`
        : "Failed to perform action. Please try again."
      showToast(errorMessage, "error")
    }
  }

  const handleBulkResolve = async () => {
    try {
      const selectedReportIds = filteredReports.filter((r) => selectedReports.includes(r.id)).map((r) => r.commentId)

      await Promise.all(
        selectedReportIds.map((id) =>
          changeCommentStatus({
            id,
            status: "PUBLIC",
          }).unwrap(),
        ),
      )
      setSelectedReports([])
      showToast("Reports have been resolved", "success")
    } catch (err) {
      console.error("[v0] Failed to bulk resolve reports:", err)
      showToast("Failed to bulk resolve reports", "error")
    }
  }

  const handleBulkIgnore = async () => {
    try {
      const selectedReportIds = filteredReports.filter((r) => selectedReports.includes(r.id)).map((r) => r.commentId)

      await Promise.all(
        selectedReportIds.map((id) =>
          changeCommentStatus({
            id,
            status: "HIDE",
          }).unwrap(),
        ),
      )
      setSelectedReports([])
      showToast("Reports have been ignored", "success")
    } catch (err) {
      console.error("[v0] Failed to bulk ignore reports:", err)
      showToast("Failed to bulk ignore reports", "error")
    }
  }

  const getStatusBadgeVariant = (status: string): "default" | "destructive" | "secondary" | "outline" => {
    switch (status) {
      case "Banned":
        return "destructive"
      case "Pending":
        return "secondary"
      default:
        return "outline"
    }
  }

  const getPriorityBadgeVariant = (priority: string): "default" | "destructive" | "secondary" | "outline" => {
    switch (priority) {
      case "Critical":
        return "destructive"
      case "High":
        return "destructive"
      case "Medium":
        return "secondary"
      case "Low":
        return "outline"
      default:
        return "outline"
    }
  }

  const reportStats = {
    total: reports.length,
    pending: reports.filter((r) => r.status === "PENDING" || r.status === "HIDE").length,
    banned: reports.filter((r) => r.status === "PUBLIC").length,
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <Loader className="h-8 w-8 animate-spin mx-auto mb-2 text-blue-500" />
          <p className="text-gray-600">Loading reports...</p>
        </div>
      </div>
    )
  }

  if (isError) {
    return (
      <Card className="border-red-200 bg-red-50">
        <CardContent className="pt-6">
          <div className="flex items-center gap-3">
            <AlertCircle className="h-5 w-5 text-red-600" />
            <div>
              <p className="font-medium text-red-900">Failed to load reports</p>
              <p className="text-sm text-red-700">Unable to fetch comment reports. Please try again.</p>
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      {Array.from(new Set(commentReports.map((r) => r.commentId))).map((commentId) => (
        <CommentOwnerLoader key={commentId} commentId={commentId} onOwnerLoaded={handleOwnerLoaded} />
      ))}

      {/* Toast Notification */}
      {toastMessage && (
        <div
          className={`fixed top-4 right-4 px-4 py-3 rounded-lg text-white text-sm font-medium z-50 shadow-lg ${
            toastMessage.type === "success" ? "bg-green-500" : "bg-red-500"
          }`}
        >
          {toastMessage.text}
        </div>
      )}

      {/* Report Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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
              {reportStats.pending} pending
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

        <Card className="bg-gradient-to-br from-red-50 to-red-100 border-red-200">
          <CardHeader className="flex flex-row items-center justify-between pb-3">
            <CardTitle className="text-sm font-medium text-red-900">Banned</CardTitle>
            <div className="w-10 h-10 bg-red-500 rounded-xl flex items-center justify-center">
              <ShieldAlert className="h-5 w-5 text-white" />
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-3xl font-bold text-red-900">{reportStats.banned}</div>
            <div className="text-sm text-red-700 mt-2">Users banned</div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Filter className="w-5 h-5 mr-2" />
            Filter Reports
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-3.5 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search by reporter, comment owner, or reason..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
           
          </div>
        </CardContent>
      </Card>

      {/* Reports Table */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-xl">Comment Reports ({filteredReports.length})</CardTitle>
              <CardDescription>Manage user-submitted reports and take action on violating comments</CardDescription>
            </div>
            <Badge variant="secondary" className="text-sm">
              {filteredReports.filter((r) => r.status === "PENDING" || r.status === "HIDE").length} pending review
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          {filteredReports.length === 0 ? (
            <div className="p-8 text-center">
              <Flag className="h-12 w-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-600">No reports found</p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Select</TableHead>
                  <TableHead>Report Details</TableHead>
                  <TableHead>Reported By / Comment Owner</TableHead>
                  {/* <TableHead>Priority</TableHead> */}
                  {/* <TableHead>Status</TableHead> */}
                  {/* <TableHead>Date</TableHead> */}
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredReports.map((report) => (
                  <TableRow
                    key={report.id}
                    className={bannedUsers.has(report.commentOwnerUsername || "") ? "bg-red-50" : ""}
                  >
                    <TableCell>
                      <Checkbox
                        checked={selectedReports.includes(report.id)}
                        onCheckedChange={(checked) => handleSelectReport(report.id, checked as boolean)}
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
                      <div className="space-y-3 text-sm">
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                            <Flag className="w-3 h-3 text-blue-600" />
                          </div>
                          <div>
                            <div className="text-xs text-gray-500">Reporter</div>
                            <span className="font-medium text-blue-900">{report.reporter}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <div
                            className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${
                              bannedUsers.has(report.commentOwnerUsername || "") ? "bg-red-200" : "bg-orange-100"
                            }`}
                          >
                            {bannedUsers.has(report.commentOwnerUsername || "") ? (
                              <ShieldAlert className="w-3 h-3 text-red-700" />
                            ) : (
                              <User className="w-3 h-3 text-orange-600" />
                            )}
                          </div>
                          <div>
                            <div className="text-xs text-gray-500">Comment Owner</div>
                            <div className="flex items-center gap-2">
                              {report.commentOwnerUsername ? (
                                <>
                                  <span
                                    className={`font-medium ${
                                      bannedUsers.has(report.commentOwnerUsername) ? "text-red-900" : "text-orange-900"
                                    }`}
                                  >
                                    {report.commentOwnerUsername}
                                  </span>
                                  {bannedUsers.has(report.commentOwnerUsername) && (
                                    <Badge variant="destructive" className="text-xs py-0 px-1.5 h-5">
                                      <Ban className="w-3 h-3 mr-1" /> Banned
                                    </Badge>
                                  )}
                                </>
                              ) : (
                                <span className="text-xs text-gray-400 italic flex items-center gap-1">
                                  <Loader className="w-3 h-3 animate-spin" />
                                  Loading...
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </TableCell>
                    {/* <TableCell>
                      <Badge variant={getPriorityBadgeVariant(report.priority)} className="font-medium">
                        {report.priority}
                      </Badge>
                    </TableCell> */}
                    {/* <TableCell>
                      <Badge
                        variant={getStatusBadgeVariant(statusMap[report.status as keyof typeof statusMap])}
                        className="font-medium"
                      >
                        {statusMap[report.status as keyof typeof statusMap]}
                      </Badge>
                    </TableCell> */}
                    {/* <TableCell>
                      <div className="text-sm text-gray-600">{report.createAt}</div>
                    </TableCell> */}
                    <TableCell className="text-right">
                      {report.commentOwnerUsername ? (
                        bannedUsers.has(report.commentOwnerUsername) ? (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleAction(report, "allow")}
                            className="text-green-600 border-green-300 hover:bg-green-50 hover:text-green-700"
                          >
                            <Lock className="h-4 w-4 mr-2" />
                            Allow
                          </Button>
                        ) : (
                          <Button variant="destructive" size="sm" onClick={() => handleAction(report, "ban")}>
                            <Ban className="h-4 w-4 mr-2" />
                            Ban
                          </Button>
                        )
                      ) : (
                        <Button variant="ghost" size="sm" disabled>
                          <Loader className="h-4 w-4 animate-spin" />
                        </Button>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  )
}