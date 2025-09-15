// "use client"

// import { useState } from "react"
// import { LucideIcon, Search, MoreHorizontal, UserCheck, UserX, Edit, Trash2, Shield } from "lucide-react"

// interface User {
//   id: string
//   user: string
//   email: string
//   role: "Creator" | "User" | "Admin"
//   status: "Active" | "Pending" | "Suspended" | "Banned"
//   joinDate: string
//   lastActive: string
// }

// interface UserManagementTableProps {
//   users: User[]
//   onEditUser: (user: User) => void
//   onDeleteUser: (userId: string) => void
//   onChangeRole: (userId: string, role: string) => void
//   onChangeStatus: (userId: string, status: string) => void
//   onVerifyCreator: (userId: string) => void
// }

// // Badge helper
// const getRoleBadgeVariant = (role: string) => {
//   switch (role) {
//     case "Admin":
//       return "bg-red-500 text-white"
//     case "Creator":
//       return "bg-blue-500 text-white"
//     case "User":
//       return "bg-gray-300 text-gray-800"
//     default:
//       return "bg-gray-200 text-gray-700"
//   }
// }

// const getStatusBadgeVariant = (status: string) => {
//   switch (status) {
//     case "Active":
//       return "bg-green-500 text-white"
//     case "Pending":
//       return "bg-yellow-500 text-white"
//     case "Suspended":
//       return "bg-orange-500 text-white"
//     case "Banned":
//       return "bg-red-700 text-white"
//     default:
//       return "bg-gray-200 text-gray-700"
//   }
// }

// // Simple Dropdown component
// const Dropdown = ({
//   trigger,
//   children,
// }: {
//   trigger: React.ReactNode
//   children: React.ReactNode
// }) => {
//   const [open, setOpen] = useState(false)
//   return (
//     <div className="relative inline-block text-left">
//       <div onClick={() => setOpen(!open)}>{trigger}</div>
//       {open && (
//         <div className="absolute right-0 mt-2 w-56 bg-white border border-gray-200 rounded shadow-lg z-10">
//           <div className="py-1">{children}</div>
//         </div>
//       )}
//     </div>
//   )
// }

// const DropdownItem = ({
//   onClick,
//   children,
//   className,
// }: {
//   onClick?: () => void
//   children: React.ReactNode
//   className?: string
// }) => (
//   <button
//     onClick={onClick}
//     className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-100 ${className || ""}`}
//   >
//     {children}
//   </button>
// )

// export function UserManagementTable({
//   users,
//   onEditUser,
//   onDeleteUser,
//   onChangeRole,
//   onChangeStatus,
//   onVerifyCreator,
// }: UserManagementTableProps) {
//   const [searchTerm, setSearchTerm] = useState("")
//   const [roleFilter, setRoleFilter] = useState("All")
//   const [statusFilter, setStatusFilter] = useState("All")

//   const filteredUsers = users.filter((user) => {
//     const matchesSearch =
//       user.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       user.email.toLowerCase().includes(searchTerm.toLowerCase())
//     const matchesRole = roleFilter === "All" || user.role === roleFilter
//     const matchesStatus = statusFilter === "All" || user.status === statusFilter
//     return matchesSearch && matchesRole && matchesStatus
//   })

//   return (
//     <div className="bg-white border border-gray-200 rounded shadow overflow-x-auto">
//       <div className="p-4 flex flex-col sm:flex-row gap-4 items-center justify-between">
//         <div className="relative flex-1">
//           <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
//           <input
//             type="text"
//             placeholder="Search users..."
//             value={searchTerm}
//             onChange={(e) => setSearchTerm(e.target.value)}
//             className="pl-10 pr-3 py-2 border border-gray-300 rounded w-full"
//           />
//         </div>
//         <div className="flex gap-2">
//           <select
//             value={roleFilter}
//             onChange={(e) => setRoleFilter(e.target.value)}
//             className="px-3 py-2 border border-gray-300 rounded"
//           >
//             <option value="All">All Roles</option>
//             <option value="Admin">Admin</option>
//             <option value="Creator">Creator</option>
//             <option value="User">User</option>
//           </select>
//           <select
//             value={statusFilter}
//             onChange={(e) => setStatusFilter(e.target.value)}
//             className="px-3 py-2 border border-gray-300 rounded"
//           >
//             <option value="All">All Status</option>
//             <option value="Active">Active</option>
//             <option value="Pending">Pending</option>
//             <option value="Suspended">Suspended</option>
//             <option value="Banned">Banned</option>
//           </select>
//         </div>
//       </div>

