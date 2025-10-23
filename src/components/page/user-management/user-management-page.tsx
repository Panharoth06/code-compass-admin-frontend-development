// "use client"

// import { useState, useEffect, useMemo, ReactNode, MouseEvent } from "react"
// import Image from "next/image"
// import {
//   Plus,
//   MoreHorizontal,
//   Edit,
//   Trash2,
//   X,
//   UserX,
//   Shield,
//   Ban,
//   Search,
//   Filter,
//   ChevronDown,
//   ArrowUpDown,
// } from "lucide-react"
// import { useGetAllUsersQuery } from "@/lib/services/admin/getAllUser-admin"

// interface User {
//   id: string
//   username: string
//   email: string
//   role: string
//   status: string
//   joinDate: string
//   lastActive: string
//   bio?: string
//   location?: string
//   website?: string
//   github?: string
//   linkedin?: string
//   image_url?: string
//   gender?: string
//   dob?: string
// }

// interface ButtonProps {
//   children: ReactNode
//   onClick?: (event: MouseEvent<HTMLButtonElement>) => void
//   className?: string
//   variant?: "default" | "primary" | "danger" | "secondary"
//   disabled?: boolean
// }

// interface BadgeProps {
//   children: ReactNode
//   variant?: "default" | "secondary" | "destructive" | "warning"
// }

// interface DropdownMenuProps {
//   children: ReactNode
//   trigger: ReactNode
// }

// interface DropdownItemProps {
//   children: ReactNode
//   onClick?: (event: MouseEvent<HTMLButtonElement>) => void
//   className?: string
// }

// interface TableProps {
//   children: ReactNode
// }

// interface TableHeadProps {
//   children: ReactNode
// }

// interface TableRowProps {
//   children: ReactNode
// }

// interface TableCellProps {
//   children: ReactNode
//   className?: string
// }

// interface Toast {
//   id: number
//   title: string
//   description?: string
//   type: "success" | "error" | "warning"
// }

// interface ToastContainerProps {
//   toasts: Toast[]
//   removeToast: (id: number) => void
// }

// interface RoleChangeDialogProps {
//   user: User | null
//   open: boolean
//   onClose: () => void
//   onSave: (userId: string, newRole: string) => void
// }

// interface UserDialogProps {
//   user: User | null
//   open: boolean
//   onClose: () => void
//   onSave: (userData: User) => void
//   mode: "add" | "edit"
// }

// interface ApiUser {
//   id?: string
//   username?: string
//   email?: string
//   role?: string
//   status?: string
//   joinDate?: string
//   lastActive?: string
//   bio?: string
//   location?: string
//   website?: string
//   github?: string
//   linkedin?: string
//   image_url?: string
//   gender?: string
//   dob?: string
// }

// function Button({ children, onClick, className = "", variant = "default", disabled = false }: ButtonProps) {
//   const variants = {
//     default: "bg-white hover:bg-gray-50 text-gray-700 border-gray-200",
//     primary: "bg-blue-600 hover:bg-blue-700 text-white border-blue-600",
//     danger: "bg-red-600 hover:bg-red-700 text-white border-red-600",
//     secondary: "bg-gray-100 hover:bg-gray-200 text-gray-700 border-gray-300",
//   }

//   return (
//     <button
//       onClick={onClick}
//       disabled={disabled}
//       className={`px-4 py-2 rounded-lg border font-medium text-sm transition-colors flex items-center gap-2 ${
//         variants[variant]
//       } ${disabled ? "opacity-50 cursor-not-allowed" : ""} ${className}`}
//     >
//       {children}
//     </button>
//   )
// }

// function Badge({ children, variant = "default" }: BadgeProps) {
//   const variants = {
//     default: "bg-green-100 text-green-800 border-green-200",
//     secondary: "bg-blue-100 text-blue-800 border-blue-200",
//     destructive: "bg-red-100 text-red-800 border-red-200",
//     warning: "bg-yellow-100 text-yellow-800 border-yellow-200",
//   }

//   return (
//     <span className={`px-3 py-1 rounded-full text-xs font-medium border ${variants[variant]}`}>
//       {children}
//     </span>
//   )
// }

// function DropdownMenu({ children, trigger }: DropdownMenuProps) {
//   const [isOpen, setIsOpen] = useState(false)

//   const handleClose = () => setIsOpen(false)

//   useEffect(() => {
//     if (isOpen) {
//       const handleEscape = (e: KeyboardEvent) => {
//         if (e.key === "Escape") handleClose()
//       }
//       const handleClickOutside = (e: Event) => {
//         const target = e.target as HTMLElement
//         if (!target.closest('[data-dropdown]')) {
//           handleClose()
//         }
//       }
//       document.addEventListener("keydown", handleEscape)
//       document.addEventListener("click", handleClickOutside)
//       return () => {
//         document.removeEventListener("keydown", handleEscape)
//         document.removeEventListener("click", handleClickOutside)
//       }
//     }
//   }, [isOpen])

