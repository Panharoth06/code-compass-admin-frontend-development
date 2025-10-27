// "use client"

// import { useState, useEffect } from "react"

// interface PackageItem {
//   id: string
//   name: string
//   description: string
//   difficulty: "Beginner" | "Intermediate" | "Advanced"
//   category: string
//   creator: string
//   status: "Pending" | "Approved" | "Rejected"
//   createdDate: string
//   problemCount: number
//   problems: string[]
// }

// const mockPackages: PackageItem[] = [
//   {
//     id: "1",
//     name: "Array Fundamentals",
//     description: "Master the basics of array manipulation and common algorithms",
//     difficulty: "Beginner",
//     category: "Data Structures",
//     creator: "alex_thunder",
//     status: "Approved",
//     createdDate: "2024-02-15",
//     problemCount: 5,
//     problems: ["Two Sum Problem", "Maximum Subarray Sum", "Array Rotation", "Find Duplicates", "Merge Arrays"],
//   },
//   {
//     id: "2",
//     name: "Tree Algorithms",
//     description: "Comprehensive guide to binary trees, BSTs, and tree traversal techniques",
//     difficulty: "Intermediate",
//     category: "Algorithms",
//     creator: "sarah_dev",
//     status: "Pending",
//     createdDate: "2024-03-01",
//     problemCount: 8,
//     problems: [
//       "Binary Tree Traversal",
//       "Binary Search Tree",
//       "Tree Height Calculation",
//       "Lowest Common Ancestor",
//       "Tree Serialization",
//       "Path Sum Problems",
//       "Tree Validation",
//       "Tree Construction",
//     ],
//   },
//   {
//     id: "3",
//     name: "Dynamic Programming Mastery",
//     description: "Advanced dynamic programming patterns and optimization techniques",
//     difficulty: "Advanced",
//     category: "Algorithms",
//     creator: "mike_algo",
//     status: "Approved",
//     createdDate: "2024-02-28",
//     problemCount: 12,
//     problems: [
//       "Fibonacci Sequence",
//       "Longest Common Subsequence",
//       "Knapsack Problem",
//       "Edit Distance",
//       "Coin Change",
//       "House Robber",
//       "Palindrome Partitioning",
//       "Word Break",
//       "Maximum Product Subarray",
//       "Unique Paths",
//       "Jump Game",
//       "Stock Trading",
//     ],
//   },
//   {
//     id: "4",
//     name: "Graph Theory Basics",
//     description: "Introduction to graph algorithms and traversal methods",
//     difficulty: "Intermediate",
//     category: "Graph Theory",
//     creator: "jenny_graph",
//     status: "Pending",
//     createdDate: "2024-03-05",
//     problemCount: 6,
//     problems: [
//       "Graph Shortest Path",
//       "DFS Implementation",
//       "BFS Implementation",
//       "Cycle Detection",
//       "Topological Sort",
//       "Connected Components",
//     ],
//   },
//   {
//     id: "5",
//     name: "String Processing",
//     description: "String manipulation algorithms and pattern matching",
//     difficulty: "Beginner",
//     category: "String Algorithms",
//     creator: "tom_string",
//     status: "Rejected",
//     createdDate: "2024-03-03",
//     problemCount: 4,
//     problems: ["String Palindrome Check", "Anagram Detection", "String Rotation", "Pattern Matching"],
//   },
// ]

// // Custom Toast Hook (simplified)
// function useToast() {
//   const [toasts, setToasts] = useState<Array<{id: string, title: string, description: string, variant?: string}>>([])

//   const toast = ({ title, description, variant }: { title: string, description: string, variant?: string }) => {
//     const id = Math.random().toString(36).substr(2, 9)
//     setToasts(prev => [...prev, { id, title, description, variant }])
//     setTimeout(() => {
//       setToasts(prev => prev.filter(t => t.id !== id))
//     }, 3000)
//   }

//   return { toast, toasts }
// }

// // Modern Toast Component with animations
// function ToastContainer({ toasts }: { toasts: Array<{id: string, title: string, description: string, variant?: string}> }) {
//   if (toasts.length === 0) return null

//   return (
//     <div className="fixed top-6 right-6 z-50 space-y-3">
//       {toasts.map(toast => (
//         <div
//           key={toast.id}
//           className={`p-4 rounded-xl shadow-lg backdrop-blur-sm border max-w-sm transform transition-all duration-300 ease-out animate-in slide-in-from-right ${
//             toast.variant === 'destructive' 
//               ? 'bg-red-50/90 border-red-200/60 text-red-900' 
//               : 'bg-green-50/90 border-green-200/60 text-green-900'
//           }`}
//         >
//           <div className="font-semibold text-sm">{toast.title}</div>
//           <div className="text-xs opacity-80 mt-1">{toast.description}</div>
//         </div>
//       ))}
//     </div>
//   )
// }

// // Modern Icons
// function PlusIcon() {
//   return (
//     <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
//     </svg>
//   )
// }

// function MoreOptionsIcon() {
//   return (
//     <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
//     </svg>
//   )
// }

// function EyeIcon() {
//   return (
//     <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
//       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
//     </svg>
//   )
// }

// // Modern Dropdown Menu Component
// function DropdownMenu({
//   trigger,
//   children,
//   open,
//   onOpenChange,
// }: {
//   trigger: React.ReactNode
//   children: React.ReactNode
//   open: boolean
//   onOpenChange: (open: boolean) => void
// }) {
//   return (
//     <div className="relative">
//       <div onClick={() => onOpenChange(!open)} className="cursor-pointer">
//         {trigger}
//       </div>
//       {open && (
//         <>
//           <div 
//             className="fixed inset-0 z-10" 
//             onClick={() => onOpenChange(false)}
//           />
//           <div className="absolute right-0 mt-2 w-52 bg-white/95 backdrop-blur-xl rounded-xl shadow-xl border border-gray-200/60 z-20 py-2 overflow-hidden">
//             {children}
//           </div>
//         </>
//       )}
//     </div>
//   )
// }

// // Modern Dropdown Menu Item Component
// function DropdownMenuItem({
//   children,
//   onClick,
//   className = "",
//   icon,
// }: {
//   children: React.ReactNode
//   onClick: () => void
//   className?: string
//   icon?: React.ReactNode
// }) {
//   return (
//     <button
//       onClick={onClick}
//       className={`w-full text-left px-4 py-3 text-sm hover:bg-gray-50/80 transition-all duration-200 flex items-center gap-3 ${className}`}
//     >
//       {icon && <span className="text-gray-500">{icon}</span>}
//       {children}
//     </button>
//   )
// }