//       <table className="w-full text-left border-collapse">
//         <thead className="bg-gray-100">
//           <tr>
//             <th className="py-3 px-4 font-semibold text-gray-700">User</th>
//             <th className="py-3 px-4 font-semibold text-gray-700">Email</th>
//             <th className="py-3 px-4 font-semibold text-gray-700">Role</th>
//             <th className="py-3 px-4 font-semibold text-gray-700">Status</th>
//             <th className="py-3 px-4 font-semibold text-gray-700">Join Date</th>
//             <th className="py-3 px-4 font-semibold text-gray-700">Last Active</th>
//             <th className="py-3 px-4 font-semibold text-gray-700">Actions</th>
//           </tr>
//         </thead>
//         <tbody>
//           {filteredUsers.map((user) => (
//             <tr key={user.id} className="border-t hover:bg-gray-50">
//               <td className="py-3 px-4 font-medium">{user.user}</td>
//               <td className="py-3 px-4 text-gray-500">{user.email}</td>
//               <td className="py-3 px-4">
//                 <span
//                   className={`px-2 py-1 rounded text-xs font-medium ${getRoleBadgeVariant(
//                     user.role
//                   )}`}
//                 >
//                   {user.role}
//                 </span>
//               </td>
//               <td className="py-3 px-4">
//                 <span
//                   className={`px-2 py-1 rounded text-xs font-medium ${getStatusBadgeVariant(
//                     user.status
//                   )}`}
//                 >
//                   {user.status}
//                 </span>
//               </td>
//               <td className="py-3 px-4 text-gray-500">{user.joinDate}</td>
//               <td className="py-3 px-4 text-gray-500">{user.lastActive}</td>
//               <td className="py-3 px-4">
//                 <Dropdown
//                   trigger={
//                     <button className="p-1 rounded hover:bg-gray-200">
//                       <MoreHorizontal className="h-4 w-4" />
//                     </button>
//                   }
//                 >
//                   <DropdownItem onClick={() => onEditUser(user)}>
//                     <Edit className="h-4 w-4 inline mr-2" />
//                     Edit User
//                   </DropdownItem>
//                   {user.role === "Creator" && user.status === "Pending" && (
//                     <DropdownItem onClick={() => onVerifyCreator(user.id)}>
//                       <UserCheck className="h-4 w-4 inline mr-2" />
//                       Verify Creator
//                     </DropdownItem>
//                   )}
//                   <DropdownItem
//                     onClick={() =>
//                       onChangeRole(user.id, user.role === "Creator" ? "User" : "Creator")
//                     }
//                   >
//                     <Shield className="h-4 w-4 inline mr-2" />
//                     Change Role
//                   </DropdownItem>
//                   {user.status === "Active" ? (
//                     <DropdownItem onClick={() => onChangeStatus(user.id, "Suspended")}>
//                       <UserX className="h-4 w-4 inline mr-2" />
//                       Suspend User
//                     </DropdownItem>
//                   ) : (
//                     <DropdownItem onClick={() => onChangeStatus(user.id, "Active")}>
//                       <UserCheck className="h-4 w-4 inline mr-2" />
//                       Activate User
//                     </DropdownItem>
//                   )}
//                   <DropdownItem onClick={() => onChangeStatus(user.id, "Banned")} className="text-red-700">
//                     <UserX className="h-4 w-4 inline mr-2" />
//                     Ban User
//                   </DropdownItem>
//                   <DropdownItem onClick={() => onDeleteUser(user.id)} className="text-red-700">
//                     <Trash2 className="h-4 w-4 inline mr-2" />
//                     Delete User
//                   </DropdownItem>
//                 </Dropdown>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>

//       {filteredUsers.length === 0 && (
//         <div className="text-center py-8 text-gray-500">No users found matching your criteria.</div>
//       )}
//     </div>
//   )
// }
