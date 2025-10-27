// "use client"

// import { useState, useEffect, useRef } from "react"
// import { Plus, Award, Trophy, Crown, Star, Target, Eye, Edit, Check, X, Trash2, Filter, MoreVertical, ChevronDown } from "lucide-react"

// // --- Badge type ---
// interface BadgeItem {
//   id: string
//   name: string
//   description: string
//   icon: string
//   color: string
//   criteria: string
//   creator: string
//   status: "Pending" | "Approved" | "Rejected"
//   createdDate: string
//   category: "Achievement" | "Progress" | "Special" | "Milestone"
// }

// // --- Mock badges ---
// const mockBadges: BadgeItem[] = [
//   {
//     id: "1",
//     name: "First Problem Solver",
//     description: "Awarded for solving your first coding problem successfully",
//     icon: "Award",
//     color: "#059669",
//     criteria: "Complete any coding problem with a correct solution",
//     creator: "system",
//     status: "Approved",
//     createdDate: "2024-01-15",
//     category: "Achievement",
//   },
//   {
//     id: "2",
//     name: "Speed Demon",
//     description: "Complete 10 problems in under 30 minutes each",
//     icon: "Trophy",
//     color: "#f59e0b",
//     criteria: "Solve 10 different problems with each solution taking less than 30 minutes",
//     creator: "alex_thunder",
//     status: "Pending",
//     createdDate: "2024-03-01",
//     category: "Progress",
//   },
//   {
//     id: "3",
//     name: "Algorithm Master",
//     description: "Demonstrate mastery across multiple algorithm categories",
//     icon: "Crown",
//     color: "#8b5cf6",
//     criteria: "Solve at least 5 problems in each of: Arrays, Trees, Graphs, Dynamic Programming",
//     creator: "sarah_dev",
//     status: "Approved",
//     createdDate: "2024-02-20",
//     category: "Milestone",
//   },
//   {
//     id: "4",
//     name: "Community Helper",
//     description: "Help other users by providing hints and explanations",
//     icon: "Star",
//     color: "#3b82f6",
//     criteria: "Receive 50+ upvotes on problem explanations and hints",
//     creator: "mike_mentor",
//     status: "Pending",
//     createdDate: "2024-03-05",
//     category: "Special",
//   },
//   {
//     id: "5",
//     name: "Consistency Champion",
//     description: "Solve at least one problem every day for 30 days",
//     icon: "Target",
//     color: "#ef4444",
//     criteria: "Maintain a 30-day streak of solving at least one problem daily",
//     creator: "jenny_code",
//     status: "Rejected",
//     createdDate: "2024-02-28",
//     category: "Progress",
//   },
// ]

// // --- Map icon name to Lucide component ---
// const iconMap: Record<string, React.ComponentType<{ className?: string; color?: string }>> = { Award, Trophy, Crown, Star, Target }

// // --- Status styling ---
// const getStatusStyle = (status: string) => {
//   switch (status) {
//     case "Approved":
//       return "bg-emerald-50 text-emerald-700 border-emerald-200"
//     case "Pending":
//       return "bg-amber-50 text-amber-700 border-amber-200"
//     case "Rejected":
//       return "bg-rose-50 text-rose-700 border-rose-200"
//     default:
//       return "bg-gray-50 text-gray-700 border-gray-200"
//   }
// }

// // --- Category styling ---
// const getCategoryStyle = (category: string) => {
//   switch (category) {
//     case "Achievement":
//       return "bg-blue-50 text-blue-700 border-blue-200"
//     case "Progress":
//       return "bg-purple-50 text-purple-700 border-purple-200"
//     case "Special":
//       return "bg-indigo-50 text-indigo-700 border-indigo-200"
//     case "Milestone":
//       return "bg-green-50 text-green-700 border-green-200"
//     default:
//       return "bg-gray-50 text-gray-700 border-gray-200"
//   }
// }

// // --- Modern Button Component ---
// const Button = ({ 
//   onClick, 
//   children, 
//   variant = "primary", 
//   size = "md",
//   disabled = false 
// }: { 
//   onClick?: () => void
//   children: React.ReactNode
//   variant?: "primary" | "secondary" | "ghost" | "success" | "danger"
//   size?: "sm" | "md" | "lg"
//   disabled?: boolean
// }) => {
//   const baseClasses = "inline-flex items-center justify-center font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
  
//   const variantClasses = {
//     primary: "bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-lg hover:shadow-xl focus:ring-blue-500 transform hover:-translate-y-0.5",
//     secondary: "bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 shadow-sm hover:shadow-md focus:ring-blue-500",
//     ghost: "bg-transparent hover:bg-gray-100 text-gray-600 hover:text-gray-800 focus:ring-gray-500",
//     success: "bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white shadow-lg hover:shadow-xl focus:ring-emerald-500 transform hover:-translate-y-0.5",
//     danger: "bg-gradient-to-r from-rose-600 to-rose-700 hover:from-rose-700 hover:to-rose-800 text-white shadow-lg hover:shadow-xl focus:ring-rose-500 transform hover:-translate-y-0.5"
//   }
  
//   const sizeClasses = {
//     sm: "px-3 py-1.5 text-sm",
//     md: "px-4 py-2.5 text-sm",
//     lg: "px-6 py-3 text-base"
//   }
  
//   return (
//     <button
//       onClick={onClick}
//       disabled={disabled}
//       className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]}`}
//     >
//       {children}
//     </button>
//   )
// }

// // --- Dropdown Menu Component ---
// const DropdownMenu = ({
//   trigger,
//   children,
//   align = "right"
// }: {
//   trigger: React.ReactNode
//   children: React.ReactNode
//   align?: "left" | "right"
// }) => {
//   const [isOpen, setIsOpen] = useState(false)
//   const dropdownRef = useRef<HTMLDivElement>(null)

//   useEffect(() => {
//     const handleClickOutside = (event: MouseEvent) => {
//       if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
//         setIsOpen(false)
//       }
//     }

//     document.addEventListener('mousedown', handleClickOutside)
//     return () => document.removeEventListener('mousedown', handleClickOutside)
//   }, [])

//   return (
//     <div className="relative" ref={dropdownRef}>
//       <div onClick={() => setIsOpen(!isOpen)} className="cursor-pointer">
//         {trigger}
//       </div>
      
