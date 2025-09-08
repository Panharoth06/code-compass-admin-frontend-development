"use client"

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

const data = [
  { name: "Jan", users: 400, creators: 24 },
  { name: "Feb", users: 600, creators: 38 },
  { name: "Mar", users: 800, creators: 45 },
  { name: "Apr", users: 1200, creators: 67 },
  { name: "May", users: 1600, creators: 89 },
  { name: "Jun", users: 2000, creators: 112 },
  { name: "Jul", users: 2400, creators: 134 },
  { name: "Aug", users: 2847, creators: 156 },
]

export function GrowthChart() {
  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-sm">
      {/* Header */}
      <div className="border-b border-gray-200 px-6 py-4">
        <h2 className="text-lg font-semibold text-gray-900">Growth Trends</h2>
      </div>

      {/* Content */}
      <div className="p-6">
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="name" tick={{ fill: "#6b7280", fontSize: 12 }} />
            <YAxis tick={{ fill: "#6b7280", fontSize: 12 }} />
            <Tooltip
              contentStyle={{
                backgroundColor: "#fff",
                border: "1px solid #e5e7eb",
                borderRadius: "8px",
              }}
            />
            <Line
              type="monotone"
              dataKey="users"
              stroke="#3b82f6" // blue
              strokeWidth={3}
              dot={{ fill: "#3b82f6", strokeWidth: 2, r: 4 }}
              name="Users"
            />
            <Line
              type="monotone"
              dataKey="creators"
              stroke="#10b981" // green
              strokeWidth={3}
              dot={{ fill: "#10b981", strokeWidth: 2, r: 4 }}
              name="Creators"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
