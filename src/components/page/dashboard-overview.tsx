// "use client"

// import React from "react"
// import {
//   LineChart,
//   Line,
//   BarChart,
//   Bar,
//   PieChart,
//   Pie,
//   Cell,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   ResponsiveContainer,
// } from "recharts"
// import { Users, UserCheck, FileText, AlertTriangle, TrendingUp, Zap, Eye, Filter } from "lucide-react"

// // Type definitions
// interface CardProps {
//   children: React.ReactNode
//   className?: string
//   glow?: boolean
// }

// interface CardHeaderProps {
//   children: React.ReactNode
//   className?: string
// }

// interface CardContentProps {
//   children: React.ReactNode
//   className?: string
// }

// interface CardTitleProps {
//   children: React.ReactNode
//   className?: string
// }

// interface CardDescriptionProps {
//   children: React.ReactNode
//   className?: string
// }

// interface BadgeProps {
//   children: React.ReactNode
//   variant?: "default" | "destructive" | "secondary" | "outline"
//   className?: string
//   pulse?: boolean
// }

// interface ButtonProps {
//   children: React.ReactNode
//   variant?: "default" | "outline"
//   size?: "default" | "sm"
//   className?: string
//   onClick?: () => void
//   [key: string]: unknown
// }

// interface TableProps {
//   children: React.ReactNode
//   className?: string
// }

// interface TableRowProps {
//   children: React.ReactNode
//   className?: string
// }

// interface TableHeadProps {
//   children: React.ReactNode
//   className?: string
// }

// interface TableCellProps {
//   children: React.ReactNode
//   className?: string
// }

// interface AnimatedNumberProps {
//   value: number
//   duration?: number
// }

// // Modern Custom Components with Glassmorphism
// const Card: React.FC<CardProps> = ({ children, className = "", glow = false }) => (
//   <div className={`
//     relative bg-white/70 backdrop-blur-xl border border-white/20 rounded-2xl shadow-xl 
//     hover:shadow-2xl transition-all duration-500 hover:scale-[1.02] hover:bg-white/80
//     ${glow ? 'shadow-2xl shadow-blue-500/20 border-blue-200/30' : ''}
//     before:absolute before:inset-0 before:rounded-2xl before:bg-gradient-to-br before:from-white/10 before:to-transparent before:pointer-events-none
//     ${className}
//   `}>
//     {children}
//   </div>
// )

// const CardHeader: React.FC<CardHeaderProps> = ({ children, className = "" }) => (
//   <div className={`p-8 pb-4 ${className}`}>
//     {children}
//   </div>
// )

// const CardContent: React.FC<CardContentProps> = ({ children, className = "" }) => (
//   <div className={`p-8 pt-0 ${className}`}>
//     {children}
//   </div>
// )

// const CardTitle: React.FC<CardTitleProps> = ({ children, className = "" }) => (
//   <h3 className={`text-xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent ${className}`}>
//     {children}
//   </h3>
// )

// const CardDescription: React.FC<CardDescriptionProps> = ({ children, className = "" }) => (
//   <p className={`text-gray-600 mt-2 font-medium ${className}`}>
//     {children}
//   </p>
// )

// const Badge: React.FC<BadgeProps> = ({ children, variant = "default", className = "", pulse = false }) => {
//   const variants = {
//     default: "bg-gradient-to-r from-emerald-400 to-emerald-600 text-white shadow-lg shadow-emerald-500/25",
//     destructive: "bg-gradient-to-r from-red-400 to-red-600 text-white shadow-lg shadow-red-500/25",
//     secondary: "bg-gradient-to-r from-slate-400 to-slate-600 text-white shadow-lg shadow-slate-500/25",
//     outline: "bg-white/80 backdrop-blur-sm text-gray-700 border border-gray-300/50 shadow-md"
//   }
  
//   return (
//     <span className={`
//       inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold transition-all duration-300 hover:scale-110
//       ${variants[variant]} ${className} ${pulse ? 'animate-pulse' : ''}
//     `}>
//       {children}
//     </span>
//   )
// }

// const Button: React.FC<ButtonProps> = ({ children, variant = "default", size = "default", className = "", onClick, ...props }) => {
//   const variants = {
//     default: "bg-gradient-to-r from-blue-600 to-indigo-700 text-white hover:from-blue-700 hover:to-indigo-800 shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/40",
//     outline: "bg-white/80 backdrop-blur-sm border border-gray-200/50 text-gray-700 hover:bg-white hover:shadow-lg",
//   }
  
//   const sizes = {
//     default: "px-6 py-3 text-sm",
//     sm: "px-4 py-2 text-sm",
//   }
  
//   return (
//     <button
//       className={`
//         inline-flex items-center justify-center rounded-xl font-semibold transition-all duration-300 
//         focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:ring-offset-2 
//         disabled:opacity-50 disabled:pointer-events-none hover:scale-105 active:scale-95
//         ${variants[variant]} ${sizes[size]} ${className}
//       `}
//       onClick={onClick}
//       {...props}
//     >
//       {children}
//     </button>
//   )
// }

// const Table: React.FC<TableProps> = ({ children, className = "" }) => (
//   <div className="overflow-x-auto rounded-xl bg-white/50 backdrop-blur-sm">
//     <table className={`w-full table-auto ${className}`}>
//       {children}
//     </table>
//   </div>
// )

// const TableHeader: React.FC<{ children: React.ReactNode }> = ({ children }) => (
//   <thead className="bg-gradient-to-r from-gray-50/80 to-gray-100/80 backdrop-blur-sm">
//     {children}
//   </thead>
// )

// const TableBody: React.FC<{ children: React.ReactNode }> = ({ children }) => (
//   <tbody className="divide-y divide-gray-200/50">
//     {children}
//   </tbody>
// )

// const TableRow: React.FC<TableRowProps> = ({ children, className = "" }) => (
//   <tr className={`hover:bg-white/60 transition-colors duration-200 ${className}`}>
//     {children}
//   </tr>
// )

// const TableHead: React.FC<TableHeadProps> = ({ children, className = "" }) => (
//   <th className={`px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider ${className}`}>
//     {children}
//   </th>
// )

// const TableCell: React.FC<TableCellProps> = ({ children, className = "" }) => (
//   <td className={`px-6 py-4 whitespace-nowrap text-sm ${className}`}>
//     {children}
//   </td>
// )

// // Animated number counter
// const AnimatedNumber: React.FC<AnimatedNumberProps> = ({ value, duration = 2000 }) => {
//   const [displayValue, setDisplayValue] = React.useState(0)
  