//       {isOpen && (
//         <div className={`absolute z-50 mt-2 w-48 rounded-xl bg-white shadow-xl border border-gray-100 py-2 ${
//           align === "right" ? "right-0" : "left-0"
//         }`}>
//           {children}
//         </div>
//       )}
//     </div>
//   )
// }

// const DropdownItem = ({
//   onClick,
//   children,
//   icon,
//   variant = "default"
// }: {
//   onClick: () => void
//   children: React.ReactNode
//   icon?: React.ReactNode
//   variant?: "default" | "success" | "danger"
// }) => {
//   const variantClasses = {
//     default: "hover:bg-gray-50 text-gray-700 hover:text-gray-900",
//     success: "hover:bg-emerald-50 text-emerald-700 hover:text-emerald-800",
//     danger: "hover:bg-rose-50 text-rose-700 hover:text-rose-800"
//   }

//   return (
//     <button
//       onClick={onClick}
//       className={`w-full px-4 py-2 text-sm text-left flex items-center gap-3 transition-colors ${variantClasses[variant]}`}
//     >
//       {icon}
//       {children}
//     </button>
//   )
// }

// // --- Toast system ---
// interface ToastProps {
//   id: number
//   title: string
//   description?: string
//   type?: "success" | "error"
// }

// const ToastContainer = ({ toasts, removeToast }: { toasts: ToastProps[]; removeToast: (id: number) => void }) => {
//   useEffect(() => {
//     const timers = toasts.map((toast) => setTimeout(() => removeToast(toast.id), 4000))
//     return () => timers.forEach(clearTimeout)
//   }, [toasts, removeToast])
  
//   return (
//     <div className="fixed top-6 right-6 flex flex-col gap-3 z-50 max-w-sm">
//       {toasts.map((toast) => (
//         <div
//           key={toast.id}
//           className={`rounded-xl shadow-lg border p-4 transform transition-all duration-300 backdrop-blur-sm ${
//             toast.type === "error" 
//               ? "bg-white/95 border-rose-200 text-rose-800" 
//               : "bg-white/95 border-emerald-200 text-emerald-800"
//           }`}
//         >
//           <div className="flex items-center">
//             <div className={`w-2 h-2 rounded-full mr-3 ${
//               toast.type === "error" ? "bg-rose-500" : "bg-emerald-500"
//             }`} />
//             <div>
//               <div className="font-semibold text-sm">{toast.title}</div>
//               {toast.description && (
//                 <div className="text-sm opacity-80 mt-1">{toast.description}</div>
//               )}
//             </div>
//           </div>
//         </div>
//       ))}
//     </div>
//   )
// }

// // --- Modern Badge Dialog ---
// const BadgeDialog = ({
//   badge,
//   open,
//   mode,
//   onClose,
//   onSave,
// }: {
//   badge: BadgeItem | null
//   open: boolean
//   mode: "view" | "edit" | "create"
//   onClose: () => void
//   onSave: (badge: BadgeItem) => void
// }) => {
//   const [formData, setFormData] = useState<BadgeItem>(
//     badge || {
//       id: "",
//       name: "",
//       description: "",
//       icon: "Award",
//       color: "#3b82f6",
//       criteria: "",
//       creator: "",
//       status: "Pending",
//       createdDate: new Date().toISOString().slice(0, 10),
//       category: "Achievement",
//     }
//   )

//   useEffect(() => {
//     if (badge) setFormData(badge)
//   }, [badge])

//   if (!open) return null
  
//   const isView = mode === "view"
//   const IconComp = iconMap[formData.icon] || Award

//   const handleChange = (key: keyof BadgeItem, value: string) => {
//     setFormData({ ...formData, [key]: value })
//   }

//   return (
//     <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
//       <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden">
//         <div className="px-6 py-5 border-b border-gray-100 bg-gradient-to-r from-gray-50 to-white">
//           <h2 className="text-xl font-bold text-gray-900 capitalize flex items-center gap-3">
//             <div 
//               className="w-8 h-8 rounded-lg flex items-center justify-center"
//               style={{ backgroundColor: `${formData.color}20`, borderColor: formData.color, borderWidth: 1 }}
//             >
//               <IconComp className="w-4 h-4" color={formData.color} />
//             </div>
//             {mode === "create" ? "Create New Badge" : mode === "edit" ? "Edit Badge" : formData.name}
//           </h2>
//         </div>
        
//         <div className="p-6 overflow-y-auto max-h-[calc(90vh-140px)]">
//           {isView ? (
//             <div className="space-y-6">
//               <div className="flex items-center gap-4">
//                 <div 
//                   className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg"
//                   style={{ backgroundColor: `${formData.color}20`, borderColor: formData.color, borderWidth: 2 }}
//                 >
//                   <IconComp className="w-8 h-8" color={formData.color} />
//                 </div>
//                 <div>
//                   <h3 className="text-2xl font-bold text-gray-900">{formData.name}</h3>
//                   <div className="flex gap-2 mt-2">
//                     <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusStyle(formData.status)}`}>
//                       {formData.status}
//                     </span>
//                     <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getCategoryStyle(formData.category)}`}>
//                       {formData.category}
//                     </span>
//                   </div>
//                 </div>
//               </div>
              
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                 <div>
//                   <label className="block text-sm font-bold text-gray-700 mb-2">Description</label>
//                   <p className="text-gray-600 bg-gray-50 p-4 rounded-lg border">{formData.description}</p>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-bold text-gray-700 mb-2">Creator</label>
//                   <p className="text-gray-600 bg-gray-50 p-4 rounded-lg border">{formData.creator}</p>
//                 </div>
//               </div>
              
//               <div>
//                 <label className="block text-sm font-bold text-gray-700 mb-2">Criteria</label>
//                 <p className="text-gray-600 bg-gray-50 p-4 rounded-lg border">{formData.criteria}</p>
//               </div>
              
//               <div>
//                 <label className="block text-sm font-bold text-gray-700 mb-2">Created Date</label>
//                 <p className="text-gray-600 bg-gray-50 p-4 rounded-lg border">{formData.createdDate}</p>
//               </div>
//             </div>
//           ) : (
//             <div className="space-y-5">
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
//                 <div>
//                   <label className="block text-sm font-bold text-gray-700 mb-2">Badge Name</label>
//                   <input
//                     type="text"
//                     placeholder="Enter badge name"
//                     value={formData.name}
//                     onChange={(e) => handleChange("name", e.target.value)}
//                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-bold text-gray-700 mb-2">Creator</label>
//                   <input
//                     type="text"
//                     placeholder="Creator username"
//                     value={formData.creator}
//                     onChange={(e) => handleChange("creator", e.target.value)}
//                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
//                   />
//                 </div>
//               </div>

