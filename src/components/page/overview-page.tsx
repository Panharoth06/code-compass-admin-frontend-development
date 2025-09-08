"use client"

import { useState } from "react"

const recentUsers = [
  { user: "alex_thunder", email: "alex.thunder@gmail.com", role: "Creator" as const, status: "Active" as const },
  { user: "koko", email: "koko.thunder@gmail.com", role: "User" as const, status: "Active" as const },
  { user: "James", email: "james.thunder@gmail.com", role: "Creator" as const, status: "Pending" as const },
  { user: "Steven", email: "st7.thunder@gmail.com", role: "Creator" as const, status: "Pending" as const },
  { user: "bokhol", email: "bokhol@gmail.com", role: "Creator" as const, status: "Suspended" as const },
  { user: "lama", email: "lama@gmail.com", role: "Creator" as const, status: "Pending" as const },
]

const creatorRequests = [
  { user: "sarah_dev", email: "sarah.dev@gmail.com", role: "Creator" as const, status: "Pending" as const },
  { user: "mike_code", email: "mike.code@gmail.com", role: "Creator" as const, status: "Active" as const },
  { user: "jenny_ui", email: "jenny.ui@gmail.com", role: "Creator" as const, status: "Pending" as const },
  { user: "tom_backend", email: "tom.backend@gmail.com", role: "Creator" as const, status: "Active" as const },
]

// --- Custom Components ---
function StatCard({ title, value, change }: { title: string; value: string; change: { value: number; type: "increase" | "decrease" } }) {
  return (
    <div className="p-4 border rounded-md shadow-sm bg-white">
      <div className="text-sm text-gray-500">{title}</div>
      <div className="text-2xl font-bold">{value}</div>
      <div className={`text-xs font-medium mt-1 ${change.type === "increase" ? "text-green-600" : "text-red-600"}`}>
        {change.type === "increase" ? "▲" : "▼"} {change.value}%
      </div>
    </div>
  )
}

function Badge({ children, variant }: { children: React.ReactNode; variant?: "default" | "pending" | "suspended" }) {
  let bg = "bg-gray-200 text-gray-800"
  if (variant === "pending") bg = "bg-yellow-200 text-yellow-800"
  if (variant === "suspended") bg = "bg-red-200 text-red-800"
  return <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${bg}`}>{children}</span>
}

function Table({ title, data }: { title: string; data: typeof recentUsers }) {
  return (
    <div className="border rounded-md overflow-hidden">
      <div className="bg-gray-100 px-3 py-2 font-semibold">{title}</div>
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="bg-gray-50">
            <th className="px-3 py-2">User</th>
            <th className="px-3 py-2">Email</th>
            <th className="px-3 py-2">Role</th>
            <th className="px-3 py-2">Status</th>
          </tr>
        </thead>
        <tbody>
          {data.map((user, i) => (
            <tr key={i} className="hover:bg-gray-50">
              <td className="px-3 py-2">{user.user}</td>
              <td className="px-3 py-2">{user.email}</td>
              <td className="px-3 py-2">{user.role}</td>
              <td className="px-3 py-2">
                <Badge variant={user.status === "Pending" ? "pending" : user.status === "Suspended" ? "suspended" : "default"}>
                  {user.status}
                </Badge>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

// Simple Chart placeholders
function GrowthChart() {
  return <div className="h-48 border rounded-md flex items-center justify-center text-gray-400">Growth Chart Placeholder</div>
}
function DistributionChart() {
  return <div className="h-48 border rounded-md flex items-center justify-center text-gray-400">Distribution Chart Placeholder</div>
}

// --- Main Page ---
export function OverviewPage() {
  return (
    <div className="space-y-6 p-6">
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Users" value="2,847" change={{ value: 12, type: "increase" }} />
        <StatCard title="Total Creators" value="156" change={{ value: 8, type: "increase" }} />
        <StatCard title="Total Problems" value="1,234" change={{ value: 15, type: "increase" }} />
        <StatCard title="Total Requests" value="89" change={{ value: 3, type: "decrease" }} />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <GrowthChart />
        <DistributionChart />
      </div>

      {/* Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Table title="Recent Users" data={recentUsers} />
        <Table title="Creator Requests" data={creatorRequests} />
      </div>
    </div>
  )
}