//   React.useEffect(() => {
//     let startTime: number | null = null
//     const animate = (currentTime: number) => {
//       if (!startTime) startTime = currentTime
//       const progress = (currentTime - startTime) / duration
      
//       if (progress < 1) {
//         setDisplayValue(Math.floor(value * progress))
//         requestAnimationFrame(animate)
//       } else {
//         setDisplayValue(value)
//       }
//     }
//     requestAnimationFrame(animate)
//   }, [value, duration])
  
//   return <>{displayValue.toLocaleString()}</>
// }

// // Mock data (keeping your original data)
// const kpiData = {
//   totalUsers: 12543,
//   totalCreators: 1247,
//   totalProblems: 3891,
//   pendingRequests: 47,
// }

// const userGrowthData = [
//   { month: "Jan", users: 800 },
//   { month: "Feb", users: 2200 },
//   { month: "Mar", users: 2600 },
//   { month: "Apr", users: 2500 },
//   { month: "May", users: 3900 },
// ]

// const problemsCreatedData = [
//   { month: "Jan", problems: 1000 },
//   { month: "Feb", problems: 2500 },
//   { month: "Mar", problems: 2700 },
//   { month: "Apr", problems: 2600 },
//   { month: "May", problems: 3900 },
// ]

// const difficultyDistribution = [
//   { name: "Easy", value: 65, color: "#10b981" },
//   { name: "Medium", value: 20, color: "#f59e0b" },
//   { name: "Hard", value: 15, color: "#ef4444" },
// ]

// const userStatusData = [
//   { name: "Active", value: 85, color: "#10b981" },
//   { name: "Suspended", value: 15, color: "#f87171" },
// ]

// const recentUsers = [
//   {
//     id: "U001",
//     username: "alex_dev",
//     email: "alex@example.com",
//     role: "Creator",
//     joinDate: "2024-01-15",
//     status: "Active",
//   },
//   {
//     id: "U002",
//     username: "sarah_code",
//     email: "sarah@example.com",
//     role: "User",
//     joinDate: "2024-01-14",
//     status: "Active",
//   },
//   {
//     id: "U003",
//     username: "mike_algo",
//     email: "mike@example.com",
//     role: "Creator",
//     joinDate: "2024-01-13",
//     status: "Pending",
//   },
//   {
//     id: "U004",
//     username: "jenny_data",
//     email: "jenny@example.com",
//     role: "User",
//     joinDate: "2024-01-12",
//     status: "Active",
//   },
//   {
//     id: "U005",
//     username: "tom_ml",
//     email: "tom@example.com",
//     role: "Creator",
//     joinDate: "2024-01-11",
//     status: "Suspended",
//   },
// ]

// const creatorRequests = [
//   { id: "CR001", creator: "alex_dev", type: "Problem Creation", status: "Pending", date: "2024-01-15" },
//   { id: "CR002", creator: "sarah_code", type: "Badge Creation", status: "Approved", date: "2024-01-14" },
//   { id: "CR003", creator: "mike_algo", type: "Package Creation", status: "Under Review", date: "2024-01-13" },
//   { id: "CR004", creator: "jenny_data", type: "Role Upgrade", status: "Pending", date: "2024-01-12" },
// ]

// const reportedProblems = [
//   { id: "P001", title: "Binary Tree Traversal", creator: "alex_dev", reports: 3, status: "Under Review" },
//   { id: "P002", title: "Dynamic Programming Challenge", creator: "mike_algo", reports: 5, status: "Flagged" },
//   { id: "P003", title: "Graph Algorithms", creator: "sarah_code", reports: 2, status: "Resolved" },
//   { id: "P004", title: "Array Manipulation", creator: "tom_ml", reports: 7, status: "Urgent" },
// ]

// export default function DashboardOverview() {
//   return (
//     <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50 relative overflow-hidden">
//       {/* Animated background elements */}
//       <div className="absolute inset-0 overflow-hidden pointer-events-none">
//         <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-400/10 to-purple-600/10 rounded-full blur-3xl animate-pulse"></div>
//         <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-emerald-400/10 to-blue-600/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
//         <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-purple-400/5 to-pink-600/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '4s' }}></div>
//       </div>

//       <div className="relative z-10 p-8 space-y-8">
//         {/* Modern Header */}
//         <div className="flex items-center justify-between">
//           <div className="space-y-2">
//             <h1 className="text-5xl font-black bg-gradient-to-r from-gray-900 via-blue-900 to-purple-900 bg-clip-text text-transparent">
//               Admin Dashboard
//             </h1>
//             <p className="text-lg text-gray-600 font-medium">Manage your platform with comprehensive insights and controls</p>
//             <div className="flex items-center space-x-2 text-sm text-gray-500">
//               <Eye className="w-4 h-4" />
//               <span>Real-time monitoring active</span>
//               <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
//             </div>
//           </div>
//         </div>

//         {/* Modern KPI Cards */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
//           <Card glow={true} className="group">
//             <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
//               <CardTitle className="text-sm font-bold">Total Users</CardTitle>
//               <div className="p-3 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 shadow-lg group-hover:scale-110 transition-transform duration-300">
//                 <Users className="h-6 w-6 text-white" />
//               </div>
//             </CardHeader>
//             <CardContent>
//               <div className="text-3xl font-black bg-gradient-to-r from-blue-600 to-indigo-700 bg-clip-text text-transparent">
//                 <AnimatedNumber value={kpiData.totalUsers} />
//               </div>
//               <div className="flex items-center space-x-2 mt-2">
//                 <div className="flex items-center text-emerald-600">
//                   <TrendingUp className="w-4 h-4 mr-1" />
//                   <span className="text-sm font-semibold">+12.5%</span>
//                 </div>
//                 <span className="text-sm text-gray-500">from last month</span>
//               </div>
//             </CardContent>
//           </Card>

//           <Card className="group">
//             <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
//               <CardTitle className="text-sm font-bold">Total Creators</CardTitle>
//               <div className="p-3 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 shadow-lg group-hover:scale-110 transition-transform duration-300">
//                 <UserCheck className="h-6 w-6 text-white" />
//               </div>
//             </CardHeader>
//             <CardContent>
//               <div className="text-3xl font-black bg-gradient-to-r from-emerald-600 to-teal-700 bg-clip-text text-transparent">
//                 <AnimatedNumber value={kpiData.totalCreators} />
//               </div>
//               <div className="flex items-center space-x-2 mt-2">
//                 <div className="flex items-center text-emerald-600">
//                   <TrendingUp className="w-4 h-4 mr-1" />
//                   <span className="text-sm font-semibold">+8.2%</span>
//                 </div>
//                 <span className="text-sm text-gray-500">from last month</span>
//               </div>
//             </CardContent>
//           </Card>

