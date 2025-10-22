// // CreatorRequests.tsx
// "use client"

// import { useState } from "react"
// import {
//   Search,
//   MoreHorizontal,
//   Check,
//   X,
//   Eye,
//   FileText,
//   Award,
//   Package,
//   User,
//   UserPlus,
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
// import { useUpdateCreatorRequestMutation } from "@/lib/services/admin/reports/creator-request"
// import { useAssignRoleMutation } from "@/lib/services/admin/reports/assign-role"

// export interface CreatorRequest {
//   id: string;
//   creator: string;
//   type: string;
//   title: string;
//   status: string;
//   date: string;
//   description: string;
//   difficulty: string;
// }

// interface CreatorRequestsProps {
//   requests: CreatorRequest[];
//   onViewRequest: (request: CreatorRequest) => void;
//   onRequestUpdate?: () => void; // Callback to refresh data after update
// }

// export default function CreatorRequests({ requests, onViewRequest, onRequestUpdate }: CreatorRequestsProps) {
//   const [selectedRequests, setSelectedRequests] = useState<string[]>([])
//   const [searchTerm, setSearchTerm] = useState("")
//   const [statusFilter, setStatusFilter] = useState("all")
//   const [typeFilter, setTypeFilter] = useState("all")
//   const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  
//   // API mutations
//   const [updateCreatorRequest] = useUpdateCreatorRequestMutation()
//   const [assignRole] = useAssignRoleMutation()

//   // Filter requests
//   const filteredRequests = requests.filter((request) => {
//     const matchesSearch =
//       request.creator.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       request.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       request.type.toLowerCase().includes(searchTerm.toLowerCase())

//     const matchesStatus = statusFilter === "all" || request.status === statusFilter
//     const matchesType = typeFilter === "all" || request.type === typeFilter

//     return matchesSearch && matchesStatus && matchesType
//   })

//   const handleSelectAll = (checked: boolean) => {
//     if (checked) {
//       setSelectedRequests(filteredRequests.map((request) => request.id))
//     } else {
//       setSelectedRequests([])
//     }
//   }

//   const handleSelectRequest = (requestId: string, checked: boolean) => {
//     if (checked) {
//       setSelectedRequests([...selectedRequests, requestId])
//     } else {
//       setSelectedRequests(selectedRequests.filter((id) => id !== requestId))
//     }
//   }

//   const handleUpdateRequest = async (requestId: string, status: string, request: CreatorRequest) => {
//     try {
//       if (status === "Approved") {
//         // Update creator request and assign role
//         await updateCreatorRequest({ 
//           username: request.creator
//         }).unwrap()
        
//         // Assign creator role to the user
//         await assignRole({
//           userId: requestId,
//           roleName: "CREATOR"
//         }).unwrap()
//       } else if (status === "Rejected") {
//         // Only update the creator request status for rejection
//         await updateCreatorRequest({
//           username: request.creator
//         }).unwrap()
//       }

//       // Refresh parent component data if callback provided
//       if (onRequestUpdate) {
//         onRequestUpdate()
//       }
//     } catch (error) {
//       console.error("Failed to update request:", error)
//       // You might want to add toast notifications here
//     }
//   }

//   const handleAction = async (request: CreatorRequest, action: string) => {
//     const status = action === "approve" ? "Approved" : action === "reject" ? "Rejected" : request.status
//     await handleUpdateRequest(request.id, status, request)
//     setOpenDropdown(null)
//   }

//   const handleBulkAction = async (action: string) => {
//     try {
//       const selectedRequestObjects = requests.filter(request => 
//         selectedRequests.includes(request.id)
//       )

//       for (const request of selectedRequestObjects) {
//         const status = action === "approve" ? "Approved" : "Rejected"
//         await handleUpdateRequest(request.id, status, request)
//       }

//       // Clear selection after bulk action
//       setSelectedRequests([])
      
//       // Refresh parent component data if callback provided
//       if (onRequestUpdate) {
//         onRequestUpdate()
//       }
//     } catch (error) {
//       console.error("Failed to perform bulk action:", error)
//     }
//   }

//   const getStatusBadgeVariant = (status: string): "default" | "destructive" | "secondary" | "outline" => {
//     switch (status) {
//       case "Approved":
//         return "default"
//       case "Rejected":
//         return "destructive"
//       case "Pending":
//         return "secondary"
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
//       case "Role Upgrade":
//         return <UserPlus className="h-4 w-4" />
//       default:
//         return <FileText className="h-4 w-4" />
//     }
//   }

