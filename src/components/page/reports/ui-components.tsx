// // ui-components.tsx
// import { ReactNode, ChangeEvent, MouseEvent } from "react"

// // Type definitions
// export interface CardProps {
//   children: ReactNode;
//   className?: string;
// }

// export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
//   children: ReactNode;
//   variant?: "default" | "outline" | "ghost" | "destructive" | "success";
//   size?: "default" | "sm" | "lg";
//   className?: string;
//   onClick?: (e: MouseEvent<HTMLButtonElement>) => void;
//   disabled?: boolean;
// }

// export interface BadgeProps {
//   children: ReactNode;
//   variant?: "default" | "destructive" | "secondary" | "outline" | "warning";
//   className?: string;
// }

// export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
//   className?: string;
//   placeholder?: string;
//   value?: string;
//   onChange?: (e: ChangeEvent<HTMLInputElement>) => void;
// }

// export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
//   className?: string;
//   rows?: number;
//   placeholder?: string;
//   value?: string;
//   onChange?: (e: ChangeEvent<HTMLTextAreaElement>) => void;
// }

// export interface TableProps {
//   children: ReactNode;
//   className?: string;
// }

// export interface TableCellProps {
//   children: ReactNode;
//   className?: string;
// }

// export interface CheckboxProps {
//   checked?: boolean;
//   onCheckedChange?: (checked: boolean) => void;
//   className?: string;
// }

// export interface SelectProps {
//   children: ReactNode;
//   value?: string;
//   onValueChange?: (value: string) => void;
//   className?: string;
// }

// export interface DropdownMenuTriggerProps {
//   children: ReactNode;
//   onClick?: () => void;
//   className?: string;
// }

// export interface DropdownMenuContentProps {
//   children: ReactNode;
//   isOpen?: boolean;
//   onClose?: () => void;
//   align?: "left" | "right";
// }

// export interface DropdownMenuItemProps {
//   children: ReactNode;
//   onClick?: () => void;
//   variant?: "default" | "destructive" | "success";
//   icon?: ReactNode;
// }

// export interface DialogProps {
//   children: ReactNode;
//   open?: boolean;
//   onOpenChange?: (open: boolean) => void;
// }

// // Card Components
// export const Card = ({ children, className = "" }: CardProps) => (
//   <div className={`bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200 ${className}`}>
//     {children}
//   </div>
// )

// export const CardHeader = ({ children, className = "" }: CardProps) => (
//   <div className={`px-6 py-4 ${className}`}>
//     {children}
//   </div>
// )

// export const CardContent = ({ children, className = "" }: CardProps) => (
//   <div className={`px-6 pb-6 ${className}`}>
//     {children}
//   </div>
// )

// export const CardTitle = ({ children, className = "" }: CardProps) => (
//   <h3 className={`text-lg font-semibold text-gray-900 ${className}`}>
//     {children}
//   </h3>
// )

// export const CardDescription = ({ children, className = "" }: CardProps) => (
//   <p className={`text-sm text-gray-500 mt-1 ${className}`}>
//     {children}
//   </p>
// )

// // Badge Component
// export const Badge = ({ children, variant = "default", className = "" }: BadgeProps) => {
//   const variants = {
//     default: "bg-emerald-100 text-emerald-800 border-emerald-200",
//     destructive: "bg-red-100 text-red-800 border-red-200",
//     secondary: "bg-amber-100 text-amber-800 border-amber-200",
//     outline: "bg-gray-50 text-gray-600 border-gray-200",
//     warning: "bg-orange-100 text-orange-800 border-orange-200"
//   }
  
//   return (
//     <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${variants[variant]} ${className}`}>
//       {children}
//     </span>
//   )
// }

// // Button Component
// export const Button = ({ children, variant = "default", size = "default", className = "", onClick, disabled, ...props }: ButtonProps) => {
//   const variants = {
//     default: "bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:from-blue-700 hover:to-blue-800 shadow-sm",
//     outline: "border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 hover:border-gray-400",
//     ghost: "text-gray-700 hover:bg-gray-100",
//     destructive: "bg-gradient-to-r from-red-600 to-red-700 text-white hover:from-red-700 hover:to-red-800 shadow-sm",
//     success: "bg-gradient-to-r from-emerald-600 to-emerald-700 text-white hover:from-emerald-700 hover:to-emerald-800 shadow-sm"
//   }
  
//   const sizes = {
//     default: "px-4 py-2 text-sm",
//     sm: "px-3 py-1.5 text-sm",
//     lg: "px-6 py-3 text-base",
//   }
  
//   return (
//     <button
//       className={`inline-flex items-center justify-center rounded-lg font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ${variants[variant]} ${sizes[size]} ${className}`}
//       onClick={onClick}
//       disabled={disabled}
//       {...props}
//     >
//       {children}
//     </button>
//   )
// }