//           <Card className="group">
//             <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
//               <CardTitle className="text-sm font-bold">Total Problems</CardTitle>
//               <div className="p-3 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-600 shadow-lg group-hover:scale-110 transition-transform duration-300">
//                 <FileText className="h-6 w-6 text-white" />
//               </div>
//             </CardHeader>
//             <CardContent>
//               <div className="text-3xl font-black bg-gradient-to-r from-purple-600 to-pink-700 bg-clip-text text-transparent">
//                 <AnimatedNumber value={kpiData.totalProblems} />
//               </div>
//               <div className="flex items-center space-x-2 mt-2">
//                 <div className="flex items-center text-emerald-600">
//                   <TrendingUp className="w-4 h-4 mr-1" />
//                   <span className="text-sm font-semibold">+15.3%</span>
//                 </div>
//                 <span className="text-sm text-gray-500">from last month</span>
//               </div>
//             </CardContent>
//           </Card>

//           <Card className="group">
//             <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
//               <CardTitle className="text-sm font-bold">Pending Requests</CardTitle>
//               <div className="p-3 rounded-2xl bg-gradient-to-br from-orange-500 to-red-600 shadow-lg group-hover:scale-110 transition-transform duration-300">
//                 <AlertTriangle className="h-6 w-6 text-white" />
//               </div>
//             </CardHeader>
//             <CardContent>
//               <div className="text-3xl font-black bg-gradient-to-r from-orange-600 to-red-700 bg-clip-text text-transparent">
//                 <AnimatedNumber value={kpiData.pendingRequests} />
//               </div>
//               <div className="flex items-center space-x-2 mt-2">
//                 <div className="flex items-center text-orange-600">
//                   <Zap className="w-4 h-4 mr-1" />
//                   <span className="text-sm font-semibold">+3</span>
//                 </div>
//                 <span className="text-sm text-gray-500">new today</span>
//               </div>
//             </CardContent>
//           </Card>
//         </div>

//         {/* Modern Charts Section */}
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
//           <Card className="group">
//             <CardHeader>
//               <CardTitle>User Growth</CardTitle>
//               <CardDescription>New users registered per month</CardDescription>
//             </CardHeader>
//             <CardContent>
//               <ResponsiveContainer width="100%" height={300}>
//                 <LineChart data={userGrowthData}>
//                   <defs>
//                     <linearGradient id="userGradient" x1="0" y1="0" x2="1" y2="0">
//                       <stop offset="0%" stopColor="#3b82f6" />
//                       <stop offset="100%" stopColor="#8b5cf6" />
//                     </linearGradient>
//                   </defs>
//                   <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
//                   <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#64748b" }} />
//                   <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#64748b" }} />
//                   <Tooltip
//                     contentStyle={{
//                       backgroundColor: "rgba(255, 255, 255, 0.95)",
//                       backdropFilter: "blur(10px)",
//                       border: "1px solid rgba(255, 255, 255, 0.2)",
//                       borderRadius: "16px",
//                       boxShadow: "0 8px 32px rgba(0, 0, 0, 0.1)",
//                     }}
//                   />
//                   <Line
//                     type="monotone"
//                     dataKey="users"
//                     stroke="url(#userGradient)"
//                     strokeWidth={4}
//                     dot={{ fill: "#3b82f6", strokeWidth: 3, r: 6 }}
//                     activeDot={{ r: 8, stroke: "#3b82f6", strokeWidth: 3, fill: "white" }}
//                     animationDuration={2000}
//                   />
//                 </LineChart>
//               </ResponsiveContainer>
//             </CardContent>
//           </Card>

//           <Card className="group">
//             <CardHeader>
//               <CardTitle>Problems Created</CardTitle>
//               <CardDescription>Problems submitted per month</CardDescription>
//             </CardHeader>
//             <CardContent>
//               <ResponsiveContainer width="100%" height={300}>
//                 <BarChart data={problemsCreatedData}>
//                   <defs>
//                     <linearGradient id="problemGradient" x1="0" y1="0" x2="0" y2="1">
//                       <stop offset="0%" stopColor="#10b981" />
//                       <stop offset="100%" stopColor="#059669" />
//                     </linearGradient>
//                   </defs>
//                   <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
//                   <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#64748b" }} />
//                   <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#64748b" }} />
//                   <Tooltip
//                     contentStyle={{
//                       backgroundColor: "rgba(255, 255, 255, 0.95)",
//                       backdropFilter: "blur(10px)",
//                       border: "1px solid rgba(255, 255, 255, 0.2)",
//                       borderRadius: "16px",
//                       boxShadow: "0 8px 32px rgba(0, 0, 0, 0.1)",
//                     }}
//                   />
//                   <Bar
//                     dataKey="problems"
//                     fill="url(#problemGradient)"
//                     radius={[8, 8, 0, 0]}
//                     animationDuration={1500}
//                     animationBegin={200}
//                   />
//                 </BarChart>
//               </ResponsiveContainer>
//             </CardContent>
//           </Card>

//           <Card className="group">
//             <CardHeader>
//               <CardTitle>Problems Difficulty Distribution</CardTitle>
//               <CardDescription>Breakdown by difficulty level</CardDescription>
//             </CardHeader>
//             <CardContent>
//               <ResponsiveContainer width="100%" height={300}>
//                 <PieChart>
//                   <Pie
//                     data={difficultyDistribution}
//                     cx="50%"
//                     cy="50%"
//                     innerRadius={70}
//                     outerRadius={110}
//                     paddingAngle={3}
//                     dataKey="value"
//                     animationBegin={0}
//                     animationDuration={1500}
//                   >
//                     {difficultyDistribution.map((entry, index) => (
//                       <Cell
//                         key={`cell-${index}`}
//                         fill={entry.color}
//                         className="hover:opacity-80 transition-opacity duration-300 drop-shadow-lg"
//                       />
//                     ))}
//                   </Pie>
//                   <Tooltip
//                     formatter={(value: number) => [`${value}%`, "Percentage"]}
//                     contentStyle={{
//                       backgroundColor: "rgba(255, 255, 255, 0.95)",
//                       backdropFilter: "blur(10px)",
//                       border: "1px solid rgba(255, 255, 255, 0.2)",
//                       borderRadius: "16px",
//                       boxShadow: "0 8px 32px rgba(0, 0, 0, 0.1)",
//                     }}
//                   />
//                 </PieChart>
//               </ResponsiveContainer>
//               <div className="flex justify-center mt-6 space-x-6">
//                 {difficultyDistribution.map((entry, index) => (
//                   <div key={index} className="flex items-center group cursor-pointer">
//                     <div 
//                       className="w-4 h-4 rounded-full mr-2 shadow-lg group-hover:scale-125 transition-transform duration-300" 
//                       style={{ backgroundColor: entry.color }}
//                     ></div>
//                     <span className="text-sm font-semibold text-gray-700 group-hover:text-gray-900 transition-colors duration-300">
//                       {entry.name} ({entry.value}%)
//                     </span>
//                   </div>
//                 ))}
//               </div>
//             </CardContent>
//           </Card>