//   return (
//     <div className="relative z-40" data-dropdown>
//       <div onClick={() => setIsOpen(!isOpen)} className="cursor-pointer">
//         {trigger}
//       </div>
//       {isOpen && (
//         <div
//           className="absolute right-0 top-full mt-1 bg-white border border-gray-200 rounded-lg shadow-xl py-1 z-50 min-w-48"
//           style={{
//             transformOrigin: "top right",
//           }}
//           onClick={(e) => {
//             e.stopPropagation()
//             handleClose()
//           }}
//         >
//           {children}
//         </div>
//       )}
//     </div>
//   )
// }

// function DropdownItem({ children, onClick, className = "" }: DropdownItemProps) {
//   const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
//     e.stopPropagation()
//     onClick?.(e)
//   }

//   return (
//     <button
//       onClick={handleClick}
//       className={`w-full px-4 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2 transition-colors duration-150 ${className}`}
//     >
//       {children}
//     </button>
//   )
// }

// function Table({ children }: TableProps) {
//   return (
//     <div className="relative overflow-hidden">
//       <div className="overflow-x-auto">
//         <table className="w-full border-collapse">{children}</table>
//       </div>
//     </div>
//   )
// }

// function TableHead({ children }: TableHeadProps) {
//   return (
//     <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider bg-gray-50 sticky top-0 z-20">
//       {children}
//     </th>
//   )
// }

// function TableRow({ children }: TableRowProps) {
//   return <tr className="hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-b-0">{children}</tr>
// }

// function TableCell({ children, className = "" }: TableCellProps) {
//   return <td className={`px-6 py-4 text-sm ${className}`}>{children}</td>
// }

// function ToastContainer({ toasts, removeToast }: ToastContainerProps) {
//   useEffect(() => {
//     const timers = toasts.map((toast) => setTimeout(() => removeToast(toast.id), 4000))
//     return () => timers.forEach(clearTimeout)
//   }, [toasts, removeToast])

//   return (
//     <div className="fixed top-6 right-6 flex flex-col gap-3 z-50">
//       {toasts.map((toast) => (
//         <div
//           key={toast.id}
//           className={`px-4 py-3 rounded-lg shadow-lg text-white font-medium border-l-4 ${
//             toast.type === "error"
//               ? "bg-red-500 border-red-700"
//               : toast.type === "warning"
//                 ? "bg-yellow-500 border-yellow-700"
//                 : "bg-green-500 border-green-700"
//           }`}
//         >
//           <div className="flex justify-between items-start">
//             <div>
//               <div className="font-semibold">{toast.title}</div>
//               {toast.description && <div className="text-sm opacity-90 mt-1">{toast.description}</div>}
//             </div>
//             <button onClick={() => removeToast(toast.id)} className="ml-4 text-white/80 hover:text-white">
//               <X className="h-4 w-4" />
//             </button>
//           </div>
//         </div>
//       ))}
//     </div>
//   )
// }

// function RoleChangeDialog({ user, open, onClose, onSave }: RoleChangeDialogProps) {
//   const [selectedRole, setSelectedRole] = useState("USER")

//   useEffect(() => {
//     if (user) {
//       setSelectedRole(user.role)
//     }
//   }, [user])

//   if (!open || !user) return null

//   const handleSave = () => {
//     onSave(user.id, selectedRole)
//     onClose()
//   }

//   return (
//     <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50 p-4">
//       <div className="bg-white rounded-xl shadow-2xl w-full max-w-md">
//         <div className="px-6 py-4 border-b border-gray-200">
//           <h3 className="text-xl font-semibold text-gray-900">Change User Role</h3>
//           <p className="text-gray-600 text-sm mt-1">Change role for {user.username}</p>
//         </div>

//         <div className="p-6">
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-3">Select New Role</label>
//             <div className="space-y-3">
//               {["USER", "CREATOR", "ADMIN"].map((role) => (
//                 <label key={role} className="flex items-center">
//                   <input
//                     type="radio"
//                     value={role}
//                     checked={selectedRole === role}
//                     onChange={(e) => setSelectedRole(e.target.value)}
//                     className="h-4 w-4 text-blue-600 border-gray-300 focus:ring-blue-500"
//                   />
//                   <span className="ml-3 text-sm font-medium text-gray-700">{role}</span>
//                 </label>
//               ))}
//             </div>
//           </div>
//         </div>

//         <div className="px-6 py-4 bg-gray-50 rounded-b-xl flex justify-end gap-3">
//           <Button onClick={onClose}>Cancel</Button>
//           <Button onClick={handleSave} variant="primary">
//             Change Role
//           </Button>
//         </div>
//       </div>
//     </div>
//   )
// }