//               <div>
//                 <label className="block text-sm font-bold text-gray-700 mb-2">Description</label>
//                 <textarea
//                   placeholder="Brief description of the badge"
//                   value={formData.description}
//                   onChange={(e) => handleChange("description", e.target.value)}
//                   rows={3}
//                   className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all resize-none"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-bold text-gray-700 mb-2">Criteria</label>
//                 <textarea
//                   placeholder="What needs to be accomplished to earn this badge?"
//                   value={formData.criteria}
//                   onChange={(e) => handleChange("criteria", e.target.value)}
//                   rows={3}
//                   className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all resize-none"
//                 />
//               </div>

//               <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
//                 <div>
//                   <label className="block text-sm font-bold text-gray-700 mb-2">Icon</label>
//                   <select
//                     value={formData.icon}
//                     onChange={(e) => handleChange("icon", e.target.value)}
//                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
//                   >
//                     <option value="Award">Award</option>
//                     <option value="Trophy">Trophy</option>
//                     <option value="Crown">Crown</option>
//                     <option value="Star">Star</option>
//                     <option value="Target">Target</option>
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-bold text-gray-700 mb-2">Color</label>
//                   <input
//                     type="color"
//                     value={formData.color}
//                     onChange={(e) => handleChange("color", e.target.value)}
//                     className="w-full h-[50px] rounded-lg border border-gray-300 cursor-pointer"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-bold text-gray-700 mb-2">Status</label>
//                   <select
//                     value={formData.status}
//                     onChange={(e) => handleChange("status", e.target.value as BadgeItem["status"])}
//                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
//                   >
//                     <option value="Pending">Pending</option>
//                     <option value="Approved">Approved</option>
//                     <option value="Rejected">Rejected</option>
//                   </select>
//                 </div>
//               </div>

//               <div>
//                 <label className="block text-sm font-bold text-gray-700 mb-2">Category</label>
//                 <select
//                   value={formData.category}
//                   onChange={(e) => handleChange("category", e.target.value as BadgeItem["category"])}
//                   className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
//                 >
//                   <option value="Achievement">Achievement</option>
//                   <option value="Progress">Progress</option>
//                   <option value="Special">Special</option>
//                   <option value="Milestone">Milestone</option>
//                 </select>
//               </div>
//             </div>
//           )}
//         </div>

//         <div className="px-6 py-4 border-t border-gray-100 bg-gradient-to-r from-gray-50 to-white flex justify-end gap-3">
//           <Button onClick={onClose} variant="secondary">
//             {isView ? "Close" : "Cancel"}
//           </Button>
//           {!isView && (
//             <Button
//               onClick={() => {
//                 onSave(formData)
//                 onClose()
//               }}
//               variant="primary"
//             >
//               {mode === "create" ? "Create Badge" : "Save Changes"}
//             </Button>
//           )}
//         </div>
//       </div>
//     </div>
//   )
// }

// // --- Modern Badge Table ---
// const BadgeManagementTable = ({
//   badges,
//   onViewBadge,
//   onEditBadge,
//   onDeleteBadge,
//   onApproveBadge,
//   onRejectBadge,
// }: {
//   badges: BadgeItem[]
//   onViewBadge: (b: BadgeItem) => void
//   onEditBadge: (b: BadgeItem) => void
//   onDeleteBadge: (id: string) => void
//   onApproveBadge: (id: string) => void
//   onRejectBadge: (id: string) => void
// }) => {
//   const [filter, setFilter] = useState<string>("all")
  
//   const filteredBadges = badges.filter(badge => 
//     filter === "all" || badge.status.toLowerCase() === filter
//   )

//   return (
//     <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
//       <div className="px-6 py-5 border-b border-gray-100 bg-gradient-to-r from-gray-50 to-white">
//         <div className="flex items-center justify-between">
//           <h3 className="text-lg font-bold text-gray-900">All Badges</h3>
//           <div className="flex items-center gap-3">
//             <Filter className="w-4 h-4 text-gray-500" />
//             <div className="relative">
//               <select
//                 value={filter}
//                 onChange={(e) => setFilter(e.target.value)}
//                 className="appearance-none px-4 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 pr-8 bg-white"
//               >
//                 <option value="all">All Status</option>
//                 <option value="pending">Pending</option>
//                 <option value="approved">Approved</option>
//                 <option value="rejected">Rejected</option>
//               </select>
//               <ChevronDown className="w-4 h-4 text-gray-400 absolute right-2 top-1/2 transform -translate-y-1/2 pointer-events-none" />
//             </div>
//           </div>
//         </div>
//       </div>
      
//       <div className="overflow-x-auto">
//         <table className="w-full">
//           <thead className="bg-gradient-to-r from-gray-50 to-gray-100 border-b border-gray-200">
//             <tr>
//               <th className="text-left py-4 px-6 text-xs font-bold text-gray-700 uppercase tracking-wider">Badge</th>
//               <th className="text-left py-4 px-4 text-xs font-bold text-gray-700 uppercase tracking-wider">Category</th>
//               <th className="text-left py-4 px-4 text-xs font-bold text-gray-700 uppercase tracking-wider">Creator</th>
//               <th className="text-left py-4 px-4 text-xs font-bold text-gray-700 uppercase tracking-wider">Status</th>
//               <th className="text-left py-4 px-4 text-xs font-bold text-gray-700 uppercase tracking-wider">Created</th>
//               <th className="text-center py-4 px-6 text-xs font-bold text-gray-700 uppercase tracking-wider">Actions</th>
//             </tr>
//           </thead>
//           <tbody className="divide-y divide-gray-100">
//             {filteredBadges.map((badge) => {
//               const IconComp = iconMap[badge.icon] || Award
//               return (
//                 <tr key={badge.id} className="hover:bg-gray-50 transition-colors">
//                   <td className="py-4 px-6">
//                     <div className="flex items-center gap-4">
//                       <div 
//                         className="w-12 h-12 rounded-xl flex items-center justify-center shadow-sm"
//                         style={{ backgroundColor: `${badge.color}20`, borderColor: badge.color, borderWidth: 1 }}
//                       >
//                         <IconComp className="w-6 h-6" color={badge.color} />
//                       </div>
//                       <div>
//                         <div className="font-bold text-gray-900 text-sm">{badge.name}</div>
//                         <div className="text-gray-500 text-xs truncate max-w-xs">{badge.description}</div>
//                       </div>
//                     </div>
//                   </td>
//                   <td className="py-4 px-4">
//                     <span className={`px-3 py-1.5 rounded-full text-xs font-semibold border ${getCategoryStyle(badge.category)}`}>
//                       {badge.category}
//                     </span>
//                   </td>
//                   <td className="py-4 px-4 text-sm font-medium text-gray-600">{badge.creator}</td>
//                   <td className="py-4 px-4">
//                     <span className={`px-3 py-1.5 rounded-full text-xs font-semibold border ${getStatusStyle(badge.status)}`}>
//                       {badge.status}
//                     </span>
//                   </td>
//                   <td className="py-4 px-4 text-sm font-medium text-gray-600">{badge.createdDate}</td>
//                   <td className="py-4 px-6">
//                     <div className="flex items-center justify-center">
//                       <DropdownMenu
//                         trigger={
//                           <button className="flex items-center justify-center w-8 h-8 rounded-lg hover:bg-gray-100 transition-colors">
//                             <MoreVertical className="w-4 h-4 text-gray-600" />
//                           </button>
//                         }
//                       >
//                         <DropdownItem
//                           onClick={() => onViewBadge(badge)}
//                           icon={<Eye className="w-4 h-4" />}
//                         >
//                           View Details
//                         </DropdownItem>
//                         <DropdownItem
//                           onClick={() => onEditBadge(badge)}
//                           icon={<Edit className="w-4 h-4" />}
//                         >
//                           Edit Badge
//                         </DropdownItem>
                        