// // Modern Button Component
// function Button({ 
//   children, 
//   onClick, 
//   className = "", 
//   variant = "default" 
// }: { 
//   children: React.ReactNode
//   onClick?: () => void
//   className?: string
//   variant?: "default" | "primary" | "ghost"
// }) {
//   const baseClasses = "inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2"
  
//   let variantClasses = ""
//   if (variant === "primary") {
//     variantClasses = "bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-lg hover:shadow-xl focus:ring-blue-500 transform hover:scale-[1.02]"
//   } else if (variant === "ghost") {
//     variantClasses = "bg-white/80 hover:bg-gray-50 text-gray-700 border border-gray-200/60 backdrop-blur-sm hover:border-gray-300/60"
//   } else {
//     variantClasses = "bg-white/90 hover:bg-gray-50 text-gray-700 border border-gray-200/60 backdrop-blur-sm hover:border-gray-300/60 shadow-sm"
//   }

//   return (
//     <button
//       onClick={onClick}
//       className={`${baseClasses} ${variantClasses} ${className}`}
//     >
//       {children}
//     </button>
//   )
// }

// // Modern Badge Component
// function Badge({ 
//   children, 
//   variant 
// }: { 
//   children: React.ReactNode
//   variant?: "default" | "secondary" | "destructive" | "success"
// }) {
//   let classes = ""
//   if (variant === "secondary") {
//     classes = "bg-blue-100/80 text-blue-800 border border-blue-200/60"
//   } else if (variant === "destructive") {
//     classes = "bg-red-100/80 text-red-800 border border-red-200/60"
//   } else if (variant === "success") {
//     classes = "bg-green-100/80 text-green-800 border border-green-200/60"
//   } else {
//     classes = "bg-gray-100/80 text-gray-800 border border-gray-200/60"
//   }
  
//   return (
//     <span className={`px-3 py-1 rounded-full text-xs font-medium backdrop-blur-sm ${classes}`}>
//       {children}
//     </span>
//   )
// }

// // Modern Table Components
// function Table({ children }: { children: React.ReactNode }) {
//   return (
//     <div className="overflow-hidden">
//       <table className="w-full">{children}</table>
//     </div>
//   )
// }

// function TableHead({ children }: { children: React.ReactNode }) {
//   return (
//     <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider bg-gray-50/80 backdrop-blur-sm">
//       {children}
//     </th>
//   )
// }

// function TableRow({ children }: { children: React.ReactNode }) {
//   return (
//     <tr className="hover:bg-gray-50/50 transition-colors duration-200 border-b border-gray-100/60">
//       {children}
//     </tr>
//   )
// }

// function TableCell({ children }: { children: React.ReactNode }) {
//   return (
//     <td className="px-6 py-4 text-sm text-gray-900">
//       {children}
//     </td>
//   )
// }

// // Modern Package Dialog
// function PackageDialog({
//   packageItem,
//   open,
//   onClose,
//   onSave,
//   mode,
// }: {
//   packageItem: PackageItem | null
//   open: boolean
//   onClose: () => void
//   onSave: (pkg: PackageItem) => void
//   mode: "view" | "edit" | "create"
// }) {
//   const [formPackage, setFormPackage] = useState<PackageItem | null>(packageItem)

//   useEffect(() => {
//     setFormPackage(packageItem)
//   }, [packageItem])

//   if (!open) return null
//   const isView = mode === "view"

//   const defaultPackage: PackageItem = {
//     id: "",
//     name: "",
//     description: "",
//     difficulty: "Beginner",
//     category: "",
//     creator: "current_user",
//     status: "Pending",
//     createdDate: new Date().toISOString().split('T')[0],
//     problemCount: 0,
//     problems: []
//   }

//   const currentPackage = formPackage || defaultPackage

//   return (
//     <div className="fixed inset-0 flex items-center justify-center bg-black/20 backdrop-blur-sm z-50">
//       <div className="bg-white/95 backdrop-blur-xl p-8 rounded-2xl w-[500px] max-h-[90vh] overflow-y-auto shadow-2xl border border-gray-200/60">
//         <h3 className="text-2xl font-bold mb-6 bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
//           {mode === "create" ? "Create Package" : mode === "edit" ? "Edit Package" : "View Package"}
//         </h3>
//         <div className="space-y-5">
//           <div>
//             <label className="block text-sm font-semibold mb-2 text-gray-700">Package Name</label>
//             <input
//               value={currentPackage.name}
//               disabled={isView}
//               onChange={(e) => setFormPackage({ ...currentPackage, name: e.target.value })}
//               className="w-full px-4 py-3 rounded-xl border border-gray-200/60 bg-white/80 backdrop-blur-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/60 transition-all duration-200"
//               placeholder="Enter package name..."
//             />
//           </div>
//           <div>
//             <label className="block text-sm font-semibold mb-2 text-gray-700">Description</label>
//             <textarea
//               value={currentPackage.description}
//               disabled={isView}
//               onChange={(e) => setFormPackage({ ...currentPackage, description: e.target.value })}
//               className="w-full px-4 py-3 rounded-xl border border-gray-200/60 bg-white/80 backdrop-blur-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/60 transition-all duration-200 resize-none"
//               rows={3}
//               placeholder="Describe the package content..."
//             />
//           </div>
//           <div className="grid grid-cols-2 gap-4">
//             <div>
//               <label className="block text-sm font-semibold mb-2 text-gray-700">Difficulty</label>
//               <select
//                 value={currentPackage.difficulty}
//                 disabled={isView}
//                 onChange={(e) => setFormPackage({ ...currentPackage, difficulty: e.target.value as PackageItem['difficulty'] })}
//                 className="w-full px-4 py-3 rounded-xl border border-gray-200/60 bg-white/80 backdrop-blur-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/60 transition-all duration-200"
//               >
//                 <option value="Beginner">Beginner</option>
//                 <option value="Intermediate">Intermediate</option>
//                 <option value="Advanced">Advanced</option>
//               </select>
//             </div>
//             <div>
//               <label className="block text-sm font-semibold mb-2 text-gray-700">Category</label>
//               <input
//                 value={currentPackage.category}
//                 disabled={isView}
//                 onChange={(e) => setFormPackage({ ...currentPackage, category: e.target.value })}
//                 className="w-full px-4 py-3 rounded-xl border border-gray-200/60 bg-white/80 backdrop-blur-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/60 transition-all duration-200"
//                 placeholder="e.g., Data Structures"
//               />
//             </div>
//           </div>
//           <div className="grid grid-cols-2 gap-4">
//             <div>
//               <label className="block text-sm font-semibold mb-2 text-gray-700">Creator</label>
//               <input 
//                 value={currentPackage.creator} 
//                 disabled 
//                 className="w-full px-4 py-3 rounded-xl border border-gray-200/60 bg-gray-50/80 text-gray-500" 
//               />
//             </div>
//             <div>
//               <label className="block text-sm font-semibold mb-2 text-gray-700">Status</label>
//               <select
//                 value={currentPackage.status}
//                 disabled={isView}
//                 onChange={(e) => setFormPackage({ ...currentPackage, status: e.target.value as PackageItem['status'] })}
//                 className="w-full px-4 py-3 rounded-xl border border-gray-200/60 bg-white/80 backdrop-blur-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/60 transition-all duration-200"
//               >
//                 <option value="Pending">Pending</option>
//                 <option value="Approved">Approved</option>
//                 <option value="Rejected">Rejected</option>
//               </select>
//             </div>
//           </div>
//         </div>
//         <div className="mt-8 flex justify-end gap-3">
//           <Button onClick={onClose} variant="ghost">
//             Cancel
//           </Button>
//           {!isView && (
//             <Button
//               onClick={() => {
//                 onSave(currentPackage)
//                 onClose()
//               }}
//               variant="primary"
//             >
//               {mode === "create" ? "Create Package" : "Save Changes"}
//             </Button>
//           )}
//         </div>
//       </div>
//     </div>
//   )
// }