// // Input Component
// export const Input = ({ className = "", ...props }: InputProps) => (
//   <input
//     className={`flex h-11 w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:opacity-50 transition-colors ${className}`}
//     {...props}
//   />
// )

// // Textarea Component
// export const Textarea = ({ className = "", rows = 3, ...props }: TextareaProps) => (
//   <textarea
//     className={`flex w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:opacity-50 transition-colors ${className}`}
//     rows={rows}
//     {...props}
//   />
// )

// // Table Components
// export const Table = ({ children, className = "" }: TableProps) => (
//   <div className="overflow-hidden rounded-lg border border-gray-200">
//     <div className="overflow-x-auto">
//       <table className={`w-full table-auto ${className}`}>
//         {children}
//       </table>
//     </div>
//   </div>
// )

// export const TableHeader = ({ children }: { children: ReactNode }) => (
//   <thead className="bg-gradient-to-r from-gray-50 to-gray-100">
//     {children}
//   </thead>
// )

// export const TableBody = ({ children }: { children: ReactNode }) => (
//   <tbody className="divide-y divide-gray-200 bg-white">
//     {children}
//   </tbody>
// )

// export const TableRow = ({ children, className = "" }: CardProps) => (
//   <tr className={`hover:bg-gray-50 transition-colors ${className}`}>
//     {children}
//   </tr>
// )

// export const TableHead = ({ children, className = "" }: CardProps) => (
//   <th className={`px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider ${className}`}>
//     {children}
//   </th>
// )

// export const TableCell = ({ children, className = "" }: TableCellProps) => (
//   <td className={`px-6 py-4 whitespace-nowrap text-sm ${className}`}>
//     {children}
//   </td>
// )

// // Checkbox Component
// export const Checkbox = ({ checked, onCheckedChange, className = "" }: CheckboxProps) => (
//   <input
//     type="checkbox"
//     checked={checked}
//     onChange={(e) => onCheckedChange?.(e.target.checked)}
//     className={`h-4 w-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500 focus:ring-offset-0 ${className}`}
//   />
// )

// // Select Component
// export const Select = ({ children, value, onValueChange, className = "" }: SelectProps) => {
//   return (
//     <select
//       value={value}
//       onChange={(e) => onValueChange?.(e.target.value)}
//       className={`flex h-11 w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${className}`}
//     >
//       {children}
//     </select>
//   )
// }

// // Dropdown Menu Components
// export const DropdownMenu = ({ children }: { children: ReactNode }) => (
//   <div className="relative inline-block text-left">
//     {children}
//   </div>
// )

// export const DropdownMenuTrigger = ({ children, onClick, className = "" }: DropdownMenuTriggerProps) => (
//   <button
//     onClick={onClick}
//     className={`inline-flex items-center justify-center rounded-lg p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors ${className}`}
//   >
//     {children}
//   </button>
// )

// export const DropdownMenuContent = ({ children, isOpen, onClose, align = "right" }: DropdownMenuContentProps) => {
//   if (!isOpen) return null
  
//   const alignClasses = align === "left" ? "left-0" : "right-0"
  
//   return (
//     <>
//       <div className="fixed inset-0 z-10" onClick={onClose} />
//       <div className={`absolute ${alignClasses} top-full mt-2 w-48 rounded-lg shadow-lg bg-white ring-1 ring-black ring-opacity-5 z-20 border border-gray-200`}>
//         <div className="py-1">
//           {children}
//         </div>
//       </div>
//     </>
//   )
// }

// export const DropdownMenuItem = ({ children, onClick, variant = "default", icon }: DropdownMenuItemProps) => {
//   const variants = {
//     default: "text-gray-700 hover:bg-gray-50",
//     destructive: "text-red-600 hover:bg-red-50",
//     success: "text-emerald-600 hover:bg-emerald-50"
//   }
  
//   return (
//     <button
//       onClick={onClick}
//       className={`flex items-center w-full px-4 py-2 text-sm transition-colors ${variants[variant]}`}
//     >
//       {icon && <span className="mr-3">{icon}</span>}
//       {children}
//     </button>
//   )
// }

// // Dialog Components
// export const Dialog = ({ children, open, onOpenChange }: DialogProps) => {
//   if (!open) return null
  
//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
//       <div className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm" onClick={() => onOpenChange?.(false)} />
//       <div className="relative bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-gray-200">
//         {children}
//       </div>
//     </div>
//   )
// }

// export const DialogContent = ({ children, className = "" }: CardProps) => (
//   <div className={`p-6 ${className}`}>
//     {children}
//   </div>
// )

// export const DialogHeader = ({ children }: { children: ReactNode }) => (
//   <div className="mb-6 pb-4 border-b border-gray-200">
//     {children}
//   </div>
// )