//           <Card className="group">
//             <CardHeader>
//               <CardTitle>User Status</CardTitle>
//               <CardDescription>Active vs suspended users</CardDescription>
//             </CardHeader>
//             <CardContent>
//               <ResponsiveContainer width="100%" height={300}>
//                 <PieChart>
//                   <Pie
//                     data={userStatusData}
//                     cx="50%"
//                     cy="50%"
//                     innerRadius={70}
//                     outerRadius={110}
//                     paddingAngle={3}
//                     dataKey="value"
//                     animationBegin={0}
//                     animationDuration={1500}
//                   >
//                     {userStatusData.map((entry, index) => (
//                       <Cell
//                         key={`cell-${index}`}
//                         fill={entry.color}
//                         className="hover:opacity-80 transition-opacity duration-300 drop-shadow-lg"
//                       />
//                     ))}
//                   </Pie>
//                   <Tooltip
//                     formatter={(value: number) => [`${value}%`, "Percentage"]}
//                     contentStyle={{
//                       backgroundColor: "rgba(255, 255, 255, 0.95)",
//                       backdropFilter: "blur(10px)",
//                       border: "1px solid rgba(255, 255, 255, 0.2)",
//                       borderRadius: "16px",
//                       boxShadow: "0 8px 32px rgba(0, 0, 0, 0.1)",
//                     }}
//                   />
//                 </PieChart>
//               </ResponsiveContainer>
//               <div className="flex justify-center mt-6 space-x-6">
//                 {userStatusData.map((entry, index) => (
//                   <div key={index} className="flex items-center group cursor-pointer">
//                     <div 
//                       className="w-4 h-4 rounded-full mr-2 shadow-lg group-hover:scale-125 transition-transform duration-300" 
//                       style={{ backgroundColor: entry.color }}
//                     ></div>
//                     <span className="text-sm font-semibold text-gray-700 group-hover:text-gray-900 transition-colors duration-300">
//                       {entry.name} ({entry.value}%)
//                     </span>
//                   </div>
//                 ))}
//               </div>
//             </CardContent>
//           </Card>
//         </div>

//         {/* Modern Data Tables Section */}
//         <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
//           <Card>
//             <CardHeader className="flex flex-row items-center justify-between">
//               <div>
//                 <CardTitle>Recent Users</CardTitle>
//                 <CardDescription>Latest user registrations</CardDescription>
//               </div>
//               <Button variant="outline" size="sm">
//                 <Filter className="w-4 h-4 mr-2" />
//                 Filter
//               </Button>
//             </CardHeader>
//             <CardContent>
//               <Table>
//                 <TableHeader>
//                   <TableRow>
//                     <TableHead>User</TableHead>
//                     <TableHead>Role</TableHead>
//                     <TableHead>Status</TableHead>
//                   </TableRow>
//                 </TableHeader>
//                 <TableBody>
//                   {recentUsers.map((user) => (
//                     <TableRow key={user.id}>
//                       <TableCell>
//                         <div className="flex items-center space-x-3">
//                           <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-lg">
//                             {user.username.charAt(0).toUpperCase()}
//                           </div>
//                           <div>
//                             <div className="font-semibold text-gray-900">{user.username}</div>
//                             <div className="text-xs text-gray-500">{user.email}</div>
//                           </div>
//                         </div>
//                       </TableCell>
//                       <TableCell>
//                         <Badge variant={user.role === "Creator" ? "default" : "secondary"}>
//                           {user.role}
//                         </Badge>
//                       </TableCell>
//                       <TableCell>
//                         <Badge
//                           variant={
//                             user.status === "Active" 
//                               ? "default" 
//                               : user.status === "Pending" 
//                               ? "secondary" 
//                               : "destructive"
//                           }
//                           pulse={user.status === "Pending"}
//                         >
//                           {user.status}
//                         </Badge>
//                       </TableCell>
//                     </TableRow>
//                   ))}
//                 </TableBody>
//               </Table>
//             </CardContent>
//           </Card>

//           <Card>
//             <CardHeader className="flex flex-row items-center justify-between">
//               <div>
//                 <CardTitle>Creator Requests</CardTitle>
//                 <CardDescription>Recent creator submissions</CardDescription>
//               </div>
//               <Badge variant="secondary" className="text-xs">
//                 {creatorRequests.filter(r => r.status === "Pending").length} Pending
//               </Badge>
//             </CardHeader>
//             <CardContent>
//               <Table>
//                 <TableHeader>
//                   <TableRow>
//                     <TableHead>Creator</TableHead>
//                     <TableHead>Type</TableHead>
//                     <TableHead>Status</TableHead>
//                   </TableRow>
//                 </TableHeader>
//                 <TableBody>
//                   {creatorRequests.map((request) => (
//                     <TableRow key={request.id}>
//                       <TableCell className="font-semibold text-gray-900">{request.creator}</TableCell>
//                       <TableCell className="text-sm text-gray-600">{request.type}</TableCell>
//                       <TableCell>
//                         <Badge
//                           variant={
//                             request.status === "Approved"
//                               ? "default"
//                               : request.status === "Pending"
//                               ? "secondary"
//                               : "outline"
//                           }
//                           pulse={request.status === "Pending"}
//                         >
//                           {request.status}
//                         </Badge>
//                       </TableCell>
//                     </TableRow>
//                   ))}
//                 </TableBody>
//               </Table>
//             </CardContent>
//           </Card>

