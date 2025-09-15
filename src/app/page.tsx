"use client"

import { useState } from "react"
import { AdminSidebar } from "@/components/sidebar/admin-sidebar"
import { DashboardHeader } from "../components/dashboard-header"
import DashboardOverview from "../components/page/dashboard-overview"
import UserManagementPage from "../components/page/user-management-page"
import ProblemManagementPage from "../components/page/problem-management-page"
import BadgeManagementPage from "../components/page/badge-management-page"
import PackageManagementPage from "../components/page/package-management-page"
import NotificationsPage from "@/components/page/notifications-page"
import ReportsAndModeration from "../components/page/reports-and-moderation"

const pageConfig = {
  overview: {
    title: "Admin Dashboard",
    description: "Monitor and manage your platform's key metrics and activities",
    component: DashboardOverview,
  },
  users: {
    title: "User Management",
    description: "Manage user accounts, roles, and permissions",
    component: UserManagementPage,
  },
  problems: {
    title: "Problem Management",
    description: "Review and manage problem submissions from creators",
    component: ProblemManagementPage,
  },
  badges: {
    title: "Badge Management",
    description: "Create and manage achievement badges",
    component: BadgeManagementPage,
  },
  packages: {
    title: "Package Management",
    description: "Organize problems into learning packages",
    component: PackageManagementPage,
  },
  notifications: {
    title: "Notifications",
    description: "Handle creator requests and system notifications",
    component: NotificationsPage,
  },
  reports: {
    title: "Reports & Moderation",
    description: "Handle user reports and creator requests",
    component: ReportsAndModeration,
  },
}

export default function AdminDashboard() {
  const [activeSection, setActiveSection] = useState("overview")

  const currentPage = pageConfig[activeSection as keyof typeof pageConfig]
  const PageComponent = currentPage.component

  return (
    <div className="flex h-screen bg-background">
      <AdminSidebar activeSection={activeSection} onSectionChange={setActiveSection} />

      <div className="flex-1 flex flex-col overflow-hidden">
        <DashboardHeader title={currentPage.title} description={currentPage.description} />

        <main className="flex-1 overflow-y-auto p-6">
          <PageComponent />
        </main>
      </div>
    </div>
  )

}