//   const requestStats = {
//     total: requests.length,
//     pending: requests.filter((r) => r.status === "Pending").length,
//     approved: requests.filter((r) => r.status === "Approved").length,
//     rejected: requests.filter((r) => r.status === "Rejected").length,
//   }

//   return (
//     <div className="space-y-6">
//       {/* Request Stats */}
//       <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
//         <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
//           <CardHeader className="flex flex-row items-center justify-between pb-3">
//             <CardTitle className="text-sm font-medium text-purple-900">Total Requests</CardTitle>
//             <div className="w-10 h-10 bg-purple-500 rounded-xl flex items-center justify-center">
//               <FileText className="h-5 w-5 text-white" />
//             </div>
//           </CardHeader>
//           <CardContent className="pt-0">
//             <div className="text-3xl font-bold text-purple-900">{requestStats.total}</div>
//             <div className="flex items-center text-sm text-purple-700 mt-2">
//               <TrendingUp className="w-4 h-4 mr-1" />
//               +8% from last month
//             </div>
//           </CardContent>
//         </Card>
        
//         <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
//           <CardHeader className="flex flex-row items-center justify-between pb-3">
//             <CardTitle className="text-sm font-medium text-orange-900">Pending</CardTitle>
//             <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center">
//               <Clock className="h-5 w-5 text-white" />
//             </div>
//           </CardHeader>
//           <CardContent className="pt-0">
//             <div className="text-3xl font-bold text-orange-900">{requestStats.pending}</div>
//             <div className="text-sm text-orange-700 mt-2">Awaiting review</div>
//           </CardContent>
//         </Card>
        
//         <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
//           <CardHeader className="flex flex-row items-center justify-between pb-3">
//             <CardTitle className="text-sm font-medium text-green-900">Approved</CardTitle>
//             <div className="w-10 h-10 bg-green-500 rounded-xl flex items-center justify-center">
//               <CheckCircle className="h-5 w-5 text-white" />
//             </div>
//           </CardHeader>
//           <CardContent className="pt-0">
//             <div className="text-3xl font-bold text-green-900">{requestStats.approved}</div>
//             <div className="text-sm text-green-700 mt-2">Successfully approved</div>
//           </CardContent>
//         </Card>
        
//         <Card className="bg-gradient-to-br from-red-50 to-red-100 border-red-200">
//           <CardHeader className="flex flex-row items-center justify-between pb-3">
//             <CardTitle className="text-sm font-medium text-red-900">Rejected</CardTitle>
//             <div className="w-10 h-10 bg-red-500 rounded-xl flex items-center justify-center">
//               <XCircle className="h-5 w-5 text-white" />
//             </div>
//           </CardHeader>
//           <CardContent className="pt-0">
//             <div className="text-3xl font-bold text-red-900">{requestStats.rejected}</div>
//             <div className="text-sm text-red-700 mt-2">Did not meet criteria</div>
//           </CardContent>
//         </Card>
//       </div>

//       {/* Filters */}
//       <Card>
//         <CardHeader>
//           <CardTitle className="flex items-center">
//             <Filter className="w-5 h-5 mr-2" />
//             Filter Creator Requests
//           </CardTitle>
//         </CardHeader>
//         <CardContent>
//           <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
//             <div className="lg:col-span-1">
//               <div className="relative">
//                 <Search className="absolute left-3 top-3.5 h-4 w-4 text-gray-400" />
//                 <Input
//                   placeholder="Search requests..."
//                   value={searchTerm}
//                   onChange={(e) => setSearchTerm(e.target.value)}
//                   className="pl-10"
//                 />
//               </div>
//             </div>
//             <Select value={typeFilter} onValueChange={setTypeFilter}>
//               <option value="all">All Types</option>
//               <option value="Problem">Problem</option>
//               <option value="Badge">Badge</option>
//               <option value="Package">Package</option>
//               <option value="Role Upgrade">Role Upgrade</option>
//             </Select>
//             <Select value={statusFilter} onValueChange={setStatusFilter}>
//               <option value="all">All Statuses</option>
//               <option value="Pending">Pending</option>
//               <option value="Approved">Approved</option>
//               <option value="Rejected">Rejected</option>
//             </Select>
//           </div>
//         </CardContent>
//       </Card>