//           <Card>
//             <CardHeader className="flex flex-row items-center justify-between">
//               <div>
//                 <CardTitle>Most Reported Problems</CardTitle>
//                 <CardDescription>Problems requiring attention</CardDescription>
//               </div>
//               <Badge variant="destructive" className="text-xs">
//                 {reportedProblems.filter(p => p.status === "Urgent").length} Urgent
//               </Badge>
//             </CardHeader>
//             <CardContent>
//               <Table>
//                 <TableHeader>
//                   <TableRow>
//                     <TableHead>Problem</TableHead>
//                     <TableHead>Reports</TableHead>
//                     <TableHead>Status</TableHead>
//                   </TableRow>
//                 </TableHeader>
//                 <TableBody>
//                   {reportedProblems.map((problem) => (
//                     <TableRow key={problem.id}>
//                       <TableCell>
//                         <div>
//                           <div className="font-semibold text-sm text-gray-900">{problem.title}</div>
//                           <div className="text-xs text-gray-500">by {problem.creator}</div>
//                         </div>
//                       </TableCell>
//                       <TableCell>
//                         <Badge variant="outline" className="font-bold">
//                           {problem.reports}
//                         </Badge>
//                       </TableCell>
//                       <TableCell>
//                         <Badge
//                           variant={
//                             problem.status === "Urgent"
//                               ? "destructive"
//                               : problem.status === "Flagged"
//                               ? "secondary"
//                               : "outline"
//                           }
//                           pulse={problem.status === "Urgent"}
//                         >
//                           {problem.status}
//                         </Badge>
//                       </TableCell>
//                     </TableRow>
//                   ))}
//                 </TableBody>
//               </Table>
//             </CardContent>
//           </Card>
//         </div>

//         {/* Modern Footer Stats */}
//         <Card className="bg-gradient-to-r from-gray-900 to-gray-800 text-white border-0">
//           <CardContent className="p-8">
//             <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
//               <div>
//                 <div className="text-3xl font-black mb-2 text-blue-400">
//                   <AnimatedNumber value={98} />%
//                 </div>
//                 <div className="text-sm text-gray-300">System Uptime</div>
//               </div>
//               <div>
//                 <div className="text-3xl font-black mb-2 text-emerald-400">
//                   <AnimatedNumber value={2.4} />s
//                 </div>
//                 <div className="text-sm text-gray-300">Avg Response Time</div>
//               </div>
//               <div>
//                 <div className="text-3xl font-black mb-2 text-purple-400">
//                   <AnimatedNumber value={156} />
//                 </div>
//                 <div className="text-sm text-gray-300">Active Sessions</div>
//               </div>
//               <div>
//                 <div className="text-3xl font-black mb-2 text-orange-400">
//                   <AnimatedNumber value={99.9} />%
//                 </div>
//                 <div className="text-sm text-gray-300">Data Accuracy</div>
//               </div>
//             </div>
//           </CardContent>
//         </Card>
//       </div>
//     </div>
//   )
// }

"use client"

import React from "react"
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts"
import { Users, UserCheck, FileText, AlertTriangle, TrendingUp, Zap, Eye, Filter } from "lucide-react"
import { useGetAllUsersQuery } from "@/lib/services/admin/getAllUser-admin"
import { useGetAllProblemsQuery, useGetUnverifiedProblemsQuery } from "@/lib/services/admin/problem/problem-admin"
import { useGetUnverifiedPackagesQuery } from "@/lib/services/admin/package/package-admin"
import { useGetUnverifiedBadgesQuery } from "@/lib/services/admin/badge/badge-admin-api"

// Type definitions
interface CardProps {
  children: React.ReactNode
  className?: string
  glow?: boolean
}

interface CardHeaderProps {
  children: React.ReactNode
  className?: string
}

interface CardContentProps {
  children: React.ReactNode
  className?: string
}

interface CardTitleProps {
  children: React.ReactNode
  className?: string
}

interface CardDescriptionProps {
  children: React.ReactNode
  className?: string
}

interface BadgeProps {
  children: React.ReactNode
  variant?: "default" | "destructive" | "secondary" | "outline"
  className?: string
  pulse?: boolean
}

interface ButtonProps {
  children: React.ReactNode
  variant?: "default" | "outline"
  size?: "default" | "sm"
  className?: string
  onClick?: () => void
  [key: string]: unknown
}

interface TableProps {
  children: React.ReactNode
  className?: string
}

interface TableRowProps {
  children: React.ReactNode
  className?: string
}

interface TableHeadProps {
  children: React.ReactNode
  className?: string
}

interface TableCellProps {
  children: React.ReactNode
  className?: string
}

interface AnimatedNumberProps {
  value: number
  duration?: number
}

// Modern Custom Components with Glassmorphism
const Card: React.FC<CardProps> = ({ children, className = "", glow = false }) => (
  <div className={`
    relative bg-white/70 backdrop-blur-xl border border-white/20 rounded-2xl shadow-xl 
    hover:shadow-2xl transition-all duration-500 hover:scale-[1.02] hover:bg-white/80
    ${glow ? 'shadow-2xl shadow-blue-500/20 border-blue-200/30' : ''}
    before:absolute before:inset-0 before:rounded-2xl before:bg-gradient-to-br before:from-white/10 before:to-transparent before:pointer-events-none
    ${className}
  `}>
    {children}
  </div>
)

const CardHeader: React.FC<CardHeaderProps> = ({ children, className = "" }) => (
  <div className={`p-8 pb-4 ${className}`}>
    {children}
  </div>
)

const CardContent: React.FC<CardContentProps> = ({ children, className = "" }) => (
  <div className={`p-8 pt-0 ${className}`}>
    {children}
  </div>
)

const CardTitle: React.FC<CardTitleProps> = ({ children, className = "" }) => (
  <h3 className={`text-xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent ${className}`}>
    {children}
  </h3>
)

const CardDescription: React.FC<CardDescriptionProps> = ({ children, className = "" }) => (
  <p className={`text-gray-600 mt-2 font-medium ${className}`}>
    {children}
  </p>
)

const Badge: React.FC<BadgeProps> = ({ children, variant = "default", className = "", pulse = false }) => {
  const variants = {
    default: "bg-gradient-to-r from-emerald-400 to-emerald-600 text-white shadow-lg shadow-emerald-500/25",
    destructive: "bg-gradient-to-r from-red-400 to-red-600 text-white shadow-lg shadow-red-500/25",
    secondary: "bg-gradient-to-r from-slate-400 to-slate-600 text-white shadow-lg shadow-slate-500/25",
    outline: "bg-white/80 backdrop-blur-sm text-gray-700 border border-gray-300/50 shadow-md"
  }
  
  return (
    <span className={`
      inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold transition-all duration-300 hover:scale-110
      ${variants[variant]} ${className} ${pulse ? 'animate-pulse' : ''}
    `}>
      {children}
    </span>
  )
}