// function UserDialog({ user, open, onClose, onSave, mode }: UserDialogProps) {
//   const [formUser, setFormUser] = useState<User | null>(null)

//   useEffect(() => {
//     if (mode === "add" && open) {
//       setFormUser({
//         id: "",
//         username: "",
//         email: "",
//         role: "USER",
//         status: "PENDING",
//         joinDate: new Date().toISOString().split("T")[0],
//         lastActive: new Date().toISOString().split("T")[0],
//         bio: "",
//         location: "",
//         website: "",
//         github: "",
//         linkedin: "",
//         image_url: "",
//         gender: "MALE",
//         dob: "",
//       })
//     } else {
//       setFormUser(user)
//     }
//   }, [user, open, mode])

//   if (!open) return null

//   const handleSave = () => {
//     if (!formUser) return

//     if (mode === "add") {
//       const newUser = {
//         ...formUser,
//         id: Date.now().toString(),
//       }
//       onSave(newUser)
//     } else {
//       onSave(formUser)
//     }
//     onClose()
//   }

//   const handleInputChange = (field: keyof User, value: string) => {
//     setFormUser(prev => prev ? { ...prev, [field]: value } : null)
//   }

//   return (
//     <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50 p-4">
//       <div className="bg-white rounded-xl shadow-2xl w-full max-w-md">
//         <div className="px-6 py-4 border-b border-gray-200">
//           <h3 className="text-xl font-semibold text-gray-900">{mode === "add" ? "Add New User" : "Edit User"}</h3>
//         </div>

//         <div className="p-6 space-y-4">
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">Username</label>
//             <input
//               value={formUser?.username || ""}
//               onChange={(e) => handleInputChange("username", e.target.value)}
//               className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//               placeholder="Enter username"
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
//             <input
//               value={formUser?.email || ""}
//               onChange={(e) => handleInputChange("email", e.target.value)}
//               className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//               placeholder="Enter email"
//               type="email"
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">Role</label>
//             <select
//               value={formUser?.role || ""}
//               onChange={(e) => handleInputChange("role", e.target.value)}
//               className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//             >
//               <option value="USER">User</option>
//               <option value="CREATOR">Creator</option>
//               <option value="ADMIN">Admin</option>
//             </select>
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
//             <select
//               value={formUser?.status || ""}
//               onChange={(e) => handleInputChange("status", e.target.value)}
//               className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//             >
//               <option value="ACTIVE">Active</option>
//               <option value="PENDING">Pending</option>
//               <option value="SUSPENDED">Suspended</option>
//               <option value="BANNED">Banned</option>
//             </select>
//           </div>
//         </div>

//         <div className="px-6 py-4 bg-gray-50 rounded-b-xl flex justify-end gap-3">
//           <Button onClick={onClose}>Cancel</Button>
//           <Button onClick={handleSave} variant="primary">
//             {mode === "add" ? "Add User" : "Save Changes"}
//           </Button>
//         </div>
//       </div>
//     </div>
//   )
// }

// const transformUserData = (apiUsers: ApiUser[]): User[] => {
//   return apiUsers.map((apiUser, index) => ({
//     id: (index + 1).toString(),
//     username: apiUser.username || `user${index + 1}`,
//     email: apiUser.email || `${apiUser.username}@example.com`,
//     role: apiUser.role || "USER",
//     status: apiUser.status || "PENDING",
//     joinDate: apiUser.joinDate || new Date().toISOString().split("T")[0],
//     lastActive: apiUser.lastActive || new Date().toISOString().split("T")[0],
//     bio: apiUser.bio || "",
//     location: apiUser.location || "",
//     website: apiUser.website || "",
//     github: apiUser.github || "",
//     linkedin: apiUser.linkedin || "",
//     image_url: apiUser.image_url || "",
//     gender: apiUser.gender || "MALE",
//     dob: apiUser.dob || "",
//   }))
// }

// export default function UserManagementPage() {
//   const { data: apiUsers, isLoading, error } = useGetAllUsersQuery()
//   const [users, setUsers] = useState<User[]>([])
//   const [editingUser, setEditingUser] = useState<User | null>(null)
//   const [isDialogOpen, setIsDialogOpen] = useState(false)
//   const [dialogMode, setDialogMode] = useState<"add" | "edit">("edit")
//   const [roleChangeUser, setRoleChangeUser] = useState<User | null>(null)
//   const [isRoleDialogOpen, setIsRoleDialogOpen] = useState(false)
//   const [toasts, setToasts] = useState<Toast[]>([])

