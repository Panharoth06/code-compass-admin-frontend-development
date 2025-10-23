// // components/UserDialog.tsx
// import { useState, useEffect } from "react"
// import { Button } from "@/components/page/user-management/features/Button"
// import type { User } from "@/components/page/user-management/types/User"

// interface UserDialogProps {
//   user: User | null
//   open: boolean
//   onClose: () => void
//   onSave: (userData: User) => void
//   mode: "add" | "edit"
// }

// export function UserDialog({ user, open, onClose, onSave, mode }: UserDialogProps) {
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
//     setFormUser((prev) => (prev ? { ...prev, [field]: value } : null))
//   }

//   return (
//     <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50 p-4">
//       <div className="bg-white rounded-xl shadow-2xl w-full max-w-md">
//         <div className="px-6 py-4 border-b border-gray-200">
//           <h3 className="text-xl font-semibold text-gray-900">
//             {mode === "add" ? "Add New User" : "Edit User"}
//           </h3>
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
//               onChange={(e) => handleInputChange("role", e.target.value as any)}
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
//               onChange={(e) => handleInputChange("status", e.target.value as any)}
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



// components/UserDialog.tsx
import { useState, useEffect } from "react"
import { Button } from "@/components/page/user-management/features/Button"
import { useCreateNewUserMutation } from "@/lib/services/admin/createNewUser-admin"
import type { User } from "@/components/page/user-management/types/User"

interface UserDialogProps {
  user: User | null
  open: boolean
  onClose: () => void
  onSave: (userData: User) => void
  mode: "add" | "edit"
}

export function UserDialog({ user, open, onClose, onSave, mode }: UserDialogProps) {
  const [formUser, setFormUser] = useState<User | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")

  const [createNewUser, { isLoading }] = useCreateNewUserMutation()

  useEffect(() => {
    if (mode === "add" && open) {
      setFormUser({
        id: "",
        username: "",
        email: "",
        role: "USER",
        status: "PENDING",
        joinDate: new Date().toISOString().split("T")[0],
        lastActive: new Date().toISOString().split("T")[0],
        bio: "",
        location: "",
        website: "",
        github: "",
        linkedin: "",
        image_url: "",
        gender: "MALE",
        dob: "",
      })
      setPassword("")
      setConfirmPassword("")
      setError(null)
    } else {
      setFormUser(user)
    }
  }, [user, open, mode])

  if (!open) return null

  const handleInputChange = (field: keyof User, value: string) => {
    setFormUser((prev) => (prev ? { ...prev, [field]: value } : null))
  }

  const handleSave = async () => {
    if (!formUser) return

    // Add mode (create user via API)
    if (mode === "add") {
      // Validation
      if (!formUser.username || !formUser.email || !password || !confirmPassword) {
        setError("Please fill in all required fields")
        return
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formUser.email)) {
        setError("Please enter a valid email address")
        return
      }

      if (password !== confirmPassword) {
        setError("Passwords do not match")
        return
      }

      if (password.length < 6) {
        setError("Password must be at least 6 characters")
        return
      }

      setError(null)

      try {
        // Call API to create user
        const nameParts = formUser.username.trim().split(" ")
        const firstName = nameParts[0] || "User"
        const lastName = nameParts.slice(1).join(" ") || formUser.username

        await createNewUser({
          first_name: firstName,
          last_name: lastName,
          username: formUser.username,
          gender: (formUser.gender as "MALE" | "FEMALE" | "OTHER") || "MALE",
          password: password,
          confirmed_password: confirmPassword,
          email: formUser.email,
        }).unwrap()

        // Create local user object
        const newUser: User = {
          ...formUser,
          id: Date.now().toString(),
          status: "PENDING",
          joinDate: new Date().toISOString().split("T")[0],
        }

        onSave(newUser)
        onClose()
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred while creating user")
      }
    }
    // Edit mode (update local state only)
    else {
      onSave(formUser)
      onClose()
    }
  }

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-xl font-semibold text-gray-900">
            {mode === "add" ? "Add New User" : "Edit User"}
          </h3>
        </div>

        <div className="p-6 space-y-4">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
              {error}
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Username {mode === "add" && "*"}
            </label>
            <input
              value={formUser?.username || ""}
              onChange={(e) => handleInputChange("username", e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter username"
              disabled={isLoading}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email {mode === "add" && "*"}
            </label>
            <input
              value={formUser?.email || ""}
              onChange={(e) => handleInputChange("email", e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter email"
              type="email"
              disabled={isLoading}
            />
          </div>

          {mode === "add" && (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Password *</label>
                <input
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter password (min 6 characters)"
                  type="password"
                  disabled={isLoading}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Confirm Password *
                </label>
                <input
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Confirm password"
                  type="password"
                  disabled={isLoading}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Gender</label>
                <select
                  value={formUser?.gender || "MALE"}
                  onChange={(e) =>
                    handleInputChange("gender", e.target.value as "MALE" | "FEMALE" | "OTHER")
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  disabled={isLoading}
                >
                  <option value="MALE">Male</option>
                  <option value="FEMALE">Female</option>
                  <option value="OTHER">Other</option>
                </select>
              </div>
            </>
          )}

          {mode === "edit" && (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Role</label>
                <select
                  value={formUser?.role || "USER"}
                  onChange={(e) =>
                    handleInputChange("role", e.target.value as "ADMIN" | "CREATOR" | "USER")
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="USER">User</option>
                  <option value="CREATOR">Creator</option>
                  <option value="ADMIN">Admin</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                <select
                  value={formUser?.status || "ACTIVE"}
                  onChange={(e) =>
                    handleInputChange(
                      "status",
                      e.target.value as "PENDING" | "ACTIVE" | "SUSPENDED" | "BANNED",
                    )
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="ACTIVE">Active</option>
                  <option value="PENDING">Pending</option>
                  <option value="SUSPENDED">Suspended</option>
                  <option value="BANNED">Banned</option>
                </select>
              </div>
            </>
          )}
        </div>

        <div className="px-6 py-4 bg-gray-50 rounded-b-xl flex justify-end gap-3">
          <Button onClick={onClose} disabled={isLoading}>
            Cancel
          </Button>
          <Button onClick={handleSave} variant="primary" disabled={isLoading}>
            {isLoading ? "Saving..." : mode === "add" ? "Add User" : "Save Changes"}
          </Button>
        </div>
      </div>
    </div>
  )
}