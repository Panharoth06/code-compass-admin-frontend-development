"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import Image from "next/image"
import {
  LayoutDashboard,
  Users,
  AlertTriangle,
  Award,
  Package,
  Bell,
  FileText,
  ChevronLeft,
  Menu,
} from "lucide-react"

function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(' ')
}

interface SidebarProps {
  activeSection?: string
  onSectionChange?: (section: string) => void
  logoSrc?: string
}


const sidebarItems = [
  { id: "overview", label: "Overview", icon: LayoutDashboard, href: "/overview" },
  { id: "users", label: "User Management", icon: Users, href: "/users" },
  { id: "problems", label: "Problem Management", icon: AlertTriangle, href: "/problems" },
  { id: "badges", label: "Badge Management", icon: Award, href: "/badges" },
  { id: "packages", label: "Package Management", icon: Package, href: "/packages" },
  // { id: "notifications", label: "Notifications", icon: Bell, href: "/notifications" },
  { id: "reports", label: "Reports", icon: FileText, href: "/reports" },
]

export function AdminSidebar({ onSectionChange = () => {}, logoSrc = "/CodeCompassDM.svg" }: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false)
  const [hoveredItem, setHoveredItem] = useState<string | null>(null)
  const pathname = usePathname()

  const handleToggle = () => {
    setIsCollapsed(!isCollapsed)
  }

  return (
    <div
      className={cn(
        "bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900",
        "border-r border-slate-700/50",
        "transition-all duration-300 ease-out",
        "flex flex-col h-screen",
        "shadow-2xl",
        isCollapsed ? "w-24" : "w-72",
      )}
    >
      {/* Header with Logo Area */}
      <div className={cn(
        "flex items-center justify-between px-6 py-6",
        "border-b border-slate-700/30",
        "bg-gradient-to-r from-blue-600/10 to-purple-600/10",
      )}>
        {!isCollapsed && (
          <div className="flex items-center gap-3 flex-1 min-w-0">
            {/* Logo - Pass via logoSrc prop */}
            <div className="w-18 h-8 rounded-lg flex items-center justify-center flex-shrink-0 shadow-lg overflow-hidden">
              {logoSrc ? (
                <Image src={logoSrc} alt="Logo" width={40} height={40} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                  <span className="text-white font-bold text-lg">T</span>
                </div>
              )}
            </div>
            <div className="min-w-0 flex-1">
              <h2 className="text-sm font-bold text-white truncate">CodeCompass</h2>
              <p className="text-xs text-slate-400 truncate">Admin Panel</p>
            </div>
          </div>
        )}
        
        {isCollapsed && (
          <div className="w-9 h-5 rounded-lg flex items-center justify-center flex-shrink-0 shadow-lg overflow-hidden mx-auto">
            {logoSrc ? (
              <Image src={logoSrc} alt="Logo" width={40} height={40} className="w-full h-full object-cover" />
            ) : (
              <div className="w-34 h-34 bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                <span className="text-white font-bold text-lg">T</span>
              </div>
            )}
          </div>
        )}
        
        <button
          onClick={handleToggle}
          className={cn(
            "p-2 rounded-lg transition-all duration-200",
            "hover:bg-slate-700/50 text-slate-300 hover:text-white",
            "flex-shrink-0",
            !isCollapsed && "ml-2"
          )}
        >
          {isCollapsed ? (
            <Menu className="h-5 w-5" />
          ) : (
            <ChevronLeft className="h-5 w-5" />
          )}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        {sidebarItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname.includes(item.id)

          return (
            <div
              key={item.id}
              className="relative group"
              onMouseEnter={() => setHoveredItem(item.id)}
              onMouseLeave={() => setHoveredItem(null)}
            >
              <Link
                href={item.href}
                onClick={() => onSectionChange(item.id)}
                className={cn(
                  "w-full flex items-center gap-4 px-4 py-3 rounded-lg",
                  "transition-all duration-200 block",
                  isActive
                    ? "bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-lg shadow-blue-500/30"
                    : "text-slate-300 hover:text-white hover:bg-slate-700/50",
                )}
              >
                <Icon className={cn(
                  "h-5 w-5 flex-shrink-0 transition-all duration-200",
                  isActive ? "text-white" : "group-hover:scale-110"
                )} />
                {!isCollapsed && (
                  <span className="font-medium text-sm truncate">{item.label}</span>
                )}
              </Link>

              {/* Tooltip for collapsed state */}
              {isCollapsed && hoveredItem === item.id && (
                <div className="absolute left-20 top-1/2 -translate-y-1/2 bg-slate-950 text-white text-sm px-3 py-1.5 rounded-lg pointer-events-none whitespace-nowrap border border-slate-600 shadow-xl z-50">
                  {item.label}
                </div>
              )}
            </div>
          )
        })}
      </nav>

      {/* Footer */}
      <div className={cn(
        "border-t border-slate-700/30 p-4",
        "bg-gradient-to-r from-slate-800/50 to-transparent",
      )}>
        {!isCollapsed && (
          <div className="text-xs text-slate-400 text-center py-2">
            <p>v1.0.0</p>
          </div>
        )}
      </div>
    </div>
  )
}