// // Modern Manage Problems Dialog
// function ManageProblemsDialog({
//   packageItem,
//   open,
//   onClose,
//   onSave,
// }: {
//   packageItem: PackageItem | null
//   open: boolean
//   onClose: () => void
//   onSave: (packageId: string, problems: string[]) => void
// }) {
//   const [problems, setProblems] = useState<string[]>(packageItem?.problems || [])

//   useEffect(() => {
//     setProblems(packageItem?.problems || [])
//   }, [packageItem])

//   if (!open || !packageItem) return null

//   return (
//     <div className="fixed inset-0 flex items-center justify-center bg-black/20 backdrop-blur-sm z-50">
//       <div className="bg-white/95 backdrop-blur-xl p-8 rounded-2xl w-[500px] max-h-[90vh] overflow-y-auto shadow-2xl border border-gray-200/60">
//         <h3 className="text-2xl font-bold mb-6 bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
//           Manage Problems
//         </h3>
//         <div className="mb-4">
//           <div className="text-sm text-gray-600 mb-1">Package: <span className="font-semibold text-gray-900">{packageItem.name}</span></div>
//         </div>
//         <div className="space-y-4">
//           <div>
//             <label className="block text-sm font-semibold mb-2 text-gray-700">Problems (one per line)</label>
//             <textarea
//               value={problems.join("\n")}
//               onChange={(e) => setProblems(e.target.value.split("\n").map((t) => t.trim()).filter(t => t.length > 0))}
//               className="w-full px-4 py-3 rounded-xl border border-gray-200/60 bg-white/80 backdrop-blur-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/60 transition-all duration-200 resize-none h-80 font-mono text-sm"
//               placeholder="Two Sum Problem&#10;Maximum Subarray Sum&#10;Array Rotation&#10;..."
//             />
//             <div className="mt-2 flex items-center justify-between">
//               <p className="text-sm text-gray-500">Enter each problem on a new line</p>
//               <div className="flex items-center gap-2">
//                 <div className="h-2 w-2 bg-green-500 rounded-full"></div>
//                 <p className="text-sm font-medium text-gray-700">{problems.length} problems</p>
//               </div>
//             </div>
//           </div>
//         </div>
//         <div className="mt-8 flex justify-end gap-3">
//           <Button onClick={onClose} variant="ghost">
//             Cancel
//           </Button>
//           <Button
//             onClick={() => {
//               onSave(packageItem.id, problems)
//               onClose()
//             }}
//             variant="primary"
//           >
//             Save Problems
//           </Button>
//         </div>
//       </div>
//     </div>
//   )
// }

// // Modern Package Management Table
// function PackageManagementTable({
//   packages,
//   onViewPackage,
//   onEditPackage,
//   onDeletePackage,
//   onApprovePackage,
//   onRejectPackage,
//   onManageProblems,
// }: {
//   packages: PackageItem[]
//   onViewPackage: (pkg: PackageItem) => void
//   onEditPackage: (pkg: PackageItem) => void
//   onDeletePackage: (id: string) => void
//   onApprovePackage: (id: string) => void
//   onRejectPackage: (id: string) => void
//   onManageProblems: (pkg: PackageItem) => void
// }) {
//   const [openDropdowns, setOpenDropdowns] = useState<Record<string, boolean>>({})

//   const toggleDropdown = (packageId: string) => {
//     setOpenDropdowns(prev => ({
//       ...prev,
//       [packageId]: !prev[packageId]
//     }))
//   }

//   const closeDropdown = (packageId: string) => {
//     setOpenDropdowns(prev => ({
//       ...prev,
//       [packageId]: false
//     }))
//   }

