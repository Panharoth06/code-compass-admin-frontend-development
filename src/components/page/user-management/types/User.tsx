// types/User.tsx
export interface User {
  id: string
  username: string
  email: string
  role: "ADMIN" | "CREATOR" | "USER"
  status: "PENDING" | "ACTIVE" | "SUSPENDED" | "BANNED"
  joinDate: string
  lastActive: string
  bio?: string
  location?: string
  website?: string
  github?: string
  linkedin?: string
  image_url?: string
  gender?: "MALE" | "FEMALE" | "OTHER"
  dob?: string
}