// export const DialogTitle = ({ children, className = "" }: CardProps) => (
//   <h2 className={`text-xl font-semibold text-gray-900 ${className}`}>
//     {children}
//   </h2>
// )

// export const DialogDescription = ({ children, className = "" }: CardProps) => (
//   <p className={`text-sm text-gray-500 mt-2 ${className}`}>
//     {children}
//   </p>
// )

// export const DialogFooter = ({ children, className = "" }: CardProps) => (
//   <div className={`flex justify-end space-x-3 mt-8 pt-4 border-t border-gray-200 ${className}`}>
//     {children}
//   </div>
// )

"use client"

import type React from "react"

// ui-components.tsx
import type { ReactNode, ChangeEvent, MouseEvent } from "react"

// Type definitions
export interface CardProps {
  children: ReactNode
  className?: string
}

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode
  variant?: "default" | "outline" | "ghost" | "destructive" | "success"
  size?: "default" | "sm" | "lg"
  className?: string
  onClick?: (e: MouseEvent<HTMLButtonElement>) => void
  disabled?: boolean
}

export interface BadgeProps {
  children: ReactNode
  variant?: "default" | "destructive" | "secondary" | "outline" | "warning"
  className?: string
}

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  className?: string
  placeholder?: string
  value?: string
  onChange?: (e: ChangeEvent<HTMLInputElement>) => void
}

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  className?: string
  rows?: number
  placeholder?: string
  value?: string
  onChange?: (e: ChangeEvent<HTMLTextAreaElement>) => void
}

export interface TableProps {
  children: ReactNode
  className?: string
}

export interface TableCellProps {
  children: ReactNode
  className?: string
}

export interface CheckboxProps {
  checked?: boolean
  onCheckedChange?: (checked: boolean) => void
  className?: string
}

export interface SelectProps {
  children: ReactNode
  value?: string
  onValueChange?: (value: string) => void
  className?: string
}

export interface DropdownMenuTriggerProps {
  children: ReactNode
  onClick?: () => void
  className?: string
}

export interface DropdownMenuContentProps {
  children: ReactNode
  isOpen?: boolean
  onClose?: () => void
  align?: "left" | "right"
}

export interface DropdownMenuItemProps {
  children: ReactNode
  onClick?: () => void
  variant?: "default" | "destructive" | "success"
  icon?: ReactNode
}

export interface DialogProps {
  children: ReactNode
  open?: boolean
  onOpenChange?: (open: boolean) => void
}

// Card Components
export const Card = ({ children, className = "" }: CardProps) => (
  <div
    className={`bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200 ${className}`}
  >
    {children}
  </div>
)

export const CardHeader = ({ children, className = "" }: CardProps) => (
  <div className={`px-6 py-4 ${className}`}>{children}</div>
)

export const CardContent = ({ children, className = "" }: CardProps) => (
  <div className={`px-6 pb-6 ${className}`}>{children}</div>
)

export const CardTitle = ({ children, className = "" }: CardProps) => (
  <h3 className={`text-lg font-semibold text-gray-900 ${className}`}>{children}</h3>
)

export const CardDescription = ({ children, className = "" }: CardProps) => (
  <p className={`text-sm text-gray-500 mt-1 ${className}`}>{children}</p>
)

// Badge Component
export const Badge = ({ children, variant = "default", className = "" }: BadgeProps) => {
  const variants = {
    default: "bg-emerald-100 text-emerald-800 border-emerald-200",
    destructive: "bg-red-100 text-red-800 border-red-200",
    secondary: "bg-amber-100 text-amber-800 border-amber-200",
    outline: "bg-gray-50 text-gray-600 border-gray-200",
    warning: "bg-orange-100 text-orange-800 border-orange-200",
  }

  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  )
}

// Button Component
export const Button = ({
  children,
  variant = "default",
  size = "default",
  className = "",
  onClick,
  disabled,
  ...props
}: ButtonProps) => {
  const variants = {
    default: "bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:from-blue-700 hover:to-blue-800 shadow-sm",
    outline: "border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 hover:border-gray-400",
    ghost: "text-gray-700 hover:bg-gray-100",
    destructive: "bg-gradient-to-r from-red-600 to-red-700 text-white hover:from-red-700 hover:to-red-800 shadow-sm",
    success:
      "bg-gradient-to-r from-emerald-600 to-emerald-700 text-white hover:from-emerald-700 hover:to-emerald-800 shadow-sm",
  }

  const sizes = {
    default: "px-4 py-2 text-sm",
    sm: "px-3 py-1.5 text-sm",
    lg: "px-6 py-3 text-base",
  }

  return (
    <button
      className={`inline-flex items-center justify-center rounded-lg font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ${variants[variant]} ${sizes[size]} ${className}`}
      onClick={onClick}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  )
}