//   return (
//     <div className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-xl border border-gray-200/60 overflow-hidden">
//       <Table>
//         <thead>
//           <TableRow>
//             <TableHead>Package</TableHead>
//             <TableHead>Difficulty</TableHead>
//             <TableHead>Status</TableHead>
//             <TableHead>Problems</TableHead>
//             <TableHead>Actions</TableHead>
//           </TableRow>
//         </thead>
//         <tbody>
//           {packages.map((pkg) => (
//             <TableRow key={pkg.id}>
//               <TableCell>
//                 <div className="space-y-1">
//                   <div className="font-semibold text-gray-900">{pkg.name}</div>
//                   <div className="text-xs text-gray-500 font-medium px-2 py-1 bg-gray-100/60 rounded-lg inline-block">
//                     {pkg.category}
//                   </div>
//                 </div>
//               </TableCell>
//               <TableCell>
//                 <Badge
//                   variant={pkg.difficulty === "Beginner" ? "default" : pkg.difficulty === "Intermediate" ? "secondary" : "destructive"}
//                 >
//                   {pkg.difficulty}
//                 </Badge>
//               </TableCell>
//               <TableCell>
//                 <Badge
//                   variant={pkg.status === "Pending" ? "secondary" : pkg.status === "Approved" ? "success" : "destructive"}
//                 >
//                   {pkg.status}
//                 </Badge>
//               </TableCell>
//               <TableCell>
//                 <div className="flex items-center gap-2">
//                   <div className="h-2 w-2 bg-blue-500 rounded-full"></div>
//                   <span className="font-medium">{pkg.problemCount}</span>
//                 </div>
//               </TableCell>
//               <TableCell>
//                 <div className="flex items-center gap-2">
//                   <Button onClick={() => onViewPackage(pkg)} variant="ghost" className="px-3 py-2">
//                     <EyeIcon />
//                     View
//                   </Button>
//                   <DropdownMenu
//                     trigger={
//                       <Button variant="ghost" className="px-3 py-2">
//                         <MoreOptionsIcon />
//                       </Button>
//                     }
//                     open={openDropdowns[pkg.id] || false}
//                     onOpenChange={(open) => open ? toggleDropdown(pkg.id) : closeDropdown(pkg.id)}
//                   >
//                     <DropdownMenuItem 
//                       onClick={() => {
//                         onEditPackage(pkg)
//                         closeDropdown(pkg.id)
//                       }}
//                       icon={
//                         <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
//                         </svg>
//                       }
//                     >
//                       Edit Package
//                     </DropdownMenuItem>
                    
//                     <DropdownMenuItem 
//                       onClick={() => {
//                         onManageProblems(pkg)
//                         closeDropdown(pkg.id)
//                       }}
//                       icon={
//                         <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
//                         </svg>
//                       }
//                     >
//                       Manage Problems
//                     </DropdownMenuItem>
                    
//                     {pkg.status === "Pending" && (
//                       <>
//                         <DropdownMenuItem 
//                           onClick={() => {
//                             onApprovePackage(pkg.id)
//                             closeDropdown(pkg.id)
//                           }}
//                           className="text-green-700"
//                           icon={
//                             <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
//                             </svg>
//                           }
//                         >
//                           Approve Package
//                         </DropdownMenuItem>
                        
//                         <DropdownMenuItem 
//                           onClick={() => {
//                             onRejectPackage(pkg.id)
//                             closeDropdown(pkg.id)
//                           }}
//                           className="text-red-700"
//                           icon={
//                             <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//                             </svg>
//                           }
//                         >
//                           Reject Package
//                         </DropdownMenuItem>
//                       </>
//                     )}
                    
//                     <div className="my-1 h-px bg-gray-200/60"></div>
//                     <DropdownMenuItem 
//                       onClick={() => {
//                         onDeletePackage(pkg.id)
//                         closeDropdown(pkg.id)
//                       }}
//                       className="text-red-700"
//                       icon={
//                         <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
//                         </svg>
//                       }
//                     >
//                       Delete Package
//                     </DropdownMenuItem>
//                   </DropdownMenu>
//                 </div>
//               </TableCell>
//             </TableRow>
//           ))}
//         </tbody>
//       </Table>
//     </div>
//   )
// }

// // Modern Main Page
// export default function PackageManagementPage() {
//   const [packages, setPackages] = useState<PackageItem[]>(mockPackages)
//   const [selectedPackage, setSelectedPackage] = useState<PackageItem | null>(null)
//   const [dialogMode, setDialogMode] = useState<"view" | "edit" | "create">("view")
//   const [isDialogOpen, setIsDialogOpen] = useState(false)
//   const [isProblemsDialogOpen, setIsProblemsDialogOpen] = useState(false)
//   const { toast, toasts } = useToast()

//   const handleViewPackage = (pkg: PackageItem) => {
//     setSelectedPackage(pkg)
//     setDialogMode("view")
//     setIsDialogOpen(true)
//   }
  
//   const handleEditPackage = (pkg: PackageItem) => {
//     setSelectedPackage(pkg)
//     setDialogMode("edit")
//     setIsDialogOpen(true)
//   }
  
//   const handleCreatePackage = () => {
//     setSelectedPackage(null)
//     setDialogMode("create")
//     setIsDialogOpen(true)
//   }
  
//   const handleManageProblems = (pkg: PackageItem) => {
//     setSelectedPackage(pkg)
//     setIsProblemsDialogOpen(true)
//   }
  
//   const handleSavePackage = (updatedPackage: PackageItem) => {
//     if (dialogMode === "create") {
//       const newPackage = { 
//         ...updatedPackage, 
//         id: Date.now().toString(),
//         createdDate: new Date().toISOString().split('T')[0]
//       }
//       setPackages([newPackage, ...packages])
//       toast({ title: "Package Created", description: `${newPackage.name} has been successfully created.` })
//     } else {
//       setPackages(packages.map((pkg) => (pkg.id === updatedPackage.id ? updatedPackage : pkg)))
//       toast({ title: "Package Updated", description: `${updatedPackage.name} has been successfully updated.` })
//     }
//   }
  
//   const handleSaveProblems = (packageId: string, problems: string[]) => {
//     setPackages(packages.map((pkg) => (pkg.id === packageId ? { ...pkg, problems, problemCount: problems.length } : pkg)))
//     const pkg = packages.find((p) => p.id === packageId)
//     toast({ title: "Problems Updated", description: `${pkg?.name} now contains ${problems.length} problems.` })
//   }
  
//   const handleDeletePackage = (packageId: string) => {
//     const pkg = packages.find((p) => p.id === packageId)
//     setPackages(packages.filter((pkg) => pkg.id !== packageId))
//     toast({ title: "Package Deleted", description: `${pkg?.name} has been successfully deleted.`, variant: "destructive" })
//   }
  
//   const handleApprovePackage = (packageId: string) => {
//     const pkg = packages.find((p) => p.id === packageId)
//     setPackages(packages.map((pkg) => (pkg.id === packageId ? { ...pkg, status: "Approved" as const } : pkg)))
//     toast({ title: "Package Approved", description: `${pkg?.name} has been approved.` })
//   }
  
