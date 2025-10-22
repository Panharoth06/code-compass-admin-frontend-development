// "use client"

// import { useState } from "react"
// import {
//   LayoutDashboard,
//   Users,
//   AlertTriangle,
//   Award,
//   Package,
//   Bell,
//   FileText,
//   ChevronLeft,
//   ChevronRight,
// } from "lucide-react"

// // Simple cn function replacement - combines class names
// function cn(...classes: (string | boolean | undefined)[]) {
//   return classes.filter(Boolean).join(' ')
// }

// interface SidebarProps {
//   activeSection: string
//   onSectionChange: (section: string) => void
// }

// const sidebarItems = [
//   { id: "overview", label: "Overview", icon: LayoutDashboard },
//   { id: "users", label: "User Management", icon: Users },
//   { id: "problems", label: "Problem Management", icon: AlertTriangle },
//   { id: "badges", label: "Badge Management", icon: Award },
//   { id: "packages", label: "Package Management", icon: Package },
//   { id: "notifications", label: "Notifications", icon: Bell },
//   { id: "reports", label: "Reports", icon: FileText },
// ]

// export function AdminSidebar({ activeSection, onSectionChange }: SidebarProps) {
//   const [isCollapsed, setIsCollapsed] = useState(false)

//   return (
//     <div
//       className={cn(
//         "bg-white border-r border-gray-200 transition-all duration-300 ease-in-out",
//         isCollapsed ? "w-16" : "w-64",
//       )}
//     >
//       <div className="flex h-full flex-col">
//         {/* Header */}
//         <div className="flex items-center justify-between p-4 border-b border-gray-200">
//           {!isCollapsed && <h2 className="text-lg font-semibold text-gray-900">Admin Panel</h2>}
//           <button
//             onClick={() => setIsCollapsed(!isCollapsed)}
//             className="p-1 rounded-md hover:bg-gray-100 transition-colors"
//           >
//             {isCollapsed ? (
//               <ChevronRight className="h-4 w-4 text-gray-700" />
//             ) : (
//               <ChevronLeft className="h-4 w-4 text-gray-700" />
//             )}
//           </button>
//         </div>

//         {/* Navigation */}
//         <nav className="flex-1 p-4 space-y-2">
//           {sidebarItems.map((item) => {
//             const Icon = item.icon
//             const isActive = activeSection === item.id

//             return (
//               <button
//                 key={item.id}
//                 onClick={() => onSectionChange(item.id)}
//                 className={cn(
//                   "w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200",
//                   "hover:bg-gray-100 hover:scale-105",
//                   isActive
//                     ? "bg-blue-600 text-white shadow-md"
//                     : "text-gray-700 hover:text-gray-900",
//                 )}
//               >
//                 <Icon className={cn("h-5 w-5 flex-shrink-0", isActive && "text-white")} />
//                 {!isCollapsed && <span className="font-medium">{item.label}</span>}
//               </button>
//             )
//           })}
//         </nav>
//       </div>
//     </div>
//   )
// }

// components/sidebar/admin-sidebar.tsx
"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard,
  Users,
  AlertTriangle,
  Award,
  Package,
  Bell,
  FileText,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"

function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(' ')
}

interface SidebarProps {
  activeSection: string
  onSectionChange: (section: string) => void
}

const sidebarItems = [
  { id: "overview", label: "Overview", icon: LayoutDashboard, href: "/overview" },
  { id: "users", label: "User Management", icon: Users, href: "/users" },
  { id: "problems", label: "Problem Management", icon: AlertTriangle, href: "/problems" },
  { id: "badges", label: "Badge Management", icon: Award, href: "/badges" },
  { id: "packages", label: "Package Management", icon: Package, href: "/packages" },
  { id: "notifications", label: "Notifications", icon: Bell, href: "/notifications" },
  { id: "reports", label: "Reports", icon: FileText, href: "/reports" },
]

export function AdminSidebar({  onSectionChange }: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false)
  const pathname = usePathname()

  return (
    <div
      className={cn(
        "bg-white border-r border-gray-200 transition-all duration-300 ease-in-out",
        isCollapsed ? "w-16" : "w-64",
      )}
    >
      <div className="flex h-full flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          {!isCollapsed && <h2 className="text-lg font-semibold text-gray-900">Admin Panel</h2>}
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="p-1 rounded-md hover:bg-gray-100 transition-colors"
          >
            {isCollapsed ? (
              <ChevronRight className="h-4 w-4 text-gray-700" />
            ) : (
              <ChevronLeft className="h-4 w-4 text-gray-700" />
            )}
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2">
          {sidebarItems.map((item) => {
            const Icon = item.icon
            const isActive = pathname.includes(item.id)

            return (
              <Link
                key={item.id}
                href={item.href}
                onClick={() => onSectionChange(item.id)}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200",
                  "hover:bg-gray-100 hover:scale-105",
                  isActive
                    ? "bg-blue-600 text-white shadow-md"
                    : "text-gray-700 hover:text-gray-900",
                )}
              >
                <Icon className={cn("h-5 w-5 flex-shrink-0", isActive && "text-white")} />
                {!isCollapsed && <span className="font-medium">{item.label}</span>}
              </Link>
            )
          })}
        </nav>
      </div>
    </div>
  )
}