// utils/variantUtils.tsx
export function getStatusVariant(
  status: string,
): "default" | "secondary" | "destructive" | "warning" {
  switch (status) {
    case "ACTIVE":
      return "default"
    case "PENDING":
      return "warning"
    case "SUSPENDED":
    case "BANNED":
      return "destructive"
    default:
      return "secondary"
  }
}

export function getRoleVariant(role: string): "default" | "secondary" | "destructive" | "warning" {
  switch (role) {
    case "ADMIN":
      return "destructive"
    case "CREATOR":
      return "secondary"
    default:
      return "default"
  }
}