//   const handleRejectPackage = (packageId: string) => {
//     const pkg = packages.find((p) => p.id === packageId)
//     setPackages(packages.map((pkg) => (pkg.id === packageId ? { ...pkg, status: "Rejected" as const } : pkg)))
//     toast({ title: "Package Rejected", description: `${pkg?.name} has been rejected.`, variant: "destructive" })
//   }

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/40">
//       <div className="max-w-7xl mx-auto p-8 space-y-8">
//         {/* Modern Header */}
//         <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//           <div className="space-y-2">
//             <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 via-blue-900 to-indigo-900 bg-clip-text text-transparent">
//               Package Management
//             </h1>
//             <p className="text-gray-600 text-lg">
//               Organize and manage learning packages with modern efficiency
//             </p>
//             <div className="flex items-center gap-4 text-sm text-gray-500">
//               <div className="flex items-center gap-2">
//                 <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse"></div>
//                 <span>{packages.filter(p => p.status === 'Approved').length} Approved</span>
//               </div>
//               <div className="flex items-center gap-2">
//                 <div className="h-2 w-2 bg-yellow-500 rounded-full animate-pulse"></div>
//                 <span>{packages.filter(p => p.status === 'Pending').length} Pending</span>
//               </div>
//               <div className="flex items-center gap-2">
//                 <div className="h-2 w-2 bg-blue-500 rounded-full animate-pulse"></div>
//                 <span>{packages.reduce((sum, p) => sum + p.problemCount, 0)} Total Problems</span>
//               </div>
//             </div>
//           </div>
//           <Button onClick={handleCreatePackage} variant="primary" className="shadow-xl">
//             <PlusIcon />
//             Create Package
//           </Button>
//         </div>

//         {/* Modern Stats Cards */}
//         <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
//           {[
//             { 
//               label: "Total Packages", 
//               value: packages.length, 
//               color: "blue", 
//               icon: (
//                 <svg className="h-8 w-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
//                 </svg>
//               )
//             },
//             { 
//               label: "Approved", 
//               value: packages.filter(p => p.status === 'Approved').length, 
//               color: "green", 
//               icon: (
//                 <svg className="h-8 w-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
//                 </svg>
//               )
//             },
//             { 
//               label: "Pending Review", 
//               value: packages.filter(p => p.status === 'Pending').length, 
//               color: "yellow", 
//               icon: (
//                 <svg className="h-8 w-8 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
//                 </svg>
//               )
//             },
//             { 
//               label: "Total Problems", 
//               value: packages.reduce((sum, p) => sum + p.problemCount, 0), 
//               color: "purple", 
//               icon: (
//                 <svg className="h-8 w-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
//                 </svg>
//               )
//             }
//           ].map((stat, index) => (
//             <div key={index} className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 shadow-lg border border-gray-200/60 hover:shadow-xl transition-all duration-300">
//               <div className="flex items-center justify-between">
//                 <div>
//                   <p className="text-sm font-medium text-gray-600">{stat.label}</p>
//                   <p className="text-3xl font-bold text-gray-900 mt-1">{stat.value}</p>
//                 </div>
//                 <div className="opacity-80">
//                   {stat.icon}
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Modern Table Container */}
//         <PackageManagementTable
//           packages={packages}
//           onViewPackage={handleViewPackage}
//           onEditPackage={handleEditPackage}
//           onDeletePackage={handleDeletePackage}
//           onApprovePackage={handleApprovePackage}
//           onRejectPackage={handleRejectPackage}
//           onManageProblems={handleManageProblems}
//         />

//         {/* Dialogs */}
//         <PackageDialog
//           packageItem={selectedPackage}
//           open={isDialogOpen}
//           onClose={() => {
//             setIsDialogOpen(false)
//             setSelectedPackage(null)
//           }}
//           onSave={handleSavePackage}
//           mode={dialogMode}
//         />

//         <ManageProblemsDialog
//           packageItem={selectedPackage}
//           open={isProblemsDialogOpen}
//           onClose={() => {
//             setIsProblemsDialogOpen(false)
//             setSelectedPackage(null)
//           }}
//           onSave={handleSaveProblems}
//         />

//         {/* Toast Container */}
//         <ToastContainer toasts={toasts} />
//       </div>
//     </div>
//   )
// }

// @/lib/services/admin/badge/badge-admin-api
"use client"

import { useState, useEffect, useRef, useMemo, ReactNode, MouseEvent } from "react"
import {
  Plus,
  Package,
  Trophy,
  Eye,
  Check,
  X,
  MoreVertical,
  ChevronDown,
  Search,
  ArrowUpDown,
  SlidersHorizontal,
} from "lucide-react"
import { 
  useGetAllPackagesQuery,
  useGetUnverifiedPackagesQuery,
  useGetRejectedPackagesQuery,
  useVerifyPackageMutation,
  useRejectPackageMutation,
  useCreatePackageMutation
} from "@/lib/services/admin/package/package-admin"

// Define TypeScript interfaces
interface PackageType {
  id: number
  name: string
  description?: string
  author?: string
  total_problems?: number
  status?: string
  created_at?: string
  updated_at?: string
}

interface ButtonProps {
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void
  children: ReactNode
  variant?: "primary" | "secondary" | "ghost" | "success" | "danger"
  size?: "sm" | "md" | "lg"
  disabled?: boolean
}

interface DropdownMenuProps {
  trigger: ReactNode
  children: ReactNode
  align?: "left" | "right"
}

