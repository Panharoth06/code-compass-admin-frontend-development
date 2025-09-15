"use client"

import { useState, useEffect } from "react"
import { Plus, MoreHorizontal, Edit, Trash2, X, UserX, Shield, Ban } from "lucide-react"

interface User {
  id: string
  user: string
  email: string
  role: "Creator" | "User" | "Admin"
  status: "Active" | "Pending" | "Suspended" | "Banned"
  joinDate: string
  lastActive: string
}

const mockUsers: User[] = [
  { id: "1", user: "alex_thunder", email: "alex.thunder@gmail.com", role: "Creator", status: "Active", joinDate: "2024-01-15", lastActive: "2024-03-10" },
  { id: "2", user: "koko", email: "koko.thunder@gmail.com", role: "User", status: "Active", joinDate: "2024-02-20", lastActive: "2024-03-09" },
  { id: "3", user: "James", email: "james.thunder@gmail.com", role: "Creator", status: "Pending", joinDate: "2024-03-01", lastActive: "2024-03-08" },
  { id: "4", user: "Steven", email: "st7.thunder@gmail.com", role: "Creator", status: "Pending", joinDate: "2024-03-05", lastActive: "2024-03-07" },
  { id: "5", user: "bokhol", email: "bokhol@gmail.com", role: "Creator", status: "Suspended", joinDate: "2024-01-10", lastActive: "2024-02-28" },
  { id: "6", user: "lama", email: "lama@gmail.com", role: "Creator", status: "Pending", joinDate: "2024-03-03", lastActive: "2024-03-06" },
  { id: "7", user: "sarah_dev", email: "sarah.dev@gmail.com", role: "User", status: "Active", joinDate: "2024-02-15", lastActive: "2024-03-10" },
  { id: "8", user: "mike_banned", email: "mike.banned@gmail.com", role: "User", status: "Banned", joinDate: "2024-01-20", lastActive: "2024-02-15" },
]

// --- Modern Button Component ---
function Button({ children, onClick, className = "", variant = "default" }: { 
  children: React.ReactNode; 
  onClick?: () => void; 
  className?: string;
  variant?: "default" | "primary" | "danger";
}) {
  const variants = {
    default: "bg-white hover:bg-gray-50 text-gray-700 border-gray-200",
    primary: "bg-blue-600 hover:bg-blue-700 text-white border-blue-600",
    danger: "bg-red-600 hover:bg-red-700 text-white border-red-600"
  }
  
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-lg border font-medium text-sm transition-colors flex items-center gap-2 ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  )
}

// --- Modern Badge Component ---
function Badge({ children, variant }: { children: React.ReactNode; variant?: "default" | "secondary" | "destructive" | "warning" }) {
  const variants = {
    default: "bg-green-100 text-green-800 border-green-200",
    secondary: "bg-blue-100 text-blue-800 border-blue-200",
    destructive: "bg-red-100 text-red-800 border-red-200",
    warning: "bg-yellow-100 text-yellow-800 border-yellow-200"
  }
  
  return (
    <span className={`px-3 py-1 rounded-full text-xs font-medium border ${variants[variant || "default"]}`}>
      {children}
    </span>
  )
}

// --- Dropdown Menu Component ---
function DropdownMenu({ children, trigger }: { children: React.ReactNode; trigger: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false)
  
  return (
    <div className="relative">
      <div onClick={() => setIsOpen(!isOpen)} className="cursor-pointer">
        {trigger}
      </div>
      {isOpen && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setIsOpen(false)} />
          <div className="absolute right-0 top-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg py-1 z-20 min-w-48">
            {children}
          </div>
        </>
      )}
    </div>
  )
}

function DropdownItem({ children, onClick, className = "" }: { 
  children: React.ReactNode; 
  onClick: () => void; 
  className?: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`w-full px-4 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2 ${className}`}
    >
      {children}
    </button>
  )
}

// --- Modern Table Components ---
function Table({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
      <table className="w-full">{children}</table>
    </div>
  )
}

