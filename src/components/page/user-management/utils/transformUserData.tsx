// utils/transformUserData.tsx
import type { User } from "@/components/page/user-management/types/User"

export interface ApiUser {
  id?: string
  username?: string
  email?: string
  role?: string
  status?: string
  joinDate?: string
  lastActive?: string
  bio?: string
  location?: string
  website?: string
  github?: string
  linkedin?: string
  image_url?: string
  gender?: string
  dob?: string
}

export const transformUserData = (apiUsers: ApiUser[]): User[] => {
  return apiUsers.map((apiUser, index) => ({
    id: (index + 1).toString(),
    username: apiUser.username || `user${index + 1}`,
    email: apiUser.email || `${apiUser.username}@example.com`,
    role: (apiUser.role || "USER") as "ADMIN" | "CREATOR" | "USER",
    status: (apiUser.status || "PENDING") as "PENDING" | "ACTIVE" | "SUSPENDED" | "BANNED",
    joinDate: apiUser.joinDate || new Date().toISOString().split("T")[0],
    lastActive: apiUser.lastActive || new Date().toISOString().split("T")[0],
    bio: apiUser.bio || "",
    location: apiUser.location || "",
    website: apiUser.website || "",
    github: apiUser.github || "",
    linkedin: apiUser.linkedin || "",
    image_url: apiUser.image_url || "",
    gender: (apiUser.gender || "MALE") as "MALE" | "FEMALE" | "OTHER",
    dob: apiUser.dob || "",
  }))
}