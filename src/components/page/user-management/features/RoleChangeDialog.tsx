// components/RoleChangeDialog.tsx
import { useState, useEffect } from "react"
import { Button } from "./Button"
import type { User } from "@/components/page/user-management/types/User"

interface RoleChangeDialogProps {
  user: User | null
  open: boolean
  onClose: () => void
  onSave: (userId: string, newRole: string) => void
}

export function RoleChangeDialog({ user, open, onClose, onSave }: RoleChangeDialogProps) {
  const [selectedRole, setSelectedRole] = useState("USER")

  useEffect(() => {
    if (user) {
      setSelectedRole(user.role)
    }
  }, [user])

  if (!open || !user) return null

  const handleSave = () => {
    onSave(user.id, selectedRole)
    onClose()
  }

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-xl font-semibold text-gray-900">Change User Role</h3>
          <p className="text-gray-600 text-sm mt-1">Change role for {user.username}</p>
        </div>

        <div className="p-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">Select New Role</label>
            <div className="space-y-3">
              {["USER", "CREATOR", "ADMIN"].map((role) => (
                <label key={role} className="flex items-center">
                  <input
                    type="radio"
                    value={role}
                    checked={selectedRole === role}
                    onChange={(e) => setSelectedRole(e.target.value)}
                    className="h-4 w-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                  />
                  <span className="ml-3 text-sm font-medium text-gray-700">{role}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        <div className="px-6 py-4 bg-gray-50 rounded-b-xl flex justify-end gap-3">
          <Button onClick={onClose}>Cancel</Button>
          <Button onClick={handleSave} variant="primary">
            Change Role
          </Button>
        </div>
      </div>
    </div>
  )
}