interface DropdownItemProps {
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void
  children: ReactNode
  icon?: ReactNode
  variant?: "default" | "success" | "danger"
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

interface PackageDialogProps {
  packageData: PackageType | null
  open: boolean
  mode: "view" | "create" | "edit"
  onClose: () => void
  onSave: (pkg: PackageType) => void
}

interface PackageManagementTableProps {
  packages: PackageType[]
  onViewPackage: (pkg: PackageType) => void
  onApprovePackage: (id: number) => void
  onRejectPackage: (id: number) => void
  isLoading: boolean
}

interface FilterState {
  search: string
  status: string
  author: string
  problemRange: {
    min: string
    max: string
  }
  dateRange: {
    start: string
    end: string
  }
}

const getStatusStyle = (status: string) => {
  switch (status) {
    case "APPROVED":
      return "bg-emerald-50 text-emerald-700 border-emerald-200"
    case "PENDING":
      return "bg-amber-50 text-amber-700 border-amber-200"
    case "REJECTED":
      return "bg-rose-50 text-rose-700 border-rose-200"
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

const DropdownMenu = ({ trigger, children, align = "right" }: DropdownMenuProps) => {
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent | Event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  return (
    <div className="relative" ref={dropdownRef}>
      <div onClick={() => setIsOpen(!isOpen)} className="cursor-pointer">
        {trigger}
      </div>

      {isOpen && (
        <div
          className={`absolute z-50 mt-2 w-48 rounded-xl bg-white shadow-xl border border-gray-100 py-2 ${
            align === "right" ? "right-0" : "left-0"
          }`}
        >
          {children}
        </div>
      )}
    </div>
  )
}

const DropdownItem = ({ onClick, children, icon, variant = "default" }: DropdownItemProps) => {
  const variantClasses = {
    default: "hover:bg-gray-50 text-gray-700 hover:text-gray-900",
    success: "hover:bg-emerald-50 text-emerald-700 hover:text-emerald-800",
    danger: "hover:bg-rose-50 text-rose-700 hover:text-rose-800",
  }

  return (
    <button
      onClick={onClick}
      className={`w-full px-4 py-2 text-sm text-left flex items-center gap-3 transition-colors ${variantClasses[variant]}`}
    >
      {icon}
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

const FilterPanel = ({ filters, onFiltersChange, onReset }: { filters: FilterState; onFiltersChange: (filters: FilterState) => void; onReset: () => void }) => {
  const [isOpen, setIsOpen] = useState(false)
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent | Event) => {
      if (panelRef.current && !panelRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const handleFilterChange = (key: keyof FilterState, value: FilterState[keyof FilterState]) => {
    onFiltersChange({
      ...filters,
      [key]: value
    })
  }

  const handleProblemRangeChange = (key: 'min' | 'max', value: string) => {
    onFiltersChange({
      ...filters,
      problemRange: {
        ...filters.problemRange,
        [key]: value
      }
    })
  }

  const handleDateRangeChange = (key: 'start' | 'end', value: string) => {
    onFiltersChange({
      ...filters,
      dateRange: {
        ...filters.dateRange,
        [key]: value
      }
    })
  }

  const hasActiveFilters = 
    filters.search || 
    filters.status !== 'all' || 
    filters.author ||
    filters.problemRange.min || 
    filters.problemRange.max ||
    filters.dateRange.start || 
    filters.dateRange.end

  return (
    <div className="relative" ref={panelRef}>
      <Button
        onClick={() => setIsOpen(!isOpen)}
        variant={hasActiveFilters ? "primary" : "secondary"}
        size="sm"
      >
        <SlidersHorizontal className="w-4 h-4 mr-2" />
        Filters
        {hasActiveFilters && (
          <span className="ml-2 w-2 h-2 bg-white rounded-full"></span>
        )}
      </Button>

      {isOpen && (
        <div className="absolute z-50 mt-2 w-80 rounded-2xl bg-white shadow-2xl border border-gray-200 p-6 right-0">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-gray-900">Filters</h3>
              <button
                onClick={onReset}
                className="text-sm text-blue-600 hover:text-blue-800 font-medium"
              >
                Reset All
              </button>
            </div>

            {/* Status Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
              <select
                value={filters.status}
                onChange={(e) => handleFilterChange('status', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="all">All Status</option>
                <option value="verified">Verified</option>
                <option value="pending">Pending</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>

            {/* Author Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Author</label>
              <input
                type="text"
                placeholder="Filter by author..."
                value={filters.author}
                onChange={(e) => handleFilterChange('author', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            {/* Problem Count Range */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Problem Count</label>
              <div className="flex gap-2">
                <input
                  type="number"
                  placeholder="Min"
                  value={filters.problemRange.min}
                  onChange={(e) => handleProblemRangeChange('min', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
                <input
                  type="number"
                  placeholder="Max"
                  value={filters.problemRange.max}
                  onChange={(e) => handleProblemRangeChange('max', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>

            {/* Date Range */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Date Range</label>
              <div className="space-y-2">
                <input
                  type="date"
                  value={filters.dateRange.start}
                  onChange={(e) => handleDateRangeChange('start', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
                <input
                  type="date"
                  value={filters.dateRange.end}
                  onChange={(e) => handleDateRangeChange('end', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

const PackageDialog = ({ packageData, open, mode, onClose, onSave }: PackageDialogProps) => {
  const [formData, setFormData] = useState<PackageType>(
    packageData || {
      id: 0,
      name: "",
      description: "",
    }
  )

  useEffect(() => {
    if (packageData) setFormData(packageData)
  }, [packageData])

  if (!open) return null

  const isView = mode === "view"

  const handleChange = (key: keyof PackageType, value: string) => {
    setFormData({ ...formData, [key]: value })
  }

  const handleSave = () => {
    onSave(formData)
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden">
        <div className="px-6 py-5 border-b border-gray-100 bg-gradient-to-r from-gray-50 to-white">
          <h2 className="text-xl font-bold text-gray-900 capitalize flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-blue-100 border border-blue-200">
              <Package className="w-4 h-4 text-blue-600" />
            </div>
            {mode === "create" ? "Create New Package" : mode === "edit" ? "Edit Package" : formData.name}
          </h2>
        </div>

        <div className="p-6 overflow-y-auto max-h-[calc(90vh-140px)]">
          {isView ? (
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg bg-blue-100 border-2 border-blue-200">
                  <Package className="w-8 h-8 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">{formData.name}</h3>
                  <div className="flex gap-2 mt-2">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusStyle(formData.status || "PENDING")}`}
                    >
                      {formData.status || "PENDING"}
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Description</label>
                  <p className="text-gray-600 bg-gray-50 p-4 rounded-lg border">{formData.description || "No description"}</p>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Author</label>
                  <p className="text-gray-600 bg-gray-50 p-4 rounded-lg border">{formData.author || "Unknown"}</p>
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Total Problems</label>
                <p className="text-gray-600 bg-gray-50 p-4 rounded-lg border">{formData.total_problems || 0}</p>
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Package Name</label>
                <input
                  type="text"
                  placeholder="Enter package name"
                  value={formData.name}
                  onChange={(e) => handleChange("name", e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Description</label>
                <textarea
                  placeholder="Brief description of the package"
                  value={formData.description || ""}
                  onChange={(e) => handleChange("description", e.target.value)}
                  rows={4}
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
            <Button onClick={handleSave} variant="primary">
              {mode === "create" ? "Create Package" : "Save Changes"}
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}

const PackageManagementTable = ({ packages, onViewPackage, onApprovePackage, onRejectPackage, isLoading }: PackageManagementTableProps) => {
  const [sortBy, setSortBy] = useState("id-asc")
  const [currentPage, setCurrentPage] = useState(1)
  const [filters, setFilters] = useState<FilterState>({
    search: "",
    status: "all",
    author: "",
    problemRange: {
      min: "",
      max: ""
    },
    dateRange: {
      start: "",
      end: ""
    }
  })
  const itemsPerPage = 10

  const filteredAndSortedPackages = useMemo(() => {
    let result = [...packages]

    // Search filter
    if (filters.search) {
      result = result.filter(
        (pkg) =>
          pkg.name.toLowerCase().includes(filters.search.toLowerCase()) ||
          pkg.description?.toLowerCase().includes(filters.search.toLowerCase()),
      )
    }

    // Status filter
    if (filters.status !== "all") {
      result = result.filter((pkg) => pkg.status?.toLowerCase() === filters.status)
    }

    // Author filter
    if (filters.author) {
      result = result.filter((pkg) => 
        pkg.author?.toLowerCase().includes(filters.author.toLowerCase())
      )
    }

    // Problem count range filter
    if (filters.problemRange.min) {
      const min = parseInt(filters.problemRange.min, 10)
      result = result.filter((pkg) => (pkg.total_problems || 0) >= min)
    }
    if (filters.problemRange.max) {
      const max = parseInt(filters.problemRange.max, 10)
      result = result.filter((pkg) => (pkg.total_problems || 0) <= max)
    }

    // Date range filter
    if (filters.dateRange.start) {
      result = result.filter((pkg) => {
        if (!pkg.created_at) return true
        return pkg.created_at >= filters.dateRange.start
      })
    }
    if (filters.dateRange.end) {
      result = result.filter((pkg) => {
        if (!pkg.created_at) return true
        return pkg.created_at <= filters.dateRange.end
      })
    }

    // Sorting
    switch (sortBy) {
      case "name-asc":
        result.sort((a, b) => a.name.localeCompare(b.name))
        break
      case "name-desc":
        result.sort((a, b) => b.name.localeCompare(a.name))
        break
      case "id-asc":
        result.sort((a, b) => a.id - b.id)
        break
      case "id-desc":
        result.sort((a, b) => b.id - a.id)
        break
      case "problems-asc":
        result.sort((a, b) => (a.total_problems || 0) - (b.total_problems || 0))
        break
      case "problems-desc":
        result.sort((a, b) => (b.total_problems || 0) - (a.total_problems || 0))
        break
      case "random":
        result.sort(() => Math.random() - 0.5)
        break
      default:
        break
    }

    return result
  }, [packages, filters, sortBy])

  const totalPages = Math.ceil(filteredAndSortedPackages.length / itemsPerPage)
  const paginatedPackages = filteredAndSortedPackages.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  )

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1)
  }, [filters, sortBy])

  const handleFiltersChange = (newFilters: FilterState) => {
    setFilters(newFilters)
  }

  const handleResetFilters = () => {
    setFilters({
      search: "",
      status: "all",
      author: "",
      problemRange: {
        min: "",
        max: ""
      },
      dateRange: {
        start: "",
        end: ""
      }
    })
  }

  if (isLoading) {
    return (
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-12">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-500 text-lg font-medium">Loading packages...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
      <div className="px-6 py-5 border-b border-gray-100 bg-gradient-to-r from-gray-50 to-white">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <h3 className="text-lg font-bold text-gray-900">All Packages ({filteredAndSortedPackages.length})</h3>

          <div className="flex flex-col sm:flex-row gap-3">
            {/* Search */}
            <div className="relative">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search packages..."
                value={filters.search}
                onChange={(e) => handleFiltersChange({...filters, search: e.target.value})}
                className="pl-10 pr-4 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-full sm:w-64"
              />
            </div>

            {/* Sort */}
            <div className="relative">
              <ArrowUpDown className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none pl-10 pr-8 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
              >
                <option value="id-asc">ID: Low to High</option>
                <option value="id-desc">ID: High to Low</option>
                <option value="name-asc">Name: A to Z</option>
                <option value="name-desc">Name: Z to A</option>
                <option value="problems-asc">Problems: Low to High</option>
                <option value="problems-desc">Problems: High to Low</option>
                <option value="random">Random</option>
              </select>
              <ChevronDown className="w-4 h-4 text-gray-400 absolute right-2 top-1/2 transform -translate-y-1/2 pointer-events-none" />
            </div>

            {/* Advanced Filters */}
            <FilterPanel 
              filters={filters} 
              onFiltersChange={handleFiltersChange}
              onReset={handleResetFilters}
            />
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gradient-to-r from-gray-50 to-gray-100 border-b border-gray-200">
            <tr>
              <th className="text-left py-4 px-6 text-xs font-bold text-gray-700 uppercase tracking-wider">ID</th>
              <th className="text-left py-4 px-4 text-xs font-bold text-gray-700 uppercase tracking-wider">Package</th>
              <th className="text-left py-4 px-4 text-xs font-bold text-gray-700 uppercase tracking-wider">Author</th>
              <th className="text-left py-4 px-4 text-xs font-bold text-gray-700 uppercase tracking-wider">Problems</th>
              <th className="text-left py-4 px-4 text-xs font-bold text-gray-700 uppercase tracking-wider">Status</th>
              <th className="text-center py-4 px-6 text-xs font-bold text-gray-700 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {paginatedPackages.map((pkg) => {
              return (
                <tr key={pkg.id} className="hover:bg-gray-50 transition-colors">
                  <td className="py-4 px-6 text-sm font-medium text-gray-600">#{pkg.id}</td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl flex items-center justify-center shadow-sm bg-blue-100 border border-blue-200">
                        <Package className="w-6 h-6 text-blue-600" />
                      </div>
                      <div>
                        <div className="font-bold text-gray-900 text-sm">{pkg.name}</div>
                        <div className="text-gray-500 text-xs truncate max-w-xs">{pkg.description}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-sm font-medium text-gray-600">{pkg.author || "Unknown"}</td>
                  <td className="py-4 px-4 text-sm font-medium text-gray-600">{pkg.total_problems || 0}</td>
                  <td className="py-4 px-4">
                    <span
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold border ${getStatusStyle(pkg.status || "PENDING")}`}
                    >
                      {pkg.status || "PENDING"}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center justify-center">
                      <DropdownMenu
                        trigger={
                          <button className="flex items-center justify-center w-8 h-8 rounded-lg hover:bg-gray-100 transition-colors">
                            <MoreVertical className="w-4 h-4 text-gray-600" />
                          </button>
                        }
                      >
                        <DropdownItem onClick={() => onViewPackage(pkg)} icon={<Eye className="w-4 h-4" />}>
                          View Details
                        </DropdownItem>

                        {(pkg.status === "PENDING" || pkg.status === "REJECTED") && (
                          <DropdownItem
                            onClick={() => onApprovePackage(pkg.id)}
                            icon={<Check className="w-4 h-4" />}
                            variant="success"
                          >
                            Approve Package
                          </DropdownItem>
                        )}

                        {(pkg.status === "PENDING" || pkg.status === "APPROVED") && (
                          <DropdownItem
                            onClick={() => onRejectPackage(pkg.id)}
                            icon={<X className="w-4 h-4" />}
                            variant="danger"
                          >
                            Reject Package
                          </DropdownItem>
                        )}
                      </DropdownMenu>
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {filteredAndSortedPackages.length > itemsPerPage && (
        <div className="px-6 py-4 border-t border-gray-100 bg-gradient-to-r from-gray-50 to-white">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-600">
              Showing {(currentPage - 1) * itemsPerPage + 1} to{" "}
              {Math.min(currentPage * itemsPerPage, filteredAndSortedPackages.length)} of{" "}
              {filteredAndSortedPackages.length} packages
            </p>
            <div className="flex gap-2">
              <Button
                onClick={() => setCurrentPage((p: number) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                variant="secondary"
                size="sm"
              >
                Previous
              </Button>
              {Array.from({ length: totalPages }, (_, i: number) => i + 1).map((page: number) => (
                <Button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  variant={currentPage === page ? "primary" : "secondary"}
                  size="sm"
                >
                  {page}
                </Button>
              ))}
              <Button
                onClick={() => setCurrentPage((p: number) => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                variant="secondary"
                size="sm"
              >
                Next
              </Button>
            </div>
          </div>
        </div>
      )}

      {paginatedPackages.length === 0 && (
        <div className="text-center py-16">
          <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500 text-lg font-medium">No packages found matching your criteria</p>
          <p className="text-gray-400 text-sm mt-2">Try adjusting your search or filter settings</p>
        </div>
      )}
    </div>
  )
}

export default function PackageManagementPage() {
  const { data: allPackages = [], isLoading: isLoadingAll } = useGetAllPackagesQuery(undefined)
  const { data: unverifiedPackages = [], isLoading: isLoadingUnverified } = useGetUnverifiedPackagesQuery(undefined)
  const { data: rejectedPackages = [], isLoading: isLoadingRejected } = useGetRejectedPackagesQuery(undefined)
  const [verifyPackage] = useVerifyPackageMutation()
  const [rejectPackage] = useRejectPackageMutation()
  const [createPackage] = useCreatePackageMutation()

  const [selectedPackage, setSelectedPackage] = useState<PackageType | null>(null)
  const [dialogMode, setDialogMode] = useState<"view" | "create" | "edit">("view")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [toasts, setToasts] = useState<Toast[]>([])

  // FIX: Properly map package statuses from backend data
  const packagesWithStatus = useMemo(() => {
    const unverifiedIds = new Set(unverifiedPackages.map((p: PackageType) => p.id))
    const rejectedIds = new Set(rejectedPackages.map((p: PackageType) => p.id))
    
    return allPackages.map((pkg: PackageType) => ({
      ...pkg,
      // Use backend status if available, otherwise infer from unverified/rejected lists
      status: pkg.status || (
        rejectedIds.has(pkg.id)
          ? "REJECTED"
          : unverifiedIds.has(pkg.id)
            ? "PENDING"
            : "APPROVED"
      ),
    }))
  }, [allPackages, unverifiedPackages, rejectedPackages])

  const isLoading = isLoadingAll || isLoadingUnverified || isLoadingRejected

  const addToast = (toast: Omit<Toast, 'id'>) => {
    const id = Date.now()
    setToasts((prev) => [...prev, { ...toast, id }])
  }

  const removeToast = (id: number) => setToasts((prev) => prev.filter((t) => t.id !== id))

  const handleViewPackage = (pkg: PackageType) => {
    setSelectedPackage(pkg)
    setDialogMode("view")
    setIsDialogOpen(true)
  }

  const handleCreatePackage = () => {
    setSelectedPackage(null)
    setDialogMode("create")
    setIsDialogOpen(true)
  }

  const handleSavePackage = async (pkg: PackageType) => {
    try {
      if (dialogMode === "create") {
        await createPackage(pkg).unwrap()
        addToast({
          title: "Package Created",
          description: `${pkg.name} has been created successfully`,
          type: "success",
        })
      }
    } catch (error) {
      addToast({ title: "Error", description: "Failed to create package", type: "error" })
    }
  }

  const handleApprovePackage = async (id: number) => {
    try {
      await verifyPackage({ id, verified: true }).unwrap()
      addToast({ 
        title: "Package Approved", 
        description: "Package has been approved successfully", 
        type: "success" 
      })
    } catch (error) {
      addToast({ title: "Error", description: "Failed to approve package", type: "error" })
    }
  }

  const handleRejectPackage = async (id: number) => {
    try {
      await rejectPackage(id).unwrap()
      addToast({ 
        title: "Package Rejected", 
        description: "Package has been rejected successfully", 
        type: "success" 
      })
    } catch (error) {
      addToast({ title: "Error", description: "Failed to reject package", type: "error" })
    }
  }

  const stats = {
    total: packagesWithStatus.length,
    verified: packagesWithStatus.filter((p: PackageType) => p.status === "APPROVED").length,
    pending: packagesWithStatus.filter((p: PackageType) => p.status === "PENDING").length,
    rejected: packagesWithStatus.filter((p: PackageType) => p.status === "REJECTED").length,
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
      <ToastContainer toasts={toasts} removeToast={removeToast} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
                Package Management
              </h1>
              <p className="text-gray-600 mt-2 text-lg">
                Create, manage, and approve problem packages for your platform
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide">Total Packages</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{stats.total}</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <Package className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide">Approved</p>
                <p className="text-3xl font-bold text-emerald-600 mt-2">{stats.verified}</p>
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

        <PackageManagementTable
          packages={packagesWithStatus}
          onViewPackage={handleViewPackage}
          onApprovePackage={handleApprovePackage}
          onRejectPackage={handleRejectPackage}
          isLoading={isLoading}
        />

        <PackageDialog
          packageData={selectedPackage}
          open={isDialogOpen}
          mode={dialogMode}
          onClose={() => {
            setIsDialogOpen(false)
            setSelectedPackage(null)
          }}
          onSave={handleSavePackage}
        />
      </div>
    </div>
  )
}