//   const [searchQuery, setSearchQuery] = useState("")
//   const [roleFilter, setRoleFilter] = useState("all")
//   const [statusFilter, setStatusFilter] = useState("all")
//   const [sortBy, setSortBy] = useState("id-asc")
//   const [currentPage, setCurrentPage] = useState(1)
//   const itemsPerPage = 10

//   useEffect(() => {
//     if (apiUsers) {
//       setUsers(transformUserData(apiUsers))
//     }
//   }, [apiUsers])

//   const filteredAndSortedUsers = useMemo(() => {
//     let result = [...users]

//     if (searchQuery) {
//       result = result.filter(
//         (user) =>
//           user.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
//           user.email.toLowerCase().includes(searchQuery.toLowerCase()),
//       )
//     }

//     if (roleFilter !== "all") {
//       result = result.filter((user) => user.role.toLowerCase() === roleFilter)
//     }

//     if (statusFilter !== "all") {
//       result = result.filter((user) => user.status.toLowerCase() === statusFilter)
//     }

//     switch (sortBy) {
//       case "username-asc":
//         result.sort((a, b) => a.username.localeCompare(b.username))
//         break
//       case "username-desc":
//         result.sort((a, b) => b.username.localeCompare(a.username))
//         break
//       case "id-asc":
//         result.sort((a, b) => Number.parseInt(a.id) - Number.parseInt(b.id))
//         break
//       case "id-desc":
//         result.sort((a, b) => Number.parseInt(b.id) - Number.parseInt(a.id))
//         break
//       case "random":
//         result.sort(() => Math.random() - 0.5)
//         break
//       default:
//         break
//     }

//     return result
//   }, [users, searchQuery, roleFilter, statusFilter, sortBy])

//   const totalPages = Math.ceil(filteredAndSortedUsers.length / itemsPerPage)
//   const paginatedUsers = filteredAndSortedUsers.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage)

//   useEffect(() => {
//     setCurrentPage(1)
//   }, [searchQuery, roleFilter, statusFilter, sortBy])

//   const addToast = (toast: Omit<Toast, 'id'>) => {
//     const id = new Date().getTime()
//     setToasts((prev) => [...prev, { ...toast, id }])
//   }

//   const removeToast = (id: number) => setToasts((prev) => prev.filter((t) => t.id !== id))

//   const handleEditUser = (user: User) => {
//     setEditingUser(user)
//     setDialogMode("edit")
//     setIsDialogOpen(true)
//   }

//   const handleAddUser = () => {
//     setEditingUser(null)
//     setDialogMode("add")
//     setIsDialogOpen(true)
//   }

//   const handleChangeRole = (user: User) => {
//     setRoleChangeUser(user)
//     setIsRoleDialogOpen(true)
//   }

//   const handleSuspendUser = (user: User) => {
//     const newStatus = user.status === "SUSPENDED" ? "ACTIVE" : "SUSPENDED"
//     setUsers(users.map((u) => (u.id === user.id ? { ...u, status: newStatus } : u)))
//     addToast({
//       title: newStatus === "SUSPENDED" ? "User Suspended" : "User Unsuspended",
//       description: `${user.username} has been ${newStatus === "SUSPENDED" ? "suspended" : "reactivated"}.`,
//       type: newStatus === "SUSPENDED" ? "warning" : "success",
//     })
//   }

//   const handleBanUser = (user: User) => {
//     const newStatus = user.status === "BANNED" ? "ACTIVE" : "BANNED"
//     setUsers(users.map((u) => (u.id === user.id ? { ...u, status: newStatus } : u)))
//     addToast({
//       title: newStatus === "BANNED" ? "User Banned" : "User Unbanned",
//       description: `${user.username} has been ${newStatus === "BANNED" ? "banned" : "unbanned"}.`,
//       type: newStatus === "BANNED" ? "error" : "success",
//     })
//   }

//   const handleSaveUser = (userData: User) => {
//     if (dialogMode === "add") {
//       setUsers([...users, userData])
//       addToast({
//         title: "User Added",
//         description: `${userData.username} has been successfully added.`,
//         type: "success",
//       })
//     } else {
//       setUsers(users.map((user) => (user.id === userData.id ? userData : user)))
//       addToast({
//         title: "User Updated",
//         description: `${userData.username} has been successfully updated.`,
//         type: "success",
//       })
//     }
//   }

//   const handleSaveRole = (userId: string, newRole: string) => {
//     const user = users.find((u) => u.id === userId)
//     setUsers(users.map((u) => (u.id === userId ? { ...u, role: newRole } : u)))
//     addToast({
//       title: "Role Changed",
//       description: `${user?.username}'s role has been changed to ${newRole}.`,
//       type: "success",
//     })
//   }

//   const handleDeleteUser = (userId: string) => {
//     const user = users.find((u) => u.id === userId)
//     setUsers(users.filter((user) => user.id !== userId))
//     addToast({
//       title: "User Deleted",
//       description: `${user?.username} has been successfully deleted.`,
//       type: "error",
//     })
//   }