const Button: React.FC<ButtonProps> = ({ children, variant = "default", size = "default", className = "", onClick, ...props }) => {
  const variants = {
    default: "bg-gradient-to-r from-blue-600 to-indigo-700 text-white hover:from-blue-700 hover:to-indigo-800 shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/40",
    outline: "bg-white/80 backdrop-blur-sm border border-gray-200/50 text-gray-700 hover:bg-white hover:shadow-lg",
  }
  
  const sizes = {
    default: "px-6 py-3 text-sm",
    sm: "px-4 py-2 text-sm",
  }
  
  return (
    <button
      className={`
        inline-flex items-center justify-center rounded-xl font-semibold transition-all duration-300 
        focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:ring-offset-2 
        disabled:opacity-50 disabled:pointer-events-none hover:scale-105 active:scale-95
        ${variants[variant]} ${sizes[size]} ${className}
      `}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  )
}

const Table: React.FC<TableProps> = ({ children, className = "" }) => (
  <div className="overflow-x-auto rounded-xl bg-white/50 backdrop-blur-sm">
    <table className={`w-full table-auto ${className}`}>
      {children}
    </table>
  </div>
)

const TableHeader: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <thead className="bg-gradient-to-r from-gray-50/80 to-gray-100/80 backdrop-blur-sm">
    {children}
  </thead>
)

const TableBody: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <tbody className="divide-y divide-gray-200/50">
    {children}
  </tbody>
)

const TableRow: React.FC<TableRowProps> = ({ children, className = "" }) => (
  <tr className={`hover:bg-white/60 transition-colors duration-200 ${className}`}>
    {children}
  </tr>
)

const TableHead: React.FC<TableHeadProps> = ({ children, className = "" }) => (
  <th className={`px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider ${className}`}>
    {children}
  </th>
)

const TableCell: React.FC<TableCellProps> = ({ children, className = "" }) => (
  <td className={`px-6 py-4 whitespace-nowrap text-sm ${className}`}>
    {children}
  </td>
)

// Animated number counter
const AnimatedNumber: React.FC<AnimatedNumberProps> = ({ value, duration = 2000 }) => {
  const [displayValue, setDisplayValue] = React.useState(0)
  
  React.useEffect(() => {
    let startTime: number | null = null
    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime
      const progress = (currentTime - startTime) / duration
      
      if (progress < 1) {
        setDisplayValue(Math.floor(value * progress))
        requestAnimationFrame(animate)
      } else {
        setDisplayValue(value)
      }
    }
    requestAnimationFrame(animate)
  }, [value, duration])
  
  return <>{displayValue.toLocaleString()}</>
}

// Helper function to calculate difficulty distribution from problems
const calculateDifficultyDistribution = (problems: any[]) => {
  if (!problems?.length) return [
    { name: "Easy", value: 65, color: "#10b981" },
    { name: "Medium", value: 20, color: "#f59e0b" },
    { name: "Hard", value: 15, color: "#ef4444" },
  ]
  
  const easyCount = problems.filter(p => p.difficulty === "EASY").length
  const mediumCount = problems.filter(p => p.difficulty === "MEDIUM").length
  const hardCount = problems.filter(p => p.difficulty === "HARD").length
  const total = problems.length
  
  return [
    { name: "Easy", value: Math.round((easyCount / total) * 100), color: "#10b981" },
    { name: "Medium", value: Math.round((mediumCount / total) * 100), color: "#f59e0b" },
    { name: "Hard", value: Math.round((hardCount / total) * 100), color: "#ef4444" },
  ]
}

// Helper function to calculate user status distribution
const calculateUserStatus = (users: any[]) => {
  if (!users?.length) return [
    { name: "Active", value: 85, color: "#10b981" },
    { name: "Suspended", value: 15, color: "#f87171" },
  ]
  
  const activeCount = users.filter(u => u.status === "ACTIVE").length
  const suspendedCount = users.filter(u => u.status === "SUSPENDED" || u.status === "BANNED").length
  const total = users.length || 1
  
  return [
    { name: "Active", value: Math.round((activeCount / total) * 100), color: "#10b981" },
    { name: "Suspended", value: Math.round((suspendedCount / total) * 100), color: "#f87171" },
  ]
}

// Static data for charts without API
const userGrowthData = [
  { month: "Jan", users: 800 },
  { month: "Feb", users: 2200 },
  { month: "Mar", users: 2600 },
  { month: "Apr", users: 2500 },
  { month: "May", users: 3900 },
]

const problemsCreatedData = [
  { month: "Jan", problems: 1000 },
  { month: "Feb", problems: 2500 },
  { month: "Mar", problems: 2700 },
  { month: "Apr", problems: 2600 },
  { month: "May", problems: 3900 },
]

const recentUsers = [
  {
    id: "U001",
    username: "alex_dev",
    email: "alex@example.com",
    role: "Creator",
    joinDate: "2024-01-15",
    status: "Active",
  },
  {
    id: "U002",
    username: "sarah_code",
    email: "sarah@example.com",
    role: "User",
    joinDate: "2024-01-14",
    status: "Active",
  },
  {
    id: "U003",
    username: "mike_algo",
    email: "mike@example.com",
    role: "Creator",
    joinDate: "2024-01-13",
    status: "Pending",
  },
  {
    id: "U004",
    username: "jenny_data",
    email: "jenny@example.com",
    role: "User",
    joinDate: "2024-01-12",
    status: "Active",
  },
  {
    id: "U005",
    username: "tom_ml",
    email: "tom@example.com",
    role: "Creator",
    joinDate: "2024-01-11",
    status: "Suspended",
  },
]

const creatorRequests = [
  { id: "CR001", creator: "alex_dev", type: "Problem Creation", status: "Pending", date: "2024-01-15" },
  { id: "CR002", creator: "sarah_code", type: "Badge Creation", status: "Approved", date: "2024-01-14" },
  { id: "CR003", creator: "mike_algo", type: "Package Creation", status: "Under Review", date: "2024-01-13" },
  { id: "CR004", creator: "jenny_data", type: "Role Upgrade", status: "Pending", date: "2024-01-12" },
]

