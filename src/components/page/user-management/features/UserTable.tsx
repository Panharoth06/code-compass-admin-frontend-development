// components/UserTable.tsx
import Image from "next/image"
import { MoreHorizontal, Edit, Shield, UserX, Ban, Trash2 } from "lucide-react"
import { Table, TableHead, TableRow, TableCell } from "@/components/page/user-management/features/Table"
import { Badge } from "@/components/page/user-management/features/Badge"
import { DropdownMenu, DropdownItem } from "@/components/page/user-management/features/DropdownMenu"
import { getStatusVariant, getRoleVariant } from "@/components/page/user-management/utils/variantUtils"
import type { User } from "@/components/page/user-management/types/User"

interface UserTableProps {
  users: User[]
  onEdit: (user: User) => void
  onChangeRole: (user: User) => void
  onSuspend: (user: User) => void
  onBan: (user: User) => void
  onDelete: (userId: string) => void
}

export function UserTable({
  users,
  onEdit,
  onChangeRole,
  onSuspend,
  onBan,
  onDelete,
}: UserTableProps) {
  return (
    <div className="max-h-[600px] overflow-y-auto scroll-smooth">
      <Table>
        <thead className="sticky top-0 z-20">
          <tr>
            <TableHead>ID</TableHead>
            <TableHead>User</TableHead>
            <TableHead>Role</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Actions</TableHead>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <TableRow key={user.id}>
              <TableCell className="font-medium text-gray-600">#{user.id}</TableCell>
              <TableCell>
                <div className="flex items-center">
                  {user.image_url ? (
                    <Image
                      src={user.image_url}
                      alt={user.username}
                      width={40}
                      height={40}
                      className="rounded-full mr-3 object-cover flex-shrink-0"
                    />
                  ) : (
                    <div className="h-10 w-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-white font-medium text-sm mr-3 flex-shrink-0">
                      {user.username.charAt(0).toUpperCase()}
                    </div>
                  )}
                  <div className="min-w-0">
                    <div className="font-medium text-gray-900 truncate">{user.username}</div>
                    <div className="text-sm text-gray-500 truncate">{user.email}</div>
                  </div>
                </div>
              </TableCell>
              <TableCell>
                <Badge variant={getRoleVariant(user.role)}>{user.role}</Badge>
              </TableCell>
              <TableCell>
                <Badge variant={getStatusVariant(user.status)}>{user.status}</Badge>
              </TableCell>
              <TableCell>
                <DropdownMenu
                  trigger={
                    <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0">
                      <MoreHorizontal className="h-4 w-4 text-gray-500" />
                    </button>
                  }
                >
                  <DropdownItem onClick={() => onEdit(user)}>
                    <Edit className="h-4 w-4" />
                    Edit User
                  </DropdownItem>
                  <DropdownItem onClick={() => onChangeRole(user)}>
                    <Shield className="h-4 w-4" />
                    Change Role
                  </DropdownItem>
                  <DropdownItem
                    onClick={() => onSuspend(user)}
                    className={
                      user.status === "SUSPENDED"
                        ? "text-green-600 hover:bg-green-50"
                        : "text-orange-600 hover:bg-orange-50"
                    }
                  >
                    <UserX className="h-4 w-4" />
                    {user.status === "SUSPENDED" ? "Unsuspend User" : "Suspend User"}
                  </DropdownItem>
                  <DropdownItem
                    onClick={() => onBan(user)}
                    className={
                      user.status === "BANNED" ? "text-green-600 hover:bg-green-50" : "text-red-600 hover:bg-red-50"
                    }
                  >
                    <Ban className="h-4 w-4" />
                    {user.status === "BANNED" ? "Unban User" : "Ban User"}
                  </DropdownItem>
                  <DropdownItem
                    onClick={() => onDelete(user.id)}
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

      <style jsx>{`
        .scroll-smooth {
          scroll-behavior: smooth;
          -webkit-overflow-scrolling: touch;
        }
        .scroll-smooth::-webkit-scrollbar {
          width: 8px;
          height: 8px;
        }
        .scroll-smooth::-webkit-scrollbar-track {
          background: #f1f5f9;
          border-radius: 4px;
        }
        .scroll-smooth::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 4px;
        }
        .scroll-smooth::-webkit-scrollbar-thumb:hover {
          background: #94a3b8;
        }
      `}</style>
    </div>
  )
}