//   const getStatusVariant = (status: string): "default" | "secondary" | "destructive" | "warning" => {
//     switch (status) {
//       case "ACTIVE":
//         return "default"
//       case "PENDING":
//         return "warning"
//       case "SUSPENDED":
//       case "BANNED":
//         return "destructive"
//       default:
//         return "secondary"
//     }
//   }

//   const getRoleVariant = (role: string): "default" | "secondary" | "destructive" | "warning" => {
//     switch (role) {
//       case "ADMIN":
//         return "destructive"
//       case "CREATOR":
//         return "secondary"
//       default:
//         return "default"
//     }
//   }

//   if (isLoading) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
//           <p className="mt-4 text-gray-600">Loading users...</p>
//         </div>
//       </div>
//     )
//   }

//   if (error) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//         <div className="text-center">
//           <div className="text-red-600 text-xl font-semibold">Error loading users</div>
//           <p className="mt-2 text-gray-600">Please try again later</p>
//         </div>
//       </div>
//     )
//   }

//   return (
//     <div className="min-h-screen bg-gray-50">
//       <ToastContainer toasts={toasts} removeToast={removeToast} />

//       <div className="max-w-7xl mx-auto p-6">
//         <div className="mb-8">
//           <div className="flex justify-between items-start">
//             <div>
//               <h1 className="text-3xl font-bold text-gray-900 mb-2">User Management</h1>
//               <p className="text-gray-600">Manage user accounts, roles, and permissions across your platform</p>
//             </div>
//             <Button onClick={handleAddUser} variant="primary">
//               <Plus className="h-4 w-4" />
//               Add User
//             </Button>
//           </div>
//         </div>

//         <div className="bg-white rounded-xl shadow-sm mb-6 overflow-hidden">
//           <div className="p-6 border-b border-gray-200">
//             <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
//               <h2 className="text-lg font-semibold text-gray-900">All Users ({filteredAndSortedUsers.length})</h2>

//               <div className="flex flex-col sm:flex-row gap-3">
//                 <div className="relative">
//                   <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
//                   <input
//                     type="text"
//                     placeholder="Search users..."
//                     value={searchQuery}
//                     onChange={(e) => setSearchQuery(e.target.value)}
//                     className="pl-10 pr-4 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-full sm:w-64"
//                   />
//                 </div>

//                 <div className="relative">
//                   <Filter className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
//                   <select
//                     value={roleFilter}
//                     onChange={(e) => setRoleFilter(e.target.value)}
//                     className="appearance-none pl-10 pr-8 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
//                   >
//                     <option value="all">All Roles</option>
//                     <option value="admin">Admin</option>
//                     <option value="creator">Creator</option>
//                     <option value="user">User</option>
//                   </select>
//                   <ChevronDown className="w-4 h-4 text-gray-400 absolute right-2 top-1/2 transform -translate-y-1/2 pointer-events-none" />
//                 </div>

//                 <div className="relative">
//                   <Filter className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
//                   <select
//                     value={statusFilter}
//                     onChange={(e) => setStatusFilter(e.target.value)}
//                     className="appearance-none pl-10 pr-8 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
//                   >
//                     <option value="all">All Status</option>
//                     <option value="active">Active</option>
//                     <option value="pending">Pending</option>
//                     <option value="suspended">Suspended</option>
//                     <option value="banned">Banned</option>
//                   </select>
//                   <ChevronDown className="w-4 h-4 text-gray-400 absolute right-2 top-1/2 transform -translate-y-1/2 pointer-events-none" />
//                 </div>

//                 <div className="relative">
//                   <ArrowUpDown className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
//                   <select
//                     value={sortBy}
//                     onChange={(e) => setSortBy(e.target.value)}
//                     className="appearance-none pl-10 pr-8 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
//                   >
//                     <option value="id-asc">ID: Low to High</option>
//                     <option value="id-desc">ID: High to Low</option>
//                     <option value="username-asc">Username: A to Z</option>
//                     <option value="username-desc">Username: Z to A</option>
//                     <option value="random">Random</option>
//                   </select>
//                   <ChevronDown className="w-4 h-4 text-gray-400 absolute right-2 top-1/2 transform -translate-y-1/2 pointer-events-none" />
//                 </div>
//               </div>
//             </div>
//           </div>