//                         {/* Status Actions Section */}
//                         <div className="border-t border-gray-100 my-1"></div>
                        
//                         {/* Show Approve button for Pending and Rejected badges */}
//                         {(badge.status === "Pending" || badge.status === "Rejected") && (
//                           <DropdownItem
//                             onClick={() => onApproveBadge(badge.id)}
//                             icon={<Check className="w-4 h-4" />}
//                             variant="success"
//                           >
//                             Approve Badge
//                           </DropdownItem>
//                         )}
                        
//                         {/* Show Reject button for Pending and Approved badges */}
//                         {(badge.status === "Pending" || badge.status === "Approved") && (
//                           <DropdownItem
//                             onClick={() => onRejectBadge(badge.id)}
//                             icon={<X className="w-4 h-4" />}
//                             variant="danger"
//                           >
//                             Reject Badge
//                           </DropdownItem>
//                         )}
                        
//                         <div className="border-t border-gray-100 my-1"></div>
//                         <DropdownItem
//                           onClick={() => onDeleteBadge(badge.id)}
//                           icon={<Trash2 className="w-4 h-4" />}
//                           variant="danger"
//                         >
//                           Delete Badge
//                         </DropdownItem>
//                       </DropdownMenu>
//                     </div>
//                   </td>
//                 </tr>
//               )
//             })}
//           </tbody>
//         </table>
//       </div>
      
//       {filteredBadges.length === 0 && (
//         <div className="text-center py-16">
//           <Award className="w-16 h-16 text-gray-300 mx-auto mb-4" />
//           <p className="text-gray-500 text-lg font-medium">No badges found matching your filter</p>
//           <p className="text-gray-400 text-sm mt-2">Try adjusting your filter criteria</p>
//         </div>
//       )}
//     </div>
//   )
// }

// // --- Main Component ---
// export default function BadgeManagementPage() {
//   const [badges, setBadges] = useState<BadgeItem[]>(mockBadges)
//   const [selectedBadge, setSelectedBadge] = useState<BadgeItem | null>(null)
//   const [dialogMode, setDialogMode] = useState<"view" | "edit" | "create">("view")
//   const [isDialogOpen, setIsDialogOpen] = useState(false)
//   const [toasts, setToasts] = useState<ToastProps[]>([])

//   const addToast = (toast: Omit<ToastProps, "id">) => {
//     const id = Date.now()
//     setToasts((prev) => [...prev, { ...toast, id }])
//   }
  
//   const removeToast = (id: number) => setToasts((prev) => prev.filter((t) => t.id !== id))

//   const handleViewBadge = (badge: BadgeItem) => {
//     setSelectedBadge(badge)
//     setDialogMode("view")
//     setIsDialogOpen(true)
//   }
  
//   const handleEditBadge = (badge: BadgeItem) => {
//     setSelectedBadge(badge)
//     setDialogMode("edit")
//     setIsDialogOpen(true)
//   }
  
//   const handleCreateBadge = () => {
//     setSelectedBadge(null)
//     setDialogMode("create")
//     setIsDialogOpen(true)
//   }
  
//   const handleSaveBadge = (badge: BadgeItem) => {
//     if (dialogMode === "create") {
//       const newBadge = { ...badge, id: Date.now().toString() }
//       setBadges([newBadge, ...badges])
//       addToast({ title: "Badge Created", description: `${newBadge.name} has been created successfully`, type: "success" })
//     } else {
//       setBadges(badges.map((b) => (b.id === badge.id ? badge : b)))
//       addToast({ title: "Badge Updated", description: `${badge.name} has been updated successfully`, type: "success" })
//     }
//   }
  
//   const handleDeleteBadge = (id: string) => {
//     const badge = badges.find((b) => b.id === id)
//     setBadges(badges.filter((b) => b.id !== id))
//     addToast({ title: "Badge Deleted", description: `${badge?.name} has been deleted`, type: "error" })
//   }
  
//   const handleApproveBadge = (id: string) => {
//     const badge = badges.find((b) => b.id === id)
//     setBadges(badges.map((b) => (b.id === id ? { ...b, status: "Approved" as const } : b)))
//     addToast({ title: "Badge Approved", description: `${badge?.name} has been approved`, type: "success" })
//   }
  
//   const handleRejectBadge = (id: string) => {
//     const badge = badges.find((b) => b.id === id)
//     setBadges(badges.map((b) => (b.id === id ? { ...b, status: "Rejected" as const } : b)))
//     addToast({ title: "Badge Rejected", description: `${badge?.name} has been rejected`, type: "error" })
//   }

//   // Statistics
//   const stats = {
//     total: badges.length,
//     approved: badges.filter(b => b.status === "Approved").length,
//     pending: badges.filter(b => b.status === "Pending").length,
//     rejected: badges.filter(b => b.status === "Rejected").length,
//   }

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
//       <ToastContainer toasts={toasts} removeToast={removeToast} />

