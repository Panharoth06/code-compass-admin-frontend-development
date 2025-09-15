// "use client"

// import { useState } from "react"

// interface User {
//   user: string
//   email: string
//   role: "Creator" | "User"
//   status: "Active" | "Pending" | "Suspended"
// }

// interface DataTableProps {
//   title: string
//   usersData: User[]
//   creatorsData: User[]
// }

// const getStatusColor = (status: string) => {
//   switch (status) {
//     case "Active":
//       return "bg-blue-500 text-white"
//     case "Pending":
//       return "bg-yellow-500 text-white"
//     case "Suspended":
//       return "bg-red-500 text-white"
//     default:
//       return "bg-gray-300 text-gray-800"
//   }
// }

// export function DataTable({ title, usersData, creatorsData }: DataTableProps) {
//   const [activeTab, setActiveTab] = useState<"users" | "creators">("users")

//   const renderTable = (data: User[]) => (
//     <div className="overflow-x-auto">
//       <table className="w-full">
//         <thead>
//           <tr className="border-b border-gray-200">
//             <th className="text-left py-3 px-4 font-semibold text-gray-900">User</th>
//             <th className="text-left py-3 px-4 font-semibold text-gray-900">Email</th>
//             <th className="text-left py-3 px-4 font-semibold text-gray-900">Role</th>
//             <th className="text-left py-3 px-4 font-semibold text-gray-900">Status</th>
//           </tr>
//         </thead>
//         <tbody>
//           {data.map((item, index) => (
//             <tr
//               key={index}
//               className="border-b border-gray-200 hover:bg-gray-50 transition-colors cursor-pointer"
//             >
//               <td className="py-3 px-4 font-medium text-gray-900">{item.user}</td>
//               <td className="py-3 px-4 text-gray-600">{item.email}</td>
//               <td className="py-3 px-4">
//                 <span
//                   className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
//                     item.role === "Creator"
//                       ? "bg-blue-500 text-white"
//                       : "bg-gray-200 text-gray-800"
//                   }`}
//                 >
//                   {item.role}
//                 </span>
//               </td>
//               <td className="py-3 px-4">
//                 <span
//                   className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
//                     item.status
//                   )}`}
//                 >
//                   {item.status}
//                 </span>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   )

//   return (
//     <div className="bg-white border border-gray-200 rounded-lg shadow-sm">
//       {/* Header */}
//       <div className="border-b border-gray-200 px-6 py-4">
//         <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
//       </div>

//       {/* Content */}
//       <div className="p-6">
//         {/* Tabs */}
//         <div className="grid grid-cols-2 w-full rounded-md border border-gray-200 overflow-hidden">
//           <button
//             onClick={() => setActiveTab("users")}
//             className={`py-2 text-sm font-medium ${
//               activeTab === "users"
//                 ? "bg-blue-500 text-white"
//                 : "bg-white text-gray-700 hover:bg-gray-50"
//             }`}
//           >
//             Users' Reports
//           </button>
//           <button
//             onClick={() => setActiveTab("creators")}
//             className={`py-2 text-sm font-medium ${
//               activeTab === "creators"
//                 ? "bg-blue-500 text-white"
//                 : "bg-white text-gray-700 hover:bg-gray-50"
//             }`}
//           >
//             Creators' Requests
//           </button>
//         </div>

//         {/* Tab Content */}
//         <div className="mt-4">
//           {activeTab === "users" && renderTable(usersData)}
//           {activeTab === "creators" && renderTable(creatorsData)}
//         </div>
//       </div>
//     </div>
//   )
// }