//           <div className="max-h-[600px] overflow-y-auto scroll-smooth">
//             <Table>
//               <thead className="sticky top-0 z-20">
//                 <tr>
//                   <TableHead>ID</TableHead>
//                   <TableHead>User</TableHead>
//                   <TableHead>Role</TableHead>
//                   <TableHead>Status</TableHead>
//                   <TableHead>Actions</TableHead>
//                 </tr>
//               </thead>
//               <tbody>
//                 {paginatedUsers.map((user) => (
//                   <TableRow key={user.id}>
//                     <TableCell className="font-medium text-gray-600">#{user.id}</TableCell>
//                     <TableCell>
//                       <div className="flex items-center">
//                         {user.image_url ? (
//                           <Image
//                             src={user.image_url}
//                             alt={user.username}
//                             width={40}
//                             height={40}
//                             className="rounded-full mr-3 object-cover flex-shrink-0"
//                           />
//                         ) : (
//                           <div className="h-10 w-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-white font-medium text-sm mr-3 flex-shrink-0">
//                             {user.username.charAt(0).toUpperCase()}
//                           </div>
//                         )}
//                         <div className="min-w-0">
//                           <div className="font-medium text-gray-900 truncate">{user.username}</div>
//                           <div className="text-sm text-gray-500 truncate">{user.email}</div>
//                         </div>
//                       </div>
//                     </TableCell>
//                     <TableCell>
//                       <Badge variant={getRoleVariant(user.role)}>{user.role}</Badge>
//                     </TableCell>
//                     <TableCell>
//                       <Badge variant={getStatusVariant(user.status)}>{user.status}</Badge>
//                     </TableCell>

//                     <TableCell>
//                       <DropdownMenu
//                         trigger={
//                           <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0">
//                             <MoreHorizontal className="h-4 w-4 text-gray-500" />
//                           </button>
//                         }
//                       >
//                         <DropdownItem onClick={() => handleEditUser(user)}>
//                           <Edit className="h-4 w-4" />
//                           Edit User
//                         </DropdownItem>
//                         <DropdownItem onClick={() => handleChangeRole(user)}>
//                           <Shield className="h-4 w-4" />
//                           Change Role
//                         </DropdownItem>
//                         <DropdownItem
//                           onClick={() => handleSuspendUser(user)}
//                           className={
//                             user.status === "SUSPENDED"
//                               ? "text-green-600 hover:bg-green-50"
//                               : "text-orange-600 hover:bg-orange-50"
//                           }
//                         >
//                           <UserX className="h-4 w-4" />
//                           {user.status === "SUSPENDED" ? "Unsuspend User" : "Suspend User"}
//                         </DropdownItem>
//                         <DropdownItem
//                           onClick={() => handleBanUser(user)}
//                           className={
//                             user.status === "BANNED" ? "text-green-600 hover:bg-green-50" : "text-red-600 hover:bg-red-50"
//                           }
//                         >
//                           <Ban className="h-4 w-4" />
//                           {user.status === "BANNED" ? "Unban User" : "Ban User"}
//                         </DropdownItem>
//                         <DropdownItem
//                           onClick={() => handleDeleteUser(user.id)}
//                           className="text-red-600 hover:bg-red-50 border-t border-gray-100"
//                         >
//                           <Trash2 className="h-4 w-4" />
//                           Delete User
//                         </DropdownItem>
//                       </DropdownMenu>
//                     </TableCell>
//                   </TableRow>
//                 ))}
//               </tbody>
//             </Table>
//           </div>

//           {filteredAndSortedUsers.length > itemsPerPage && (
//             <div className="px-6 py-4 border-t border-gray-100 bg-gray-50">
//               <div className="flex items-center justify-between">
//                 <p className="text-sm text-gray-600">
//                   Showing {(currentPage - 1) * itemsPerPage + 1} to{" "}
//                   {Math.min(currentPage * itemsPerPage, filteredAndSortedUsers.length)} of{" "}
//                   {filteredAndSortedUsers.length} users
//                 </p>
//                 <div className="flex gap-2">
//                   <Button
//                     onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
//                     disabled={currentPage === 1}
//                     variant="secondary"
//                   >
//                     Previous
//                   </Button>
//                   {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
//                     <Button
//                       key={page}
//                       onClick={() => setCurrentPage(page)}
//                       variant={currentPage === page ? "primary" : "secondary"}
//                     >
//                       {page}
//                     </Button>
//                   ))}
//                   <Button
//                     onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
//                     disabled={currentPage === totalPages}
//                     variant="secondary"
//                   >
//                     Next
//                   </Button>
//                 </div>
//               </div>
//             </div>
//           )}

//           {paginatedUsers.length === 0 && (
//             <div className="text-center py-16">
//               <p className="text-gray-500 text-lg font-medium">No users found matching your criteria</p>
//               <p className="text-gray-400 text-sm mt-2">Try adjusting your search or filter settings</p>
//             </div>
//           )}
//         </div>

//         <UserDialog
//           user={editingUser}
//           open={isDialogOpen}
//           onClose={() => {
//             setIsDialogOpen(false)
//             setEditingUser(null)
//           }}
//           onSave={handleSaveUser}
//           mode={dialogMode}
//         />