//       {/* Bulk Actions */}
//       {selectedRequests.length > 0 && (
//         <Card className="border-emerald-200 bg-emerald-50">
//           <CardContent className="pt-6">
//             <div className="flex items-center justify-between">
//               <div className="flex items-center">
//                 <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center mr-3">
//                   <FileText className="w-4 h-4 text-white" />
//                 </div>
//                 <span className="text-sm font-medium text-emerald-900">
//                   {selectedRequests.length} request{selectedRequests.length > 1 ? "s" : ""} selected
//                 </span>
//               </div>
//               <div className="flex gap-3">
//                 <Button 
//                   variant="success" 
//                   size="sm"
//                   onClick={() => handleBulkAction("approve")}
//                 >
//                   <Check className="w-4 h-4 mr-2" />
//                   Approve Selected
//                 </Button>
//                 <Button 
//                   variant="destructive" 
//                   size="sm"
//                   onClick={() => handleBulkAction("reject")}
//                 >
//                   <X className="w-4 h-4 mr-2" />
//                   Reject Selected
//                 </Button>
//               </div>
//             </div>
//           </CardContent>
//         </Card>
//       )}

//       {/* Requests Table */}
//       <Card>
//         <CardHeader>
//           <div className="flex items-center justify-between">
//             <div>
//               <CardTitle className="text-xl">Creator Requests ({filteredRequests.length})</CardTitle>
//               <CardDescription>Manage creator submissions and requests</CardDescription>
//             </div>
//             <Badge variant="secondary" className="text-sm">
//               {filteredRequests.filter(r => r.status === "Pending").length} pending review
//             </Badge>
//           </div>
//         </CardHeader>
//         <CardContent className="p-0">
//           <Table>
//             <TableHeader>
//               <TableRow>
//                 <TableHead className="w-12">
//                   <Checkbox
//                     checked={selectedRequests.length === filteredRequests.length && filteredRequests.length > 0}
//                     onCheckedChange={handleSelectAll}
//                   />
//                 </TableHead>
//                 <TableHead>Request Details</TableHead>
//                 <TableHead>Creator</TableHead>
//                 <TableHead>Type</TableHead>
//                 <TableHead>Difficulty</TableHead>
//                 <TableHead>Status</TableHead>
//                 <TableHead>Date</TableHead>
//                 <TableHead className="text-right">Actions</TableHead>
//               </TableRow>
//             </TableHeader>
//             <TableBody>
//               {filteredRequests.map((request) => (
//                 <TableRow key={request.id}>
//                   <TableCell>
//                     <Checkbox
//                       checked={selectedRequests.includes(request.id)}
//                       onCheckedChange={(checked) => handleSelectRequest(request.id, checked)}
//                     />
//                   </TableCell>
//                   <TableCell>
//                     <div className="space-y-1">
//                       <div className="font-mono text-xs text-gray-500">{request.id}</div>
//                       <div className="font-medium text-gray-900 max-w-[200px] truncate">{request.title}</div>
//                       <div className="text-xs text-gray-500 max-w-[200px] truncate">{request.description}</div>
//                     </div>
//                   </TableCell>
//                   <TableCell>
//                     <div className="flex items-center space-x-2">
//                       <div className="w-8 h-8 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full flex items-center justify-center">
//                         <User className="w-4 h-4 text-white" />
//                       </div>
//                       <span className="font-medium text-gray-900">{request.creator}</span>
//                     </div>
//                   </TableCell>
//                   <TableCell>
//                     <div className="flex items-center gap-2">
//                       <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
//                         {getEntityTypeIcon(request.type)}
//                       </div>
//                       <span className="text-sm font-medium">{request.type}</span>
//                     </div>
//                   </TableCell>
//                   <TableCell>
//                     {request.difficulty !== "N/A" && (
//                       <Badge variant="outline" className="font-medium">
//                         {request.difficulty}
//                       </Badge>
//                     )}
//                   </TableCell>
//                   <TableCell>
//                     <Badge variant={getStatusBadgeVariant(request.status)} className="font-medium">
//                       {request.status}
//                     </Badge>
//                   </TableCell>
//                   <TableCell>
//                     <div className="text-sm text-gray-600">{request.date}</div>
//                   </TableCell>
//                   <TableCell className="text-right">
//                     <DropdownMenu>
//                       <DropdownMenuTrigger
//                         onClick={() => setOpenDropdown(openDropdown === request.id ? null : request.id)}
//                       >
//                         <MoreHorizontal className="h-4 w-4" />
//                       </DropdownMenuTrigger>
//                       <DropdownMenuContent
//                         isOpen={openDropdown === request.id}
//                         onClose={() => setOpenDropdown(null)}
//                       >
//                         <DropdownMenuItem 
//                           onClick={() => onViewRequest(request)}
//                           icon={<Eye className="h-4 w-4" />}
//                         >
//                           View Details
//                         </DropdownMenuItem>
//                         <DropdownMenuItem 
//                           onClick={() => handleAction(request, "approve")}
//                           variant="success"
//                           icon={<Check className="h-4 w-4" />}
//                         >
//                           Approve Request
//                         </DropdownMenuItem>
//                         <DropdownMenuItem 
//                           onClick={() => handleAction(request, "reject")}
//                           variant="destructive"
//                           icon={<X className="h-4 w-4" />}
//                         >
//                           Reject Request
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