//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
//         {/* Header */}
//         <div className="mb-8">
//           <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
//             <div>
//               <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
//                 Badge Management
//               </h1>
//               <p className="text-gray-600 mt-2 text-lg">Create, manage, and approve achievement badges for your platform</p>
//             </div>
//             <Button onClick={handleCreateBadge} size="lg">
//               <Plus className="w-5 h-5 mr-2" />
//               Create New Badge
//             </Button>
//           </div>
//         </div>

//         {/* Statistics */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
//           <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
//             <div className="flex items-center justify-between">
//               <div>
//                 <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide">Total Badges</p>
//                 <p className="text-3xl font-bold text-gray-900 mt-2">{stats.total}</p>
//               </div>
//               <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
//                 <Award className="w-6 h-6 text-blue-600" />
//               </div>
//             </div>
//           </div>
//           <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
//             <div className="flex items-center justify-between">
//               <div>
//                 <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide">Approved</p>
//                 <p className="text-3xl font-bold text-emerald-600 mt-2">{stats.approved}</p>
//               </div>
//               <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center">
//                 <Check className="w-6 h-6 text-emerald-600" />
//               </div>
//             </div>
//           </div>
//           <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
//             <div className="flex items-center justify-between">
//               <div>
//                 <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide">Pending</p>
//                 <p className="text-3xl font-bold text-amber-600 mt-2">{stats.pending}</p>
//               </div>
//               <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center">
//                 <Trophy className="w-6 h-6 text-amber-600" />
//               </div>
//             </div>
//           </div>
//           <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
//             <div className="flex items-center justify-between">
//               <div>
//                 <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide">Rejected</p>
//                 <p className="text-3xl font-bold text-rose-600 mt-2">{stats.rejected}</p>
//               </div>
//               <div className="w-12 h-12 bg-rose-100 rounded-xl flex items-center justify-center">
//                 <X className="w-6 h-6 text-rose-600" />
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Main Table */}
//         <BadgeManagementTable
//           badges={badges}
//           onViewBadge={handleViewBadge}
//           onEditBadge={handleEditBadge}
//           onDeleteBadge={handleDeleteBadge}
//           onApproveBadge={handleApproveBadge}
//           onRejectBadge={handleRejectBadge}
//         />

//         {/* Dialog */}
//         <BadgeDialog
//           badge={selectedBadge}
//           open={isDialogOpen}
//           mode={dialogMode}
//           onClose={() => {
//             setIsDialogOpen(false)
//             setSelectedBadge(null)
//           }}
//           onSave={handleSaveBadge}
//         />
//       </div>
//     </div>
//   )
// }
  
"use client"

import { useState, ReactNode, MouseEvent, useRef, useEffect } from "react"
import Image from "next/image"
import {
  Plus,
  Award,
  Trophy,
  Check,
  X,
  Trash2,
  Filter,
  ChevronDown,
  MoreVertical,
  Search,
  ChevronLeft,
  ChevronRight,
  Eye,
  Edit,
} from "lucide-react"
import {
  useGetAllBadgesQuery,
  useCreateBadgeMutation,
  useUpdateBadgeMutation,
  useVerifyBadgeMutation,
  useRejectBadgeMutation,
  useDeleteBadgeMutation,
} from "@/lib/services/admin/badge/badge-admin-api"

interface Badge {
  id: string
  name: string
  description: string
  icon_url: string
  color?: string
  criteria?: string
  author: string
  status: "APPROVED" | "PENDING" | "REJECTED" | "Approved" | "Pending" | "Rejected"
  created_at: string
  category?: string
}

interface ButtonProps {
  onClick?: (e: MouseEvent<HTMLButtonElement>) => void
  children: ReactNode
  variant?: "primary" | "secondary" | "ghost" | "success" | "danger"
  size?: "sm" | "md" | "lg"
  disabled?: boolean
}

interface Toast {
  id: number
  title: string
  description?: string
  type: "success" | "error"
}

interface ToastContainerProps {
  toasts: Toast[]
  removeToast: (id: number) => void
}

interface BadgeDialogProps {
  badge: Badge | null
  open: boolean
  mode: "view" | "edit" | "create"
  onClose: () => void
  onSave: (badge: Badge) => void
}

interface BadgeManagementTableProps {
  badges: Badge[]
  onViewBadge: (badge: Badge) => void
  onEditBadge: (badge: Badge) => void
  onDeleteBadge: (id: string) => void
  onApproveBadge: (id: string) => void
  onRejectBadge: (id: string) => void
  searchQuery: string
  onSearchChange: (query: string) => void
  statusFilter: string
  onStatusFilterChange: (filter: string) => void
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
  itemsPerPage: number
  totalFilteredCount: number
}

interface DropdownMenuProps {
  badge: Badge
  onViewBadge: (badge: Badge) => void
  onEditBadge: (badge: Badge) => void
  onDeleteBadge: (id: string) => void
  onApproveBadge: (id: string) => void
  onRejectBadge: (id: string) => void
}

const getStatusStyle = (status: string): string => {
  switch (status) {
    case "APPROVED":
    case "Approved":
      return "bg-emerald-50 text-emerald-700 border-emerald-200"
    case "PENDING":
    case "Pending":
      return "bg-amber-50 text-amber-700 border-amber-200"
    case "REJECTED":
    case "Rejected":
      return "bg-rose-50 text-rose-700 border-rose-200"
    default:
      return "bg-gray-50 text-gray-700 border-gray-200"
  }
}

const getCategoryStyle = (category: string): string => {
  switch (category) {
    case "Achievement":
      return "bg-blue-50 text-blue-700 border-blue-200"
    case "Progress":
      return "bg-purple-50 text-purple-700 border-purple-200"
    case "Special":
      return "bg-indigo-50 text-indigo-700 border-indigo-200"
    case "Milestone":
      return "bg-green-50 text-green-700 border-green-200"
    default:
      return "bg-gray-50 text-gray-700 border-gray-200"
  }
}