//         <RoleChangeDialog
//           user={roleChangeUser}
//           open={isRoleDialogOpen}
//           onClose={() => {
//             setIsRoleDialogOpen(false)
//             setRoleChangeUser(null)
//           }}
//           onSave={handleSaveRole}
//         />
//       </div>

//       <style jsx>{`
//         .scroll-smooth {
//           scroll-behavior: smooth;
//           -webkit-overflow-scrolling: touch;
//         }
//         .scroll-smooth::-webkit-scrollbar {
//           width: 8px;
//           height: 8px;
//         }
//         .scroll-smooth::-webkit-scrollbar-track {
//           background: #f1f5f9;
//           border-radius: 4px;
//         }
//         .scroll-smooth::-webkit-scrollbar-thumb {
//           background: #cbd5e1;
//           border-radius: 4px;
//         }
//         .scroll-smooth::-webkit-scrollbar-thumb:hover {
//           background: #94a3b8;
//         }
//       `}</style>
//     </div>
//   )
// }

"use client"

import { useState, useEffect, useMemo } from "react"
import { Plus } from "lucide-react"
import { useGetAllUsersQuery } from "@/lib/services/admin/getAllUser-admin"
import { Button } from "@/components/page/user-management/features/Button"
import { ToastContainer, Toast } from "@/components/page/user-management/features/ToastContainer"
import { UserDialog } from "@/components/page/user-management/features/UserDialog"
import { RoleChangeDialog } from "@/components/page/user-management/features/RoleChangeDialog"
import { UserTable } from "@/components/page/user-management/features/UserTable"
import { SearchAndFilters } from "@/components/page/user-management/features/SearchAndFilters"
import { Pagination } from "@/components/page/user-management/features/Pagination"
import { LoadingState } from "@/components/page/user-management/features/LoadingState"
import { ErrorState } from "@/components/page/user-management/features/ErrorState"
import { EmptyState } from "@/components/page/user-management/features/EmptyState"
import { transformUserData } from "@/components/page/user-management/utils/transformUserData"
import type { User } from "@/components/page/user-management/types/User"


