// // reports-and-moderation.tsx
// "use client"

// import { useState } from "react"
// import {
//   Flag,
//   FileText,
//   Calendar,
//   AlertTriangle,
//   Check,
//   X,
  
//   User,
//   Award,
//   Package,
//   UserPlus,
// } from "lucide-react"
// import UserReports, { Report } from "./UserReports"
// import CreatorRequests from "./CreatorRequests"
// import {
//   Badge,
//   Button,
//   Textarea,
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
//   DialogDescription,
//   DialogFooter,
// } from "./ui-components"

// export default function ReportsAndModeration() {
//   const [reports, setReports] = useState<Report[]>([])
//   const [creatorRequests, setCreatorRequests] = useState<CreatorRequest[]>([])
//   const [selectedItem, setSelectedItem] = useState<Report | CreatorRequest | null>(null)
//   const [isDialogOpen, setIsDialogOpen] = useState(false)
//   const [dialogType, setDialogType] = useState<"report" | "request">("report")
//   const [responseMessage, setResponseMessage] = useState("")
//   const [activeTab, setActiveTab] = useState<"reports" | "requests">("reports")

//   const handleUpdateReport = (reportId: string, status: string) => {
//     setReports(reports.map(r => 
//       r.id === reportId ? { ...r, status } : r
//     ))
//   }

//   const handleUpdateRequest = (requestId: string, status: string) => {
//     setCreatorRequests(creatorRequests.map(r => 
//       r.id === requestId ? { ...r, status } : r
//     ))
//   }

//   const handleRefreshRequests = async () => {
//     // Optional: Fetch fresh data from API
//     // const freshData = await fetchCreatorRequests()
//     // setCreatorRequests(freshData)
//     console.log('Refreshing creator requests...')
//   }

//   const handleViewReport = (report: Report) => {
//     setSelectedItem(report)
//     setDialogType("report")
//     setIsDialogOpen(true)
//     setResponseMessage("")
//   }

//   const handleViewRequest = (request: CreatorRequest) => {
//     setSelectedItem(request)
//     setDialogType("request")
//     setIsDialogOpen(true)
//     setResponseMessage("")
//   }

//   const handleRespond = (action: string) => {
//     if (selectedItem) {
//       if (dialogType === "report") {
//         const status = action === "resolve" ? "Resolved" : "Ignored"
//         handleUpdateReport(selectedItem.id, status)
//       } else {
//         const status = action === "approve" ? "Approved" : "Rejected"
//         handleUpdateRequest(selectedItem.id, status)
//       }
//       setIsDialogOpen(false)
//       setSelectedItem(null)
//       setResponseMessage("")
//     }
//   }

//   const getStatusBadgeVariant = (status: string): "default" | "destructive" | "secondary" | "outline" => {
//     switch (status) {
//       case "Approved":
//       case "Resolved":
//         return "default"
//       case "Rejected":
//         return "destructive"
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
//         return <FileText className="w-4 h-4" />
//       case "Badge":
//         return <Award className="w-4 h-4" />
//       case "Package":
//         return <Package className="w-4 h-4" />
//       case "User":
//         return <User className="w-4 h-4" />
//       case "Role Upgrade":
//         return <UserPlus className="w-4 h-4" />
//       default:
//         return <Flag className="w-4 h-4" />
//     }
//   }

//   const reportStats = {
//     pending: reports.filter((r) => r.status === "Pending").length,
//   }

//   const requestStats = {
//     pending: creatorRequests.filter((r) => r.status === "Pending").length,
//   }

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
//       <div className="p-6 space-y-8 max-w-7xl mx-auto">
//         {/* Header */}
//         <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
//           <div className="flex items-center justify-between">
//             <div className="flex items-center space-x-4">
//               <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
//                 <Flag className="w-6 h-6 text-white" />
//               </div>
//               <div>
//                 <h1 className="text-3xl font-bold text-gray-900 mb-2">Reports & Moderation</h1>
//                 <p className="text-gray-600 flex items-center">
//                   <Calendar className="w-4 h-4 mr-2" />
//                   Manage user reports and creator requests efficiently
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Tab Navigation */}
//         <div className="bg-white rounded-xl p-2 shadow-sm border border-gray-200">
//           <div className="flex space-x-1">
//             <button
//               onClick={() => setActiveTab("reports")}
//               className={`flex items-center px-6 py-3 text-sm font-medium rounded-lg transition-all duration-200 ${
//                 activeTab === "reports" 
//                   ? "bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg shadow-blue-500/25" 
//                   : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
//               }`}
//             >
//               <Flag className="w-4 h-4 mr-2" />
//               User Reports
//               {reportStats.pending > 0 && (
//                 <span className={`ml-2 px-2 py-1 text-xs rounded-full ${
//                   activeTab === "reports" 
//                     ? "bg-white/20 text-white" 
//                     : "bg-red-100 text-red-600"
//                 }`}>
//                   {reportStats.pending}
//                 </span>
//               )}
//             </button>
//             <button
//               onClick={() => setActiveTab("requests")}
//               className={`flex items-center px-6 py-3 text-sm font-medium rounded-lg transition-all duration-200 ${
//                 activeTab === "requests" 
//                   ? "bg-gradient-to-r from-emerald-500 to-emerald-600 text-white shadow-lg shadow-emerald-500/25" 
//                   : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
//               }`}
//             >
//               <FileText className="w-4 h-4 mr-2" />
//               Creator Requests
//               {requestStats.pending > 0 && (
//                 <span className={`ml-2 px-2 py-1 text-xs rounded-full ${
//                   activeTab === "requests" 
//                     ? "bg-white/20 text-white" 
//                     : "bg-orange-100 text-orange-600"
//                 }`}>
//                   {requestStats.pending}
//                 </span>
//               )}
//             </button>
//           </div>
//         </div>