// Input Component
export const Input = ({ className = "", ...props }: InputProps) => (
  <input
    className={`flex h-11 w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:opacity-50 transition-colors ${className}`}
    {...props}
  />
)

// Textarea Component
export const Textarea = ({ className = "", rows = 3, ...props }: TextareaProps) => (
  <textarea
    className={`flex w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:opacity-50 transition-colors ${className}`}
    rows={rows}
    {...props}
  />
)

// Table Components
export const Table = ({ children, className = "" }: TableProps) => (
  <div className="overflow-hidden rounded-lg border border-gray-200">
    <div className="overflow-x-auto">
      <table className={`w-full table-auto ${className}`}>{children}</table>
    </div>
  </div>
)

export const TableHeader = ({ children }: { children: ReactNode }) => (
  <thead className="bg-gradient-to-r from-gray-50 to-gray-100">{children}</thead>
)

export const TableBody = ({ children }: { children: ReactNode }) => (
  <tbody className="divide-y divide-gray-200 bg-white">{children}</tbody>
)

export const TableRow = ({ children, className = "" }: CardProps) => (
  <tr className={`hover:bg-gray-50 transition-colors ${className}`}>{children}</tr>
)

export const TableHead = ({ children, className = "" }: CardProps) => (
  <th className={`px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider ${className}`}>
    {children}
  </th>
)

export const TableCell = ({ children, className = "" }: TableCellProps) => (
  <td className={`px-6 py-4 whitespace-nowrap text-sm ${className}`}>{children}</td>
)

// Checkbox Component
export const Checkbox = ({ checked, onCheckedChange, className = "" }: CheckboxProps) => (
  <input
    type="checkbox"
    checked={checked}
    onChange={(e) => onCheckedChange?.(e.target.checked)}
    className={`h-4 w-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500 focus:ring-offset-0 ${className}`}
  />
)

// Select Component
export const Select = ({ children, value, onValueChange, className = "" }: SelectProps) => {
  return (
    <select
      value={value}
      onChange={(e) => onValueChange?.(e.target.value)}
      className={`flex h-11 w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${className}`}
    >
      {children}
    </select>
  )
}

// Dropdown Menu Components
export const DropdownMenu = ({ children }: { children: ReactNode }) => (
  <div className="relative inline-block text-left">{children}</div>
)

export const DropdownMenuTrigger = ({ children, onClick, className = "" }: DropdownMenuTriggerProps) => (
  <button
    onClick={onClick}
    className={`inline-flex items-center justify-center rounded-lg p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors ${className}`}
  >
    {children}
  </button>
)

export const DropdownMenuContent = ({ children, isOpen, onClose, align = "right" }: DropdownMenuContentProps) => {
  if (!isOpen) return null

  const alignClasses = align === "left" ? "left-0" : "right-0"

  return (
    <>
      <div className="fixed inset-0 z-10" onClick={onClose} />
      <div
        className={`absolute ${alignClasses} top-full mt-2 w-48 rounded-lg shadow-lg bg-white ring-1 ring-black ring-opacity-5 z-20 border border-gray-200`}
      >
        <div className="py-1">{children}</div>
      </div>
    </>
  )
}

export const DropdownMenuItem = ({ children, onClick, variant = "default", icon }: DropdownMenuItemProps) => {
  const variants = {
    default: "text-gray-700 hover:bg-gray-50",
    destructive: "text-red-600 hover:bg-red-50",
    success: "text-emerald-600 hover:bg-emerald-50",
  }

  return (
    <button
      onClick={onClick}
      className={`flex items-center w-full px-4 py-2 text-sm transition-colors ${variants[variant]}`}
    >
      {icon && <span className="mr-3">{icon}</span>}
      {children}
    </button>
  )
}

// Dialog Components
export const Dialog = ({ children, open, onOpenChange }: DialogProps) => {
  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm" onClick={() => onOpenChange?.(false)} />
      <div className="relative bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-gray-200">
        {children}
      </div>
    </div>
  )
}

export const DialogContent = ({ children, className = "" }: CardProps) => (
  <div className={`p-6 ${className}`}>{children}</div>
)

export const DialogHeader = ({ children }: { children: ReactNode }) => (
  <div className="mb-6 pb-4 border-b border-gray-200">{children}</div>
)

export const DialogTitle = ({ children, className = "" }: CardProps) => (
  <h2 className={`text-xl font-semibold text-gray-900 ${className}`}>{children}</h2>
)

export const DialogDescription = ({ children, className = "" }: CardProps) => (
  <p className={`text-sm text-gray-500 mt-2 ${className}`}>{children}</p>
)

export const DialogFooter = ({ children, className = "" }: CardProps) => (
  <div className={`flex justify-end space-x-3 mt-8 pt-4 border-t border-gray-200 ${className}`}>{children}</div>
)