export default function UserManagementPage() {
  const { data: apiUsers, isLoading, error } = useGetAllUsersQuery()
  const [users, setUsers] = useState<User[]>([])
  const [editingUser, setEditingUser] = useState<User | null>(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [dialogMode, setDialogMode] = useState<"add" | "edit">("edit")
  const [roleChangeUser, setRoleChangeUser] = useState<User | null>(null)
  const [isRoleDialogOpen, setIsRoleDialogOpen] = useState(false)
  const [toasts, setToasts] = useState<Toast[]>([])

  const [searchQuery, setSearchQuery] = useState("")
  const [roleFilter, setRoleFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")
  const [sortBy, setSortBy] = useState("id-asc")
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 10

  useEffect(() => {
    if (apiUsers) {
      setUsers(transformUserData(apiUsers))
    }
  }, [apiUsers])

  const filteredAndSortedUsers = useMemo(() => {
    let result = [...users]

    if (searchQuery) {
      result = result.filter(
        (user) =>
          user.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
          user.email.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    }

    if (roleFilter !== "all") {
      result = result.filter((user) => user.role.toLowerCase() === roleFilter)
    }

    if (statusFilter !== "all") {
      result = result.filter((user) => user.status.toLowerCase() === statusFilter)
    }

    switch (sortBy) {
      case "username-asc":
        result.sort((a, b) => a.username.localeCompare(b.username))
        break
      case "username-desc":
        result.sort((a, b) => b.username.localeCompare(a.username))
        break
      case "id-asc":
        result.sort((a, b) => Number.parseInt(a.id) - Number.parseInt(b.id))
        break
      case "id-desc":
        result.sort((a, b) => Number.parseInt(b.id) - Number.parseInt(a.id))
        break
      case "random":
        result.sort(() => Math.random() - 0.5)
        break
      default:
        break
    }

    return result
  }, [users, searchQuery, roleFilter, statusFilter, sortBy])

  const totalPages = Math.ceil(filteredAndSortedUsers.length / itemsPerPage)
  const paginatedUsers = filteredAndSortedUsers.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  )

  useEffect(() => {
    setCurrentPage(1)
  }, [searchQuery, roleFilter, statusFilter, sortBy])

  const addToast = (toast: Omit<Toast, "id">) => {
    const id = new Date().getTime()
    setToasts((prev) => [...prev, { ...toast, id }])
  }

  const removeToast = (id: number) => setToasts((prev) => prev.filter((t) => t.id !== id))

  const handleEditUser = (user: User) => {
    setEditingUser(user)
    setDialogMode("edit")
    setIsDialogOpen(true)
  }

  const handleAddUser = () => {
    setEditingUser(null)
    setDialogMode("add")
    setIsDialogOpen(true)
  }

  const handleChangeRole = (user: User) => {
    setRoleChangeUser(user)
    setIsRoleDialogOpen(true)
  }

  const handleSuspendUser = (user: User) => {
    const newStatus = user.status === "SUSPENDED" ? "ACTIVE" : "SUSPENDED"
    setUsers(users.map((u) => (u.id === user.id ? { ...u, status: newStatus } : u)))
    addToast({
      title: newStatus === "SUSPENDED" ? "User Suspended" : "User Unsuspended",
      description: `${user.username} has been ${newStatus === "SUSPENDED" ? "suspended" : "reactivated"}.`,
      type: newStatus === "SUSPENDED" ? "warning" : "success",
    })
  }

  const handleBanUser = (user: User) => {
    const newStatus = user.status === "BANNED" ? "ACTIVE" : "BANNED"
    setUsers(users.map((u) => (u.id === user.id ? { ...u, status: newStatus } : u)))
    addToast({
      title: newStatus === "BANNED" ? "User Banned" : "User Unbanned",
      description: `${user.username} has been ${newStatus === "BANNED" ? "banned" : "unbanned"}.`,
      type: newStatus === "BANNED" ? "error" : "success",
    })
  }

  const handleSaveUser = (userData: User) => {
    if (dialogMode === "add") {
      setUsers([...users, userData])
      addToast({
        title: "User Added",
        description: `${userData.username} has been successfully added.`,
        type: "success",
      })
    } else {
      setUsers(users.map((user) => (user.id === userData.id ? userData : user)))
      addToast({
        title: "User Updated",
        description: `${userData.username} has been successfully updated.`,
        type: "success",
      })
    }
  }

  const handleSaveRole = (userId: string, newRole: string) => {
    const user = users.find((u) => u.id === userId)
    setUsers(
      users.map((u) =>
        u.id === userId ? { ...u, role: newRole as "ADMIN" | "CREATOR" | "USER" } : u,
      ),
    )
    addToast({
      title: "Role Changed",
      description: `${user?.username}'s role has been changed to ${newRole}.`,
      type: "success",
    })
  }

  const handleDeleteUser = (userId: string) => {
    const user = users.find((u) => u.id === userId)
    setUsers(users.filter((user) => user.id !== userId))
    addToast({
      title: "User Deleted",
      description: `${user?.username} has been successfully deleted.`,
      type: "error",
    })
  }

  if (isLoading) return <LoadingState />
  if (error) return <ErrorState />

  return (
    <div className="min-h-screen bg-gray-50">
      <ToastContainer toasts={toasts} removeToast={removeToast} />

      <div className="max-w-7xl mx-auto p-6">
        {/* Header */}
        <div className="mb-8">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">User Management</h1>
              <p className="text-gray-600">
                Manage user accounts, roles, and permissions across your platform
              </p>
            </div>
            <Button onClick={handleAddUser} variant="primary">
              <Plus className="h-4 w-4" />
              Add User
            </Button>
          </div>
        </div>

        {/* Main Content */}
        <div className="bg-white rounded-xl shadow-sm mb-6 overflow-hidden">
          {/* Filters */}
          <SearchAndFilters
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            roleFilter={roleFilter}
            onRoleFilterChange={setRoleFilter}
            statusFilter={statusFilter}
            onStatusFilterChange={setStatusFilter}
            sortBy={sortBy}
            onSortChange={setSortBy}
            totalUsers={filteredAndSortedUsers.length}
          />

          {/* Table */}
          {paginatedUsers.length > 0 ? (
            <>
              <UserTable
                users={paginatedUsers}
                onEdit={handleEditUser}
                onChangeRole={handleChangeRole}
                onSuspend={handleSuspendUser}
                onBan={handleBanUser}
                onDelete={handleDeleteUser}
              />

              {/* Pagination */}
              {filteredAndSortedUsers.length > itemsPerPage && (
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  itemsPerPage={itemsPerPage}
                  totalItems={filteredAndSortedUsers.length}
                  onPageChange={setCurrentPage}
                />
              )}
            </>
          ) : (
            <EmptyState />
          )}
        </div>

        {/* Dialogs */}
        <UserDialog
          user={editingUser}
          open={isDialogOpen}
          onClose={() => {
            setIsDialogOpen(false)
            setEditingUser(null)
          }}
          onSave={handleSaveUser}
          mode={dialogMode}
        />

        <RoleChangeDialog
          user={roleChangeUser}
          open={isRoleDialogOpen}
          onClose={() => {
            setIsRoleDialogOpen(false)
            setRoleChangeUser(null)
          }}
          onSave={handleSaveRole}
        />
      </div>
    </div>
  )
}