// CreatorRequests.tsx
"use client"

import { useState } from "react"
import {
  Search,
  MoreHorizontal,
  Eye,
  FileText,
  User,
  UserPlus,
  Clock,
  CheckCircle,
  XCircle,
  Filter,
  TrendingUp,
  Star,
  Trophy,
  RefreshCw,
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
  Select,
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "./ui-components"
import { useGetAllCreatorRequestsQuery } from "@/lib/services/admin/creatorRequest-admin"
import { useAssignCreatorRoleMutation } from "@/lib/services/admin/assignUserRole-admin"

interface CreatorRequestsProps {
  onViewRequest?: (request: CreatorRequestData) => void
}

interface CreatorRequestData {
  username: string
  status: "PENDING" | "ALLOWED" | "REJECTED"
  description: string | null
  rank: number | null
  stars: number
  level: "CODE_NEWBORN" | "CODE_EXPLORER" | "CODE_MASTER" | "CODE_LEGEND"
}

export default function CreatorRequests({ onViewRequest }: CreatorRequestsProps) {
  const [selectedRequests, setSelectedRequests] = useState<string[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [levelFilter, setLevelFilter] = useState("all")
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)

  const { data: requests = [], isLoading, error, refetch } = useGetAllCreatorRequestsQuery()
  const [assignCreatorRole, { isLoading: isAssigning }] = useAssignCreatorRoleMutation()

  // Filter requests
  const filteredRequests = requests.filter((request) => {
    const matchesSearch =
      request.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (request.description && request.description.toLowerCase().includes(searchTerm.toLowerCase())) ||
      request.level.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus = statusFilter === "all" || request.status === statusFilter
    const matchesLevel = levelFilter === "all" || request.level === levelFilter

    return matchesSearch && matchesStatus && matchesLevel
  })

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedRequests(filteredRequests.map((request) => request.username))
    } else {
      setSelectedRequests([])
    }
  }

  const handleSelectRequest = (username: string, checked: boolean) => {
    if (checked) {
      setSelectedRequests([...selectedRequests, username])
    } else {
      setSelectedRequests(selectedRequests.filter((id) => id !== username))
    }
  }

  const handleAssignRole = async (username: string) => {
    try {
      await assignCreatorRole({ username }).unwrap()
      // Refetch to get updated data
      refetch()
    } catch (err) {
      console.error("Failed to assign creator role:", err)
    }
  }

  const handleAction = async (request: CreatorRequestData, action: string) => {
    if (action === "assign") {
      await handleAssignRole(request.username)
    }
    setOpenDropdown(null)
  }

  const handleBulkAssign = async () => {
    try {
      for (const username of selectedRequests) {
        await assignCreatorRole({ username }).unwrap()
      }
      setSelectedRequests([])
      refetch()
    } catch (err) {
      console.error("Failed to perform bulk assign:", err)
    }
  }

  const getStatusBadgeVariant = (status: string): "default" | "destructive" | "secondary" | "outline" => {
    switch (status) {
      case "ALLOWED":
        return "default"
      case "REJECTED":
        return "destructive"
      case "PENDING":
        return "secondary"
      default:
        return "outline"
    }
  }

  const getLevelBadgeVariant = (level: string): "default" | "destructive" | "secondary" | "outline" | "warning" => {
    switch (level) {
      case "CODE_LEGEND":
        return "default"
      case "CODE_MASTER":
        return "warning"
      case "CODE_EXPLORER":
        return "secondary"
      case "CODE_NEWBORN":
        return "outline"
      default:
        return "outline"
    }
  }

  const requestStats = {
    total: requests.length,
    pending: requests.filter((r) => r.status === "PENDING").length,
    allowed: requests.filter((r) => r.status === "ALLOWED").length,
    rejected: requests.filter((r) => r.status === "REJECTED").length,
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <RefreshCw className="w-8 h-8 animate-spin text-blue-600 mx-auto mb-4" />
          <p className="text-gray-600">Loading creator requests...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Card className="max-w-md">
          <CardContent className="pt-6">
            <div className="text-center">
              <XCircle className="w-12 h-12 text-red-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Failed to load requests</h3>
              <p className="text-gray-600 mb-4">There was an error loading creator requests.</p>
              <Button onClick={() => refetch()}>
                <RefreshCw className="w-4 h-4 mr-2" />
                Try Again
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Request Stats */}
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
              All time requests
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
            <CardTitle className="text-sm font-medium text-green-900">Allowed</CardTitle>
            <div className="w-10 h-10 bg-green-500 rounded-xl flex items-center justify-center">
              <CheckCircle className="h-5 w-5 text-white" />
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-3xl font-bold text-green-900">{requestStats.allowed}</div>
            <div className="text-sm text-green-700 mt-2">Successfully allowed</div>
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

      {/* Filters */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center">
              <Filter className="w-5 h-5 mr-2" />
              Filter Creator Requests
            </CardTitle>
            <Button variant="outline" size="sm" onClick={() => refetch()}>
              <RefreshCw className="w-4 h-4 mr-2" />
              Refresh
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="lg:col-span-1">
              <div className="relative">
                <Search className="absolute left-3 top-3.5 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search requests..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={levelFilter} onValueChange={setLevelFilter}>
              <option value="all">All Levels</option>
              <option value="CODE_NEWBORN">Code Newborn</option>
              <option value="CODE_EXPLORER">Code Explorer</option>
              <option value="CODE_MASTER">Code Master</option>
              <option value="CODE_LEGEND">Code Legend</option>
            </Select>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <option value="all">All Statuses</option>
              <option value="PENDING">Pending</option>
              <option value="ALLOWED">Allowed</option>
              <option value="REJECTED">Rejected</option>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Bulk Actions */}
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
                <Button variant="success" size="sm" onClick={handleBulkAssign} disabled={isAssigning}>
                  <UserPlus className="w-4 h-4 mr-2" />
                  Assign Creator Role
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Requests Table */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-xl">Creator Requests ({filteredRequests.length})</CardTitle>
              <CardDescription>Manage creator role assignments</CardDescription>
            </div>
            <Badge variant="secondary" className="text-sm">
              {filteredRequests.filter((r) => r.status === "PENDING").length} pending review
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
                    onCheckedChange={handleSelectAll}
                  />
                </TableHead>
                <TableHead>Username</TableHead>
                <TableHead>Level</TableHead>
                <TableHead>Stars</TableHead>
                <TableHead>Rank</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Description</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredRequests.map((request) => (
                <TableRow key={request.username}>
                  <TableCell>
                    <Checkbox
                      checked={selectedRequests.includes(request.username)}
                      onCheckedChange={(checked) => handleSelectRequest(request.username, checked)}
                    />
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <div className="w-8 h-8 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full flex items-center justify-center">
                        <User className="w-4 h-4 text-white" />
                      </div>
                      <span className="font-medium text-gray-900">{request.username}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={getLevelBadgeVariant(request.level)} className="font-medium">
                      {request.level.replace("_", " ")}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                      <span className="font-semibold text-gray-900">{request.stars}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    {request.rank !== null ? (
                      <div className="flex items-center gap-1">
                        <Trophy className="w-4 h-4 text-orange-500" />
                        <span className="font-medium text-gray-900">#{request.rank}</span>
                      </div>
                    ) : (
                      <span className="text-gray-400">-</span>
                    )}
                  </TableCell>
                  <TableCell>
                    <Badge variant={getStatusBadgeVariant(request.status)} className="font-medium">
                      {request.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="max-w-[200px] truncate text-gray-600">
                      {request.description || <span className="text-gray-400 italic">No description</span>}
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger
                        onClick={() => setOpenDropdown(openDropdown === request.username ? null : request.username)}
                      >
                        <MoreHorizontal className="h-4 w-4" />
                      </DropdownMenuTrigger>
                      <DropdownMenuContent
                        isOpen={openDropdown === request.username}
                        onClose={() => setOpenDropdown(null)}
                      >
                        {onViewRequest && (
                          <DropdownMenuItem onClick={() => onViewRequest(request)} icon={<Eye className="h-4 w-4" />}>
                            View Details
                          </DropdownMenuItem>
                        )}
                        <DropdownMenuItem
                          onClick={() => handleAction(request, "assign")}
                          variant="success"
                          icon={<UserPlus className="h-4 w-4" />}
                        >
                          Assign Creator Role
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
  )
}