//         {/* Content */}
//         {activeTab === "reports" && (
//           <UserReports 
//             reports={reports}
//             onUpdateReport={handleUpdateReport}
//             onViewReport={handleViewReport}
//           />
//         )}

//         {activeTab === "requests" && (
//           <CreatorRequests 
//             requests={creatorRequests}
//             onUpdateRequest={handleUpdateRequest}
//             onViewRequest={handleViewRequest}
//             onRefresh={handleRefreshRequests}
//           />
//         )}
//       </div>

//       {/* Detail Dialog */}
//       <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
//         <DialogContent>
//           <DialogHeader>
//             <DialogTitle className="flex items-center gap-3">
//               <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
//                 {selectedItem && getEntityTypeIcon(dialogType === "report" ? (selectedItem as Report).entityType : (selectedItem as CreatorRequest).type)}
//               </div>
//               <div>
//                 <div className="text-xl font-bold">
//                   {dialogType === "report" ? "Report Details" : "Request Details"}
//                 </div>
//                 <div className="text-sm font-normal text-gray-500">
//                   {selectedItem?.id}
//                 </div>
//               </div>
//             </DialogTitle>
//             <DialogDescription className="flex items-center justify-between">
//               <div className="flex items-center space-x-4 text-sm">
//                 <span className="flex items-center">
//                   <User className="w-4 h-4 mr-1" />
//                   {dialogType === "report" ? (selectedItem as Report)?.reporter : (selectedItem as CreatorRequest)?.creator}
//                 </span>
//                 <span className="flex items-center">
//                   <Calendar className="w-4 h-4 mr-1" />
//                   {dialogType === "report" ? (selectedItem as Report)?.dateSubmitted : (selectedItem as CreatorRequest)?.date}
//                 </span>
//               </div>
//               {selectedItem && (
//                 <Badge variant={getStatusBadgeVariant(selectedItem.status)} className="font-medium">
//                   {selectedItem.status}
//                 </Badge>
//               )}
//             </DialogDescription>
//           </DialogHeader>

//           {selectedItem && (
//             <div className="space-y-6">
//               <div className="bg-gray-50 rounded-lg p-4">
//                 <h4 className="font-semibold text-gray-900 mb-2 flex items-center">
//                   <FileText className="w-4 h-4 mr-2" />
//                   {dialogType === "report" ? "Reported Entity" : "Title"}
//                 </h4>
//                 <p className="text-gray-700">
//                   {dialogType === "report" ? (selectedItem as Report).reportedEntity : (selectedItem as CreatorRequest).title}
//                 </p>
//               </div>

//               <div className="bg-blue-50 rounded-lg p-4">
//                 <h4 className="font-semibold text-blue-900 mb-2 flex items-center">
//                   <AlertTriangle className="w-4 h-4 mr-2" />
//                   {dialogType === "report" ? "Reason" : "Description"}
//                 </h4>
//                 <p className="text-blue-800">
//                   {dialogType === "report" ? (selectedItem as Report).reason : (selectedItem as CreatorRequest).description}
//                 </p>
//               </div>

//               {dialogType === "report" && (selectedItem as Report).description && (
//                 <div className="bg-amber-50 rounded-lg p-4">
//                   <h4 className="font-semibold text-amber-900 mb-2">Additional Details</h4>
//                   <p className="text-amber-800">{(selectedItem as Report).description}</p>
//                 </div>
//               )}

//               {dialogType === "report" && (
//                 <div className="grid grid-cols-2 gap-4">
//                   <div className="bg-red-50 rounded-lg p-4">
//                     <h4 className="font-semibold text-red-900 mb-1">Report Count</h4>
//                     <p className="text-2xl font-bold text-red-700">{(selectedItem as Report).reportCount}</p>
//                   </div>
//                   <div className="bg-purple-50 rounded-lg p-4">
//                     <h4 className="font-semibold text-purple-900 mb-1">Priority</h4>
//                     <Badge variant={getPriorityBadgeVariant((selectedItem as Report).priority)} className="text-sm">
//                       {(selectedItem as Report).priority}
//                     </Badge>
//                   </div>
//                 </div>
//               )}

//               <div>
//                 <h4 className="font-semibold text-gray-900 mb-3">Response Message (Optional)</h4>
//                 <Textarea
//                   placeholder="Add a response message for the user..."
//                   value={responseMessage}
//                   onChange={(e) => setResponseMessage(e.target.value)}
//                   rows={4}
//                   className="resize-none"
//                 />
//               </div>
//             </div>
//           )}