const reportedProblems = [
  { id: "P001", title: "Binary Tree Traversal", creator: "alex_dev", reports: 3, status: "Under Review" },
  { id: "P002", title: "Dynamic Programming Challenge", creator: "mike_algo", reports: 5, status: "Flagged" },
  { id: "P003", title: "Graph Algorithms", creator: "sarah_code", reports: 2, status: "Resolved" },
  { id: "P004", title: "Array Manipulation", creator: "tom_ml", reports: 7, status: "Urgent" },
]

export default function DashboardOverview() {
  // API calls
  const { data: users = [], isLoading: usersLoading } = useGetAllUsersQuery()
  const { data: allProblems = [], isLoading: problemsLoading } = useGetAllUsersQuery()
  const { data: unverifiedProblems = [], isLoading: unverifiedProblemsLoading } = useGetUnverifiedProblemsQuery({ page: 0, size: 100 })
  const { data: unverifiedPackages = [], isLoading: packagesLoading } = useGetUnverifiedPackagesQuery({})
  const { data: unverifiedBadges = [], isLoading: badgesLoading } = useGetUnverifiedBadgesQuery({})

  // Calculate KPIs from API data
  const totalUsers = users?.length || 0
  const totalCreators = users?.filter((u: any) => u.role === "CREATOR").length || 0
  const totalProblems = allProblems?.length || 0
  const pendingCount = (unverifiedProblems?.length || 0) + (unverifiedPackages?.length || 0) + (unverifiedBadges?.length || 0)

  // Calculate distributions
  const difficultyDistribution = calculateDifficultyDistribution(allProblems)
  const userStatusData = calculateUserStatus(users)

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-400/10 to-purple-600/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-emerald-400/10 to-blue-600/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-purple-400/5 to-pink-600/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '4s' }}></div>
      </div>

      <div className="relative z-10 p-8 space-y-8">
        {/* Modern Header */}
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <h1 className="text-5xl font-black bg-gradient-to-r from-gray-900 via-blue-900 to-purple-900 bg-clip-text text-transparent">
              Admin Dashboard
            </h1>
            <p className="text-lg text-gray-600 font-medium">Manage your platform with comprehensive insights and controls</p>
            <div className="flex items-center space-x-2 text-sm text-gray-500">
              <Eye className="w-4 h-4" />
              <span>Real-time monitoring active</span>
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            </div>
          </div>
        </div>

        {/* Modern KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <Card glow={true} className="group">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-bold">Total Users</CardTitle>
              <div className="p-3 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 shadow-lg group-hover:scale-110 transition-transform duration-300">
                <Users className="h-6 w-6 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-black bg-gradient-to-r from-blue-600 to-indigo-700 bg-clip-text text-transparent">
                <AnimatedNumber value={totalUsers} />
              </div>
              <div className="flex items-center space-x-2 mt-2">
                <div className="flex items-center text-emerald-600">
                  <TrendingUp className="w-4 h-4 mr-1" />
                  <span className="text-sm font-semibold">+12.5%</span>
                </div>
                <span className="text-sm text-gray-500">from last month</span>
              </div>
            </CardContent>
          </Card>

          <Card className="group">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-bold">Total Creators</CardTitle>
              <div className="p-3 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 shadow-lg group-hover:scale-110 transition-transform duration-300">
                <UserCheck className="h-6 w-6 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-black bg-gradient-to-r from-emerald-600 to-teal-700 bg-clip-text text-transparent">
                <AnimatedNumber value={totalCreators} />
              </div>
              <div className="flex items-center space-x-2 mt-2">
                <div className="flex items-center text-emerald-600">
                  <TrendingUp className="w-4 h-4 mr-1" />
                  <span className="text-sm font-semibold">+8.2%</span>
                </div>
                <span className="text-sm text-gray-500">from last month</span>
              </div>
            </CardContent>
          </Card>

          <Card className="group">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-bold">Total Problems</CardTitle>
              <div className="p-3 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-600 shadow-lg group-hover:scale-110 transition-transform duration-300">
                <FileText className="h-6 w-6 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-black bg-gradient-to-r from-purple-600 to-pink-700 bg-clip-text text-transparent">
                <AnimatedNumber value={totalProblems} />
              </div>
              <div className="flex items-center space-x-2 mt-2">
                <div className="flex items-center text-emerald-600">
                  <TrendingUp className="w-4 h-4 mr-1" />
                  <span className="text-sm font-semibold">+15.3%</span>
                </div>
                <span className="text-sm text-gray-500">from last month</span>
              </div>
            </CardContent>
          </Card>

          <Card className="group">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-bold">Pending Requests</CardTitle>
              <div className="p-3 rounded-2xl bg-gradient-to-br from-orange-500 to-red-600 shadow-lg group-hover:scale-110 transition-transform duration-300">
                <AlertTriangle className="h-6 w-6 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-black bg-gradient-to-r from-orange-600 to-red-700 bg-clip-text text-transparent">
                <AnimatedNumber value={pendingCount} />
              </div>
              <div className="flex items-center space-x-2 mt-2">
                <div className="flex items-center text-orange-600">
                  <Zap className="w-4 h-4 mr-1" />
                  <span className="text-sm font-semibold">+3</span>
                </div>
                <span className="text-sm text-gray-500">new today</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Modern Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card className="group">
            <CardHeader>
              <CardTitle>User Growth</CardTitle>
              <CardDescription>New users registered per month</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={userGrowthData}>
                  <defs>
                    <linearGradient id="userGradient" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#3b82f6" />
                      <stop offset="100%" stopColor="#8b5cf6" />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#64748b" }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#64748b" }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "rgba(255, 255, 255, 0.95)",
                      backdropFilter: "blur(10px)",
                      border: "1px solid rgba(255, 255, 255, 0.2)",
                      borderRadius: "16px",
                      boxShadow: "0 8px 32px rgba(0, 0, 0, 0.1)",
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="users"
                    stroke="url(#userGradient)"
                    strokeWidth={4}
                    dot={{ fill: "#3b82f6", strokeWidth: 3, r: 6 }}
                    activeDot={{ r: 8, stroke: "#3b82f6", strokeWidth: 3, fill: "white" }}
                    animationDuration={2000}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="group">
            <CardHeader>
              <CardTitle>Problems Created</CardTitle>
              <CardDescription>Problems submitted per month</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={problemsCreatedData}>
                  <defs>
                    <linearGradient id="problemGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#10b981" />
                      <stop offset="100%" stopColor="#059669" />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#64748b" }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#64748b" }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "rgba(255, 255, 255, 0.95)",
                      backdropFilter: "blur(10px)",
                      border: "1px solid rgba(255, 255, 255, 0.2)",
                      borderRadius: "16px",
                      boxShadow: "0 8px 32px rgba(0, 0, 0, 0.1)",
                    }}
                  />
                  <Bar
                    dataKey="problems"
                    fill="url(#problemGradient)"
                    radius={[8, 8, 0, 0]}
                    animationDuration={1500}
                    animationBegin={200}
                  />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="group">
            <CardHeader>
              <CardTitle>Problems Difficulty Distribution</CardTitle>
              <CardDescription>Breakdown by difficulty level</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={difficultyDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={70}
                    outerRadius={110}
                    paddingAngle={3}
                    dataKey="value"
                    animationBegin={0}
                    animationDuration={1500}
                  >
                    {difficultyDistribution.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={entry.color}
                        className="hover:opacity-80 transition-opacity duration-300 drop-shadow-lg"
                      />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value: number) => [`${value}%`, "Percentage"]}
                    contentStyle={{
                      backgroundColor: "rgba(255, 255, 255, 0.95)",
                      backdropFilter: "blur(10px)",
                      border: "1px solid rgba(255, 255, 255, 0.2)",
                      borderRadius: "16px",
                      boxShadow: "0 8px 32px rgba(0, 0, 0, 0.1)",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="flex justify-center mt-6 space-x-6">
                {difficultyDistribution.map((entry, index) => (
                  <div key={index} className="flex items-center group cursor-pointer">
                    <div 
                      className="w-4 h-4 rounded-full mr-2 shadow-lg group-hover:scale-125 transition-transform duration-300" 
                      style={{ backgroundColor: entry.color }}
                    ></div>
                    <span className="text-sm font-semibold text-gray-700 group-hover:text-gray-900 transition-colors duration-300">
                      {entry.name} ({entry.value}%)
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="group">
            <CardHeader>
              <CardTitle>User Status</CardTitle>
              <CardDescription>Active vs suspended users</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={userStatusData}
                    cx="50%"
                    cy="50%"
                    innerRadius={70}
                    outerRadius={110}
                    paddingAngle={3}
                    dataKey="value"
                    animationBegin={0}
                    animationDuration={1500}
                  >
                    {userStatusData.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={entry.color}
                        className="hover:opacity-80 transition-opacity duration-300 drop-shadow-lg"
                      />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value: number) => [`${value}%`, "Percentage"]}
                    contentStyle={{
                      backgroundColor: "rgba(255, 255, 255, 0.95)",
                      backdropFilter: "blur(10px)",
                      border: "1px solid rgba(255, 255, 255, 0.2)",
                      borderRadius: "16px",
                      boxShadow: "0 8px 32px rgba(0, 0, 0, 0.1)",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="flex justify-center mt-6 space-x-6">
                {userStatusData.map((entry, index) => (
                  <div key={index} className="flex items-center group cursor-pointer">
                    <div 
                      className="w-4 h-4 rounded-full mr-2 shadow-lg group-hover:scale-125 transition-transform duration-300" 
                      style={{ backgroundColor: entry.color }}
                    ></div>
                    <span className="text-sm font-semibold text-gray-700 group-hover:text-gray-900 transition-colors duration-300">
                      {entry.name} ({entry.value}%)
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Modern Data Tables Section */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Recent Users</CardTitle>
                <CardDescription>Latest user registrations</CardDescription>
              </div>
              <Button variant="outline" size="sm">
                <Filter className="w-4 h-4 mr-2" />
                Filter
              </Button>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>User</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentUsers.map((user) => (
                    <TableRow key={user.id}>
                      <TableCell>
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-lg">
                            {user.username.charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <div className="font-semibold text-gray-900">{user.username}</div>
                            <div className="text-xs text-gray-500">{user.email}</div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={user.role === "Creator" ? "default" : "secondary"}>
                          {user.role}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            user.status === "Active" 
                              ? "default" 
                              : user.status === "Pending" 
                              ? "secondary" 
                              : "destructive"
                          }
                          pulse={user.status === "Pending"}
                        >
                          {user.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Creator Requests</CardTitle>
                <CardDescription>Recent creator submissions</CardDescription>
              </div>
              <Badge variant="secondary" className="text-xs">
                {creatorRequests.filter(r => r.status === "Pending").length} Pending
              </Badge>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Creator</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {creatorRequests.map((request) => (
                    <TableRow key={request.id}>
                      <TableCell className="font-semibold text-gray-900">{request.creator}</TableCell>
                      <TableCell className="text-sm text-gray-600">{request.type}</TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            request.status === "Approved"
                              ? "default"
                              : request.status === "Pending"
                              ? "secondary"
                              : "outline"
                          }
                          pulse={request.status === "Pending"}
                        >
                          {request.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Most Reported Problems</CardTitle>
                <CardDescription>Problems requiring attention</CardDescription>
              </div>
              <Badge variant="destructive" className="text-xs">
                {reportedProblems.filter(p => p.status === "Urgent").length} Urgent
              </Badge>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Problem</TableHead>
                    <TableHead>Reports</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {reportedProblems.map((problem) => (
                    <TableRow key={problem.id}>
                      <TableCell>
                        <div>
                          <div className="font-semibold text-sm text-gray-900">{problem.title}</div>
                          <div className="text-xs text-gray-500">by {problem.creator}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className="font-bold">
                          {problem.reports}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            problem.status === "Urgent"
                              ? "destructive"
                              : problem.status === "Flagged"
                              ? "secondary"
                              : "outline"
                          }
                          pulse={problem.status === "Urgent"}
                        >
                          {problem.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>

        {/* Modern Footer Stats */}
        <Card className="bg-gradient-to-r from-gray-900 to-gray-800 text-white border-0">
          <CardContent className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-3xl font-black mb-2 text-blue-400">
                  <AnimatedNumber value={98} />%
                </div>
                <div className="text-sm text-gray-300">System Uptime</div>
              </div>
              <div>
                <div className="text-3xl font-black mb-2 text-emerald-400">
                  <AnimatedNumber value={2.4} />s
                </div>
                <div className="text-sm text-gray-300">Avg Response Time</div>
              </div>
              <div>
                <div className="text-3xl font-black mb-2 text-purple-400">
                  <AnimatedNumber value={156} />
                </div>
                <div className="text-sm text-gray-300">Active Sessions</div>
              </div>
              <div>
                <div className="text-3xl font-black mb-2 text-orange-400">
                  <AnimatedNumber value={99.9} />%
                </div>
                <div className="text-sm text-gray-300">Data Accuracy</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}