function TableHead({ children }: { children: React.ReactNode }) {
  return <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider bg-gray-50">{children}</th>
}

function TableRow({ children }: { children: React.ReactNode }) {
  return <tr className="hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-b-0">{children}</tr>
}

function TableCell({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <td className={`px-6 py-4 text-sm ${className}`}>{children}</td>
}

// --- Modern Toast System ---
interface ToastProps {
  id: number
  title: string
  description?: string
  type?: "success" | "error" | "warning"
}

function ToastContainer({ toasts, removeToast }: { toasts: ToastProps[]; removeToast: (id: number) => void }) {
  useEffect(() => {
    const timers = toasts.map((toast) =>
      setTimeout(() => removeToast(toast.id), 4000)
    )
    return () => timers.forEach(clearTimeout)
  }, [toasts, removeToast])
  
  return (
    <div className="fixed top-6 right-6 flex flex-col gap-3 z-50">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`px-4 py-3 rounded-lg shadow-lg text-white font-medium border-l-4 ${
            toast.type === "error" 
              ? "bg-red-500 border-red-700" 
              : toast.type === "warning"
              ? "bg-yellow-500 border-yellow-700"
              : "bg-green-500 border-green-700"
          }`}
        >
          <div className="flex justify-between items-start">
            <div>
              <div className="font-semibold">{toast.title}</div>
              {toast.description && <div className="text-sm opacity-90 mt-1">{toast.description}</div>}
            </div>
            <button 
              onClick={() => removeToast(toast.id)}
              className="ml-4 text-white/80 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}

// --- Role Change Dialog ---
function RoleChangeDialog({ 
  user, 
  open, 
  onClose, 
  onSave 
}: { 
  user: User | null; 
  open: boolean; 
  onClose: () => void; 
  onSave: (userId: string, newRole: User['role']) => void;
}) {
  const [selectedRole, setSelectedRole] = useState<User['role']>('User')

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
          <p className="text-gray-600 text-sm mt-1">Change role for {user.user}</p>
        </div>
        
        <div className="p-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">Select New Role</label>
            <div className="space-y-3">
              {(['User', 'Creator', 'Admin'] as const).map((role) => (
                <label key={role} className="flex items-center">
                  <input
                    type="radio"
                    value={role}
                    checked={selectedRole === role}
                    onChange={(e) => setSelectedRole(e.target.value as User['role'])}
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

// --- User Dialog (for both Add and Edit) ---
function UserDialog({ 
  user, 
  open, 
  onClose, 
  onSave, 
  mode 
}: { 
  user: User | null; 
  open: boolean; 
  onClose: () => void; 
  onSave: (user: User) => void;
  mode: "add" | "edit";
}) {
  const [formUser, setFormUser] = useState<User | null>(null)

  useEffect(() => {
    if (mode === "add" && open) {
      setFormUser({
        id: "",
        user: "",
        email: "",
        role: "User",
        status: "Pending",
        joinDate: new Date().toISOString().split('T')[0],
        lastActive: new Date().toISOString().split('T')[0]
      })
    } else {
      setFormUser(user)
    }
  }, [user, open, mode])

  if (!open) return null
  
  const handleSave = () => {
    if (!formUser) return
    
    if (mode === "add") {
      const newUser = {
        ...formUser,
        id: Date.now().toString()
      }
      onSave(newUser)
    } else {
      onSave(formUser)
    }
    onClose()
  }

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-xl font-semibold text-gray-900">
            {mode === "add" ? "Add New User" : "Edit User"}
          </h3>
        </div>
        
        <div className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Username</label>
            <input
              value={formUser?.user || ""}
              onChange={(e) => setFormUser(formUser ? { ...formUser, user: e.target.value } : null)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter username"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
            <input
              value={formUser?.email || ""}
              onChange={(e) => setFormUser(formUser ? { ...formUser, email: e.target.value } : null)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter email"
              type="email"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Role</label>
            <select
              value={formUser?.role || ""}
              onChange={(e) => setFormUser(formUser ? { ...formUser, role: e.target.value as User['role'] } : null)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="User">User</option>
              <option value="Creator">Creator</option>
              <option value="Admin">Admin</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
            <select
              value={formUser?.status || ""}
              onChange={(e) => setFormUser(formUser ? { ...formUser, status: e.target.value as User['status'] } : null)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="Active">Active</option>
              <option value="Pending">Pending</option>
              <option value="Suspended">Suspended</option>
              <option value="Banned">Banned</option>
            </select>
          </div>
        </div>
        
        <div className="px-6 py-4 bg-gray-50 rounded-b-xl flex justify-end gap-3">
          <Button onClick={onClose}>Cancel</Button>
          <Button onClick={handleSave} variant="primary">
            {mode === "add" ? "Add User" : "Save Changes"}
          </Button>
        </div>
      </div>
    </div>
  )
}

// --- Main Component ---
export default function UserManagementPage() {
  const [users, setUsers] = useState<User[]>(mockUsers)
  const [editingUser, setEditingUser] = useState<User | null>(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [dialogMode, setDialogMode] = useState<"add" | "edit">("edit")
  const [roleChangeUser, setRoleChangeUser] = useState<User | null>(null)
  const [isRoleDialogOpen, setIsRoleDialogOpen] = useState(false)
  const [toasts, setToasts] = useState<ToastProps[]>([])

  const addToast = (toast: Omit<ToastProps, "id">) => {
    const id = new Date().getTime()
    setToasts((prev) => [...prev, { ...toast, id }])
  }
  
  const removeToast = (id: number) => setToasts((prev) => prev.filter((t) => t.id !== id))

  const handleEditUser = (user: User) => {
    setEditingUser(user)
    setDialogMode("edit")
    setIsDialogOpen(true)
  }

  const handleAddUser = () => {
    setEditingUser(null)
    setDialogMode("add")
    setIsDialogOpen(true)
  }

  const handleChangeRole = (user: User) => {
    setRoleChangeUser(user)
    setIsRoleDialogOpen(true)
  }

  const handleSuspendUser = (user: User) => {
    const newStatus = user.status === "Suspended" ? "Active" : "Suspended"
    setUsers(users.map((u) => (u.id === user.id ? { ...u, status: newStatus } : u)))
    addToast({
      title: newStatus === "Suspended" ? "User Suspended" : "User Unsuspended",
      description: `${user.user} has been ${newStatus === "Suspended" ? "suspended" : "reactivated"}.`,
      type: newStatus === "Suspended" ? "warning" : "success",
    })
  }

  const handleBanUser = (user: User) => {
    const newStatus = user.status === "Banned" ? "Active" : "Banned"
    setUsers(users.map((u) => (u.id === user.id ? { ...u, status: newStatus } : u)))
    addToast({
      title: newStatus === "Banned" ? "User Banned" : "User Unbanned",
      description: `${user.user} has been ${newStatus === "Banned" ? "banned" : "unbanned"}.`,
      type: newStatus === "Banned" ? "error" : "success",
    })
  }

  const handleSaveUser = (userData: User) => {
    if (dialogMode === "add") {
      setUsers([...users, userData])
      addToast({
        title: "User Added",
        description: `${userData.user} has been successfully added.`,
        type: "success",
      })
    } else {
      setUsers(users.map((user) => (user.id === userData.id ? userData : user)))
      addToast({
        title: "User Updated",
        description: `${userData.user} has been successfully updated.`,
        type: "success",
      })
    }
  }

  const handleSaveRole = (userId: string, newRole: User['role']) => {
    const user = users.find((u) => u.id === userId)
    setUsers(users.map((u) => (u.id === userId ? { ...u, role: newRole } : u)))
    addToast({
      title: "Role Changed",
      description: `${user?.user}'s role has been changed to ${newRole}.`,
      type: "success",
    })
  }

  const handleDeleteUser = (userId: string) => {
    const user = users.find((u) => u.id === userId)
    setUsers(users.filter((user) => user.id !== userId))
    addToast({
      title: "User Deleted",
      description: `${user?.user} has been successfully deleted.`,
      type: "error",
    })
  }

  const getStatusVariant = (status: string) => {
    switch (status) {
      case "Active": return "default"
      case "Pending": return "warning"
      case "Suspended": case "Banned": return "destructive"
      default: return "secondary"
    }
  }

  const getRoleVariant = (role: string) => {
    switch (role) {
      case "Admin": return "destructive"
      case "Creator": return "secondary"
      default: return "default"
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <ToastContainer toasts={toasts} removeToast={removeToast} />
      
      <div className="max-w-7xl mx-auto p-6">
        <div className="mb-8">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">User Management</h1>
              <p className="text-gray-600">Manage user accounts, roles, and permissions across your platform</p>
            </div>
            <Button onClick={handleAddUser} variant="primary">
              <Plus className="h-4 w-4" />
              Add User
            </Button>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">All Users ({users.length})</h2>
          </div>
          
          <Table>
            <thead>
              <TableRow>
                <TableHead>User</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Join Date</TableHead>
                <TableHead>Last Active</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </thead>
            <tbody>
              {users.map((user) => (
                <TableRow key={user.id}>
                  <TableCell>
                    <div className="flex items-center">
                      <div className="h-10 w-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-white font-medium text-sm mr-3">
                        {user.user.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">{user.user}</div>
                        <div className="text-sm text-gray-500">{user.email}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={getRoleVariant(user.role)}>{user.role}</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant={getStatusVariant(user.status)}>{user.status}</Badge>
                  </TableCell>
                  <TableCell className="text-gray-600">
                    {new Date(user.joinDate).toLocaleDateString()}
                  </TableCell>
                  <TableCell className="text-gray-600">
                    {new Date(user.lastActive).toLocaleDateString()}
                  </TableCell>
                  <TableCell>
                    <DropdownMenu
                      trigger={
                        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                          <MoreHorizontal className="h-4 w-4 text-gray-500" />
                        </button>
                      }
                    >
                      <DropdownItem onClick={() => handleEditUser(user)}>
                        <Edit className="h-4 w-4" />
                        Edit User
                      </DropdownItem>
                      <DropdownItem onClick={() => handleChangeRole(user)}>
                        <Shield className="h-4 w-4" />
                        Change Role
                      </DropdownItem>
                      <DropdownItem 
                        onClick={() => handleSuspendUser(user)}
                        className={user.status === "Suspended" ? "text-green-600 hover:bg-green-50" : "text-orange-600 hover:bg-orange-50"}
                      >
                        <UserX className="h-4 w-4" />
                        {user.status === "Suspended" ? "Unsuspend User" : "Suspend User"}
                      </DropdownItem>
                      <DropdownItem 
                        onClick={() => handleBanUser(user)}
                        className={user.status === "Banned" ? "text-green-600 hover:bg-green-50" : "text-red-600 hover:bg-red-50"}
                      >
                        <Ban className="h-4 w-4" />
                        {user.status === "Banned" ? "Unban User" : "Ban User"}
                      </DropdownItem>
                      <DropdownItem 
                        onClick={() => handleDeleteUser(user.id)} 
                        className="text-red-600 hover:bg-red-50 border-t border-gray-100"
                      >
                        <Trash2 className="h-4 w-4" />
                        Delete User
                      </DropdownItem>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </tbody>
          </Table>
        </div>

        <UserDialog
          user={editingUser}
          open={isDialogOpen}
          onClose={() => {
            setIsDialogOpen(false)
            setEditingUser(null)
          }}
          onSave={handleSaveUser}
          mode={dialogMode}
        />

        <RoleChangeDialog
          user={roleChangeUser}
          open={isRoleDialogOpen}
          onClose={() => {
            setIsRoleDialogOpen(false)
            setRoleChangeUser(null)
          }}
          onSave={handleSaveRole}
        />
      </div>
    </div>
  )
}