//           <DialogFooter>
//             <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
//               Cancel
//             </Button>
//             {dialogType === "report" ? (
//               <>
//                 <Button variant="outline" onClick={() => handleRespond("ignore")}>
//                   <X className="w-4 h-4 mr-2" />
//                   Ignore Report
//                 </Button>
//                 <Button variant="success" onClick={() => handleRespond("resolve")}>
//                   <Check className="w-4 h-4 mr-2" />
//                   Resolve Report
//                 </Button>
//               </>
//             ) : (
//               <>
//                 <Button variant="destructive" onClick={() => handleRespond("reject")}>
//                   <X className="w-4 h-4 mr-2" />
//                   Reject Request
//                 </Button>
//                 <Button variant="success" onClick={() => handleRespond("approve")}>
//                   <Check className="w-4 h-4 mr-2" />
//                   Approve Request
//                 </Button>
//               </>
//             )}
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>
//     </div>
//   )
// }

// reports-and-moderation.tsx
// reports-and-moderation.tsx
"use client"

import { useState } from "react"
import {
  Flag,
  FileText,
  Calendar,
  AlertTriangle,
  Check,
  X,
  User,
  Award,
  Package,
  UserPlus,
} from "lucide-react"
import UserReports, { Report } from "./UserReports"
import CreatorRequests from "./CreatorRequests"
import {
  Badge,
  Button,
  Textarea,
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "./ui-components"

interface CreatorRequestData {
  username: string
  status: "PENDING" | "ALLOWED" | "REJECTED"
  description: string | null
  rank: number | null
  stars: number
  level: "CODE_NEWBORN" | "CODE_EXPLORER" | "CODE_MASTER" | "CODE_LEGEND"
}

interface CreatorRequest extends CreatorRequestData {
  id: string
  type: string
  title: string
  creator: string
  date: string
}

export default function ReportsAndModeration() {
  const [reports, setReports] = useState<Report[]>([])
  const [selectedItem, setSelectedItem] = useState<Report | CreatorRequest | null>(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [dialogType, setDialogType] = useState<"report" | "request">("report")
  const [responseMessage, setResponseMessage] = useState("")
  const [activeTab, setActiveTab] = useState<"reports" | "requests">("reports")

  const handleUpdateReport = (reportId: string, status: string) => {
    setReports(reports.map(r => 
      r.id === reportId ? { ...r, status } : r
    ))
  }

  const handleViewReport = (report: Report) => {
    setSelectedItem(report)
    setDialogType("report")
    setIsDialogOpen(true)
    setResponseMessage("")
  }

  const handleViewRequest = (request: CreatorRequestData) => {
    // Transform API data to UI format
    const creatorRequest: CreatorRequest = {
      id: request.username,
      type: "Role Upgrade",
      title: `Creator Request - ${request.username}`,
      creator: request.username,
      date: new Date().toISOString(),
      username: request.username,
      status: request.status,
      description: request.description || "",
      rank: request.rank,
      stars: request.stars,
      level: request.level,
    }
    setSelectedItem(creatorRequest)
    setDialogType("request")
    setIsDialogOpen(true)
    setResponseMessage("")
  }

  const handleRespond = (action: string) => {
    if (selectedItem) {
      if (dialogType === "report") {
        const status = action === "resolve" ? "Resolved" : "Ignored"
        handleUpdateReport(selectedItem.id, status)
      }
      // For requests, the CreatorRequests component handles updates internally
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

  const getPriorityBadgeVariant = (priority: string): "default" | "destructive" | "secondary" | "outline" => {
    switch (priority) {
      case "Critical":
        return "destructive"
      case "High":
        return "secondary"
      case "Medium":
        return "secondary"
      case "Low":
        return "outline"
      default:
        return "outline"
    }
  }

  const getEntityTypeIcon = (entityType: string) => {
    switch (entityType) {
      case "Problem":
        return <FileText className="w-4 h-4" />
      case "Badge":
        return <Award className="w-4 h-4" />
      case "Package":
        return <Package className="w-4 h-4" />
      case "User":
        return <User className="w-4 h-4" />
      case "Role Upgrade":
        return <UserPlus className="w-4 h-4" />
      default:
        return <Flag className="w-4 h-4" />
    }
  }

  const reportStats = {
    pending: reports.filter((r) => r.status === "Pending").length,
  }

  const requestStats = {
    pending: 0, // This will be managed by CreatorRequests component internally
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
      <div className="p-6 space-y-8 max-w-7xl mx-auto">
        {/* Header */}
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

        {/* Tab Navigation */}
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

        {/* Content */}
        {activeTab === "reports" && (
          <UserReports 
            reports={reports}
            onUpdateReport={handleUpdateReport}
            onViewReport={handleViewReport}
          />
        )}

        {activeTab === "requests" && (
          <CreatorRequests 
            onViewRequest={handleViewRequest}
          />
        )}
      </div>

      {/* Detail Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center text-white">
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
                <Button variant="default" onClick={() => handleRespond("resolve")}>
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
                <Button variant="default" onClick={() => handleRespond("approve")}>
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