const Button = ({ onClick, children, variant = "primary", size = "md", disabled = false }: ButtonProps) => {
  const baseClasses =
    "inline-flex items-center justify-center font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"

  const variantClasses = {
    primary:
      "bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-lg hover:shadow-xl focus:ring-blue-500 transform hover:-translate-y-0.5",
    secondary:
      "bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 shadow-sm hover:shadow-md focus:ring-blue-500",
    ghost: "bg-transparent hover:bg-gray-100 text-gray-600 hover:text-gray-800 focus:ring-gray-500",
    success:
      "bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white shadow-lg hover:shadow-xl focus:ring-emerald-500 transform hover:-translate-y-0.5",
    danger:
      "bg-gradient-to-r from-rose-600 to-rose-700 hover:from-rose-700 hover:to-rose-800 text-white shadow-lg hover:shadow-xl focus:ring-rose-500 transform hover:-translate-y-0.5",
  }

  const sizeClasses = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-4 py-2.5 text-sm",
    lg: "px-6 py-3 text-base",
  }

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]}`}
    >
      {children}
    </button>
  )
}

const ToastContainer = ({ toasts, removeToast }: ToastContainerProps) => {
  useEffect(() => {
    const timers = toasts.map((toast) => setTimeout(() => removeToast(toast.id), 4000))
    return () => timers.forEach(clearTimeout)
  }, [toasts, removeToast])

  return (
    <div className="fixed top-6 right-6 flex flex-col gap-3 z-50 max-w-sm">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`rounded-xl shadow-lg border p-4 transform transition-all duration-300 backdrop-blur-sm ${
            toast.type === "error"
              ? "bg-white/95 border-rose-200 text-rose-800"
              : "bg-white/95 border-emerald-200 text-emerald-800"
          }`}
        >
          <div className="flex items-center">
            <div className={`w-2 h-2 rounded-full mr-3 ${toast.type === "error" ? "bg-rose-500" : "bg-emerald-500"}`} />
            <div>
              <div className="font-semibold text-sm">{toast.title}</div>
              {toast.description && <div className="text-sm opacity-80 mt-1">{toast.description}</div>}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

const DropdownMenu = ({ badge, onViewBadge, onEditBadge, onDeleteBadge, onApproveBadge, onRejectBadge }: DropdownMenuProps) => {
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (event: Event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside)
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [isOpen])

  const handleAction = (action: () => void) => {
    action()
    setIsOpen(false)
  }

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        title="More options"
      >
        <MoreVertical className="w-4 h-4 text-gray-600" />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl border border-gray-200 z-50 overflow-hidden">
          <div className="py-1">
            <button
              onClick={() => handleAction(() => onViewBadge(badge))}
              className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2 transition-colors"
            >
              <Eye className="w-4 h-4" />
              View Details
            </button>
            {/* <button
              onClick={() => handleAction(() => onEditBadge(badge))}
              className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2 transition-colors"
            >
              <Edit className="w-4 h-4" />
              Edit Badge
            </button> */}

            {(badge.status === "PENDING" || badge.status === "REJECTED" || badge.status === "Rejected" || badge.status === "Pending") && (
              <>
                <div className="border-t border-gray-100 my-1"></div>
                <button
                  onClick={() => handleAction(() => onApproveBadge(badge.id))}
                  className="w-full px-4 py-2 text-left text-sm text-emerald-700 hover:bg-emerald-50 flex items-center gap-2 transition-colors"
                >
                  <Check className="w-4 h-4" />
                  Approve
                </button>
              </>
            )}

            {(badge.status === "PENDING" || badge.status === "APPROVED" || badge.status === "Approved" || badge.status === "Pending") && (
              <button
                onClick={() => handleAction(() => onRejectBadge(badge.id))}
                className="w-full px-4 py-2 text-left text-sm text-amber-700 hover:bg-amber-50 flex items-center gap-2 transition-colors"
              >
                <X className="w-4 h-4" />
                Reject
              </button>
            )}

            <div className="border-t border-gray-100 my-1"></div>
            {/* <button
              onClick={() => handleAction(() => onDeleteBadge(badge.id))}
              className="w-full px-4 py-2 text-left text-sm text-rose-700 hover:bg-rose-50 flex items-center gap-2 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
              Delete
            </button> */}
          </div>
        </div>
      )}
    </div>
  )
}

const BadgeDialog = ({ badge, open, mode, onClose, onSave }: BadgeDialogProps) => {
  const [formData, setFormData] = useState<Badge>(
    badge || {
      id: "",
      name: "",
      description: "",
      icon_url: "",
      color: "#3b82f6",
      criteria: "",
      author: "",
      status: "PENDING",
      created_at: new Date().toISOString(),
      category: "Achievement",
    }
  )

  useEffect(() => {
    if (badge) {
      setFormData(badge)
    }
  }, [badge])

  if (!open) return null

  const isView = mode === "view"

  const handleChange = (key: keyof Badge, value: string) => {
    setFormData({ ...formData, [key]: value })
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden">
        <div className="px-6 py-5 border-b border-gray-100 bg-gradient-to-r from-gray-50 to-white">
          <h2 className="text-xl font-bold text-gray-900 capitalize flex items-center gap-3">
            {formData.icon_url && (
              <div className="w-8 h-8 rounded-lg flex items-center justify-center overflow-hidden bg-gray-100 flex-shrink-0">
                <Image
                  src={formData.icon_url}
                  alt={formData.name}
                  width={32}
                  height={32}
                  className="w-full h-full object-cover"
                  unoptimized
                />
              </div>
            )}
            {mode === "create" ? "Create New Badge" : mode === "edit" ? "Edit Badge" : formData.name}
          </h2>
        </div>

        <div className="p-6 overflow-y-auto max-h-[calc(90vh-140px)]">
          {isView ? (
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                {formData.icon_url && (
                  <div className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg overflow-hidden bg-gray-100 flex-shrink-0">
                    <Image
                      src={formData.icon_url}
                      alt={formData.name}
                      width={64}
                      height={64}
                      className="w-full h-full object-cover"
                      unoptimized
                    />
                  </div>
                )}
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">{formData.name}</h3>
                  <div className="flex gap-2 mt-2">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusStyle(formData.status)}`}
                    >
                      {formData.status}
                    </span>
                    {formData.category && (
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold border ${getCategoryStyle(formData.category)}`}
                      >
                        {formData.category}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Description</label>
                  <p className="text-gray-600 bg-gray-50 p-4 rounded-lg border">{formData.description}</p>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Author</label>
                  <p className="text-gray-600 bg-gray-50 p-4 rounded-lg border">{formData.author}</p>
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Created Date</label>
                <p className="text-gray-600 bg-gray-50 p-4 rounded-lg border">
                  {new Date(formData.created_at).toLocaleDateString()}
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Badge Name</label>
                  <input
                    type="text"
                    placeholder="Enter badge name"
                    value={formData.name}
                    onChange={(e) => handleChange("name", e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Icon URL</label>
                  <input
                    type="text"
                    placeholder="Enter icon URL"
                    value={formData.icon_url}
                    onChange={(e) => handleChange("icon_url", e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                  />
                </div>
              </div>

              {formData.icon_url && (
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Icon Preview</label>
                  <div className="w-20 h-20 rounded-xl flex items-center justify-center shadow-lg overflow-hidden bg-gray-100 border-2 border-gray-200">
                    <Image
                      src={formData.icon_url}
                      alt="Preview"
                      width={80}
                      height={80}
                      className="w-full h-full object-cover"
                      unoptimized
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Description</label>
                <textarea
                  placeholder="Brief description of the badge"
                  value={formData.description}
                  onChange={(e) => handleChange("description", e.target.value)}
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all resize-none"
                />
              </div>
            </div>
          )}
        </div>

        <div className="px-6 py-4 border-t border-gray-100 bg-gradient-to-r from-gray-50 to-white flex justify-end gap-3">
          <Button onClick={onClose} variant="secondary">
            {isView ? "Close" : "Cancel"}
          </Button>
          {!isView && (
            <Button
              onClick={() => {
                onSave(formData)
                onClose()
              }}
              variant="primary"
            >
              {mode === "create" ? "Create Badge" : "Save Changes"}
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}

const BadgeManagementTable = ({
  badges,
  onViewBadge,
  onEditBadge,
  onDeleteBadge,
  onApproveBadge,
  onRejectBadge,
  searchQuery,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  currentPage,
  totalPages,
  onPageChange,
  itemsPerPage,
  totalFilteredCount,
}: BadgeManagementTableProps) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
      <div className="px-6 py-5 border-b border-gray-100 bg-gradient-to-r from-gray-50 to-white">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <h3 className="text-lg font-bold text-gray-900">All Badges</h3>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
            <div className="relative flex-1 sm:flex-initial">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                placeholder="Search badges..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full sm:w-64 pl-10 pr-4 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div className="flex items-center gap-3">
              <Filter className="w-4 h-4 text-gray-500" />
              <div className="relative">
                <select
                  value={statusFilter}
                  onChange={(e) => onStatusFilterChange(e.target.value)}
                  className="appearance-none px-4 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 pr-8 bg-white"
                >
                  <option value="all">All Status</option>
                  <option value="pending">Pending</option>
                  <option value="approved">Approved</option>
                  <option value="rejected">Rejected</option>
                </select>
                <ChevronDown className="w-4 h-4 text-gray-400 absolute right-2 top-1/2 transform -translate-y-1/2 pointer-events-none" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <div className="max-h-[600px] overflow-y-auto">
          <table className="w-full">
            <thead className="bg-gradient-to-r from-gray-50 to-gray-100 border-b border-gray-200 sticky top-0 z-10">
              <tr>
                <th className="text-left py-4 px-6 text-xs font-bold text-gray-700 uppercase tracking-wider">Badge</th>
                <th className="text-left py-4 px-4 text-xs font-bold text-gray-700 uppercase tracking-wider">Author</th>
                <th className="text-left py-4 px-4 text-xs font-bold text-gray-700 uppercase tracking-wider">Status</th>
                <th className="text-left py-4 px-4 text-xs font-bold text-gray-700 uppercase tracking-wider">Created</th>
                <th className="text-center py-4 px-6 text-xs font-bold text-gray-700 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {badges.map((badge: Badge) => {
                return (
                  <tr key={badge.id} className="hover:bg-gray-50 transition-colors">
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl flex items-center justify-center shadow-sm flex-shrink-0 overflow-hidden bg-gray-100">
                          {badge.icon_url ? (
                            <Image
                              src={badge.icon_url}
                              alt={badge.name}
                              width={48}
                              height={48}
                              className="w-full h-full object-cover"
                              unoptimized
                            />
                          ) : (
                            <Award className="w-6 h-6 text-gray-400" />
                          )}
                        </div>
                        <div className="min-w-0">
                          <div className="font-bold text-gray-900 text-sm">{badge.name}</div>
                          <div className="text-gray-500 text-xs truncate max-w-xs">{badge.description}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-sm font-medium text-gray-600">{badge.author}</td>
                    <td className="py-4 px-4">
                      <span
                        className={`px-3 py-1.5 rounded-full text-xs font-semibold border inline-block ${getStatusStyle(badge.status)}`}
                      >
                        {badge.status}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-sm font-medium text-gray-600 whitespace-nowrap">
                      {new Date(badge.created_at).toLocaleDateString()}
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center justify-center">
                        <DropdownMenu
                          badge={badge}
                          onViewBadge={onViewBadge}
                          onEditBadge={onEditBadge}
                          onDeleteBadge={onDeleteBadge}
                          onApproveBadge={onApproveBadge}
                          onRejectBadge={onRejectBadge}
                        />
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      {badges.length === 0 && (
        <div className="text-center py-16">
          <Award className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500 text-lg font-medium">No badges found matching your filter</p>
          <p className="text-gray-400 text-sm mt-2">Try adjusting your filter criteria</p>
        </div>
      )}

      {badges.length > 0 && (
        <div className="px-6 py-4 border-t border-gray-100 bg-gradient-to-r from-gray-50 to-white">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-sm text-gray-600">
              Showing {((currentPage - 1) * itemsPerPage) + 1} to {Math.min(currentPage * itemsPerPage, totalFilteredCount)} of{" "}
              {totalFilteredCount} badges
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="p-2 rounded-lg border border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <div className="flex gap-1">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    onClick={() => onPageChange(page)}
                    className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                      page === currentPage
                        ? "bg-blue-600 text-white"
                        : "border border-gray-300 hover:bg-gray-50 text-gray-700"
                    }`}
                  >
                    {page}
                  </button>
                ))}
              </div>
              <button
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="p-2 rounded-lg border border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default function BadgeManagementPage() {
  const { data: badges = [], isLoading, error } = useGetAllBadgesQuery({})
  const [createBadge] = useCreateBadgeMutation()
  const [updateBadge] = useUpdateBadgeMutation()
  const [verifyBadge] = useVerifyBadgeMutation()
  const [rejectBadge] = useRejectBadgeMutation()
  const [deleteBadge] = useDeleteBadgeMutation()

  const [selectedBadge, setSelectedBadge] = useState<Badge | null>(null)
  const [dialogMode, setDialogMode] = useState<"view" | "edit" | "create">("view")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [toasts, setToasts] = useState<Toast[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 10

  const addToast = (toast: Omit<Toast, "id">) => {
    const id = Date.now()
    setToasts((prev) => [...prev, { ...toast, id }])
    setTimeout(() => removeToast(id), 4000)
  }

  const removeToast = (id: number) => setToasts((prev) => prev.filter((t) => t.id !== id))

  const handleViewBadge = (badge: Badge) => {
    setSelectedBadge(badge)
    setDialogMode("view")
    setIsDialogOpen(true)
  }

  const handleEditBadge = (badge: Badge) => {
    setSelectedBadge(badge)
    setDialogMode("edit")
    setIsDialogOpen(true)
  }

  const handleCreateBadge = () => {
    setSelectedBadge(null)
    setDialogMode("create")
    setIsDialogOpen(true)
  }

  const handleSaveBadge = async (badge: Badge) => {
    try {
      if (dialogMode === "create") {
        await createBadge({
          name: badge.name,
          description: badge.description,
          icon_url: badge.icon_url,
        }).unwrap()
        addToast({
          title: "Badge Created",
          description: `${badge.name} has been created successfully`,
          type: "success",
        })
      } else {
        await updateBadge({
          id: badge.id,
          name: badge.name,
          description: badge.description,
          icon_url: badge.icon_url,
        }).unwrap()
        addToast({
          title: "Badge Updated",
          description: `${badge.name} has been updated successfully`,
          type: "success",
        })
      }
    } catch {
      addToast({ title: "Error", description: "Failed to save badge", type: "error" })
    }
  }

  const handleDeleteBadge = async (id: string) => {
    const badge = badges.find((b: Badge) => b.id === id)
    try {
      await deleteBadge(id).unwrap()
      addToast({ title: "Badge Deleted", description: `${badge?.name} has been deleted`, type: "error" })
    } catch {
      addToast({ title: "Error", description: "Failed to delete badge", type: "error" })
    }
  }

  const handleApproveBadge = async (id: string) => {
    const badge = badges.find((b: Badge) => b.id === id)
    try {
      await verifyBadge({ id, verified: true }).unwrap()
      addToast({ title: "Badge Approved", description: `${badge?.name} has been approved`, type: "success" })
    } catch {
      addToast({ title: "Error", description: "Failed to approve badge", type: "error" })
    }
  }

  const handleRejectBadge = async (id: string) => {
    const badge = badges.find((b: Badge) => b.id === id)
    try {
      await rejectBadge(id).unwrap()
      addToast({ title: "Badge Rejected", description: `${badge?.name} has been rejected`, type: "error" })
    } catch {
      addToast({ title: "Error", description: "Failed to reject badge", type: "error" })
    }
  }

  // Combined filtering logic
  const filteredBadges = badges.filter((badge: Badge) => {
    const matchesSearch = 
      badge.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      badge.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      badge.author.toLowerCase().includes(searchQuery.toLowerCase())
    
    const matchesStatus = 
      statusFilter === "all" || 
      badge.status.toLowerCase() === statusFilter.toLowerCase()
    
    return matchesSearch && matchesStatus
  })

  // Pagination logic
  const totalPages = Math.ceil(filteredBadges.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const paginatedBadges = filteredBadges.slice(startIndex, endIndex)

  // Reset to page 1 when filters change
  const handleSearchChange = (query: string) => {
    setSearchQuery(query)
    setCurrentPage(1)
  }

  const handleStatusFilterChange = (filter: string) => {
    setStatusFilter(filter)
    setCurrentPage(1)
  }

  const stats = {
    total: badges.length,
    approved: badges.filter((b: Badge) => b.status === "APPROVED" || b.status === "Approved").length,
    pending: badges.filter((b: Badge) => b.status === "PENDING" || b.status === "Pending").length,
    rejected: badges.filter((b: Badge) => b.status === "REJECTED" || b.status === "Rejected").length,
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg">Loading badges...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <X className="w-16 h-16 text-rose-500 mx-auto mb-4" />
          <p className="text-gray-900 text-xl font-bold mb-2">Failed to load badges</p>
          <p className="text-gray-600">Please check your connection and try again</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
      <ToastContainer toasts={toasts} removeToast={removeToast} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
                Badge Management
              </h1>
              <p className="text-gray-600 mt-2 text-lg">
                Create, manage, and approve achievement badges for your platform
              </p>
            </div>
            {/* <Button onClick={handleCreateBadge} size="lg">
              <Plus className="w-5 h-5 mr-2" />
              Create New Badge
            </Button> */}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide">Total Badges</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{stats.total}</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <Award className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide">Approved</p>
                <p className="text-3xl font-bold text-emerald-600 mt-2">{stats.approved}</p>
              </div>
              <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center">
                <Check className="w-6 h-6 text-emerald-600" />
              </div>
            </div>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide">Pending</p>
                <p className="text-3xl font-bold text-amber-600 mt-2">{stats.pending}</p>
              </div>
              <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center">
                <Trophy className="w-6 h-6 text-amber-600" />
              </div>
            </div>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide">Rejected</p>
                <p className="text-3xl font-bold text-rose-600 mt-2">{stats.rejected}</p>
              </div>
              <div className="w-12 h-12 bg-rose-100 rounded-xl flex items-center justify-center">
                <X className="w-6 h-6 text-rose-600" />
              </div>
            </div>
          </div>
        </div>

        <BadgeManagementTable
          badges={paginatedBadges}
          onViewBadge={handleViewBadge}
          onEditBadge={handleEditBadge}
          onDeleteBadge={handleDeleteBadge}
          onApproveBadge={handleApproveBadge}
          onRejectBadge={handleRejectBadge}
          searchQuery={searchQuery}
          onSearchChange={handleSearchChange}
          statusFilter={statusFilter}
          onStatusFilterChange={handleStatusFilterChange}
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
          itemsPerPage={itemsPerPage}
          totalFilteredCount={filteredBadges.length}
        />

        <BadgeDialog
          badge={selectedBadge}
          open={isDialogOpen}
          mode={dialogMode}
          onClose={() => {
            setIsDialogOpen(false)
            setSelectedBadge(null)
          }}
          onSave={handleSaveBadge}
        />
      </div>
    </div>
  )
}