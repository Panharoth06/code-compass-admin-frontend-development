// "use client"

// import React from "react" // ✅ added so React.Children & React.cloneElement work
// import { useState, useEffect } from "react"
// import { Award, Star, Trophy, Target, Medal, Crown, X, ChevronDown } from "lucide-react"

// interface BadgeItem {
//   id: string
//   name: string
//   description: string
//   icon: string
//   color: string
//   criteria: string
//   creator: string
//   status: "Pending" | "Approved" | "Rejected"
//   createdDate: string
//   category: "Achievement" | "Progress" | "Special" | "Milestone"
// }

// interface BadgeDialogProps {
//   badge: BadgeItem | null
//   open: boolean
//   onClose: () => void
//   onSave?: (badge: BadgeItem) => void
//   mode: "view" | "edit" | "create"
// }

// const iconOptions = [
//   { value: "Award", label: "Award", component: Award },
//   { value: "Star", label: "Star", component: Star },
//   { value: "Trophy", label: "Trophy", component: Trophy },
//   { value: "Target", label: "Target", component: Target },
//   { value: "Medal", label: "Medal", component: Medal },
//   { value: "Crown", label: "Crown", component: Crown },
// ]

// const colorOptions = [
//   { value: "#059669", label: "Green" },
//   { value: "#3b82f6", label: "Blue" },
//   { value: "#8b5cf6", label: "Purple" },
//   { value: "#f59e0b", label: "Yellow" },
//   { value: "#ef4444", label: "Red" },
//   { value: "#06b6d4", label: "Cyan" },
//   { value: "#84cc16", label: "Lime" },
//   { value: "#f97316", label: "Orange" },
// ]

// // Simple Custom Components
// const Dialog = ({ children, open }: { children: React.ReactNode; open: boolean }) => {
//   if (!open) return null
//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center">
//       <div className="fixed inset-0 bg-black bg-opacity-50"></div>
//       <div className="relative bg-white rounded-lg shadow-lg max-w-md w-full mx-4 max-h-[90vh] overflow-auto">
//         {children}
//       </div>
//     </div>
//   )
// }

// const DialogContent = ({ children }: { children: React.ReactNode }) => (
//   <div className="p-6">{children}</div>
// )

// const DialogHeader = ({ children }: { children: React.ReactNode }) => (
//   <div className="mb-4">{children}</div>
// )

// const DialogTitle = ({ children }: { children: React.ReactNode }) => (
//   <h2 className="text-lg font-semibold text-gray-900">{children}</h2>
// )

// const DialogFooter = ({ children }: { children: React.ReactNode }) => (
//   <div className="flex justify-end gap-2 mt-6 pt-4 border-t">{children}</div>
// )

// const Button = ({ 
//   children, 
//   onClick, 
//   variant = "default", 
//   className = "" 
// }: { 
//   children: React.ReactNode
//   onClick: () => void
//   variant?: "default" | "outline"
//   className?: string
// }) => (
//   <button
//     onClick={onClick}
//     className={`px-4 py-2 rounded-md font-medium transition-colors ${
//       variant === "outline" 
//         ? "border border-gray-300 text-gray-700 hover:bg-gray-50" 
//         : "bg-blue-600 text-white hover:bg-blue-700"
//     } ${className}`}
//   >
//     {children}
//   </button>
// )

// const Input = ({ 
//   id, 
//   value, 
//   onChange, 
//   readOnly = false, 
//   placeholder = "",
//   className = ""
// }: { 
//   id?: string
//   value: string
//   onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
//   readOnly?: boolean
//   placeholder?: string
//   className?: string
// }) => (
//   <input
//     id={id}
//     type="text"
//     value={value}
//     onChange={onChange}
//     readOnly={readOnly}
//     placeholder={placeholder}
//     className={`w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
//       readOnly ? "bg-gray-50" : ""
//     } ${className}`}
//   />
// )

// const Label = ({ children, htmlFor, className = "" }: { 
//   children: React.ReactNode
//   htmlFor?: string
//   className?: string
// }) => (
//   <label htmlFor={htmlFor} className={`text-sm font-medium text-gray-700 ${className}`}>
//     {children}
//   </label>
// )

// const Textarea = ({ 
//   id, 
//   value, 
//   onChange, 
//   readOnly = false, 
//   placeholder = "",
//   className = ""
// }: { 
//   id?: string
//   value: string
//   onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void
//   readOnly?: boolean
//   placeholder?: string
//   className?: string
// }) => (
//   <textarea
//     id={id}
//     value={value}
//     onChange={onChange}
//     readOnly={readOnly}
//     placeholder={placeholder}
//     rows={3}
//     className={`w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none ${
//       readOnly ? "bg-gray-50" : ""
//     } ${className}`}
//   />
// )

// const Select = ({ 
//   children, 
//   value, 
//   onValueChange 
// }: { 
//   children: React.ReactNode
//   value: string
//   onValueChange: (value: any) => void
// }) => {
//   const [isOpen, setIsOpen] = useState(false)
  
//   return (
//     <div className="relative">
//       <button
//         onClick={() => setIsOpen(!isOpen)}
//         className="w-full px-3 py-2 text-left border border-gray-300 rounded-md bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent flex items-center justify-between"
//       >
//         <span>{value}</span>
//         <ChevronDown className="h-4 w-4 text-gray-400" />
//       </button>
//       {isOpen && (
//         <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-auto">
//           {React.Children.map(children, (child) => 
//             React.cloneElement(child as React.ReactElement, {
//               onClick: (childValue: string) => {
//                 onValueChange(childValue)
//                 setIsOpen(false)
//               }
//             })
//           )}
//         </div>
//       )}
//     </div>
//   )
// }

// const SelectItem = ({ 
//   children, 
//   value, 
//   onClick 
// }: { 
//   children: React.ReactNode
//   value: string
//   onClick?: (value: string) => void
// }) => (
//   <button
//     onClick={() => onClick?.(value)}
//     className="w-full px-3 py-2 text-left hover:bg-gray-100 focus:outline-none focus:bg-gray-100"
//   >
//     {children}
//   </button>
// )

// export function BadgeDialog({ badge, open, onClose, onSave, mode }: BadgeDialogProps) {
//   const [formData, setFormData] = useState<BadgeItem | null>(null)

//   useEffect(() => {
//     if (badge) {
//       setFormData({ ...badge })
//     } else if (mode === "create") {
//       setFormData({
//         id: "",
//         name: "",
//         description: "",
//         icon: "Award",
//         color: "#059669",
//         criteria: "",
//         creator: "Admin",
//         status: "Approved",
//         createdDate: new Date().toISOString().split("T")[0],
//         category: "Achievement",
//       })
//     }
//   }, [badge, mode])

//   const handleSave = () => {
//     if (formData && onSave) {
//       onSave(formData)
//       onClose()
//     }
//   }

//   if (!formData) return null

//   const isReadOnly = mode === "view"
//   const selectedIcon = iconOptions.find((icon) => icon.value === formData.icon)
//   const IconComponent = selectedIcon?.component || Award

//   return (
//     <Dialog open={open}>
//       <DialogContent>
//         <DialogHeader>
//           <div className="flex items-center justify-between">
//             <DialogTitle>
//               {mode === "view" ? "View Badge" : mode === "edit" ? "Edit Badge" : "Create Badge"}
//             </DialogTitle>
//             <button
//               onClick={onClose}
//               className="p-1 rounded-md hover:bg-gray-100 transition-colors"
//             >
//               <X className="h-4 w-4" />
//             </button>
//           </div>
//         </DialogHeader>
        
//         <div className="grid gap-4 py-4">
//           {/* Badge Preview */}
//           <div className="flex justify-center">
//             <div className="flex flex-col items-center gap-2 p-4 border border-gray-200 rounded-lg">
//               <div
//                 className="p-4 rounded-full flex items-center justify-center"
//                 style={{ backgroundColor: formData.color }}
//               >
//                 <IconComponent className="h-8 w-8 text-white" />
//               </div>
//               <div className="text-center">
//                 <div className="font-semibold">{formData.name || "Badge Name"}</div>
//                 <div className="text-sm text-gray-500">{formData.category}</div>
//               </div>
//             </div>
//           </div>

//           <div className="grid grid-cols-4 items-center gap-4">
//             <Label htmlFor="name" className="text-right">
//               Name
//             </Label>
//             <Input
//               id="name"
//               value={formData.name}
//               onChange={(e) => setFormData({ ...formData, name: e.target.value })}
//               className="col-span-3"
//               readOnly={isReadOnly}
//             />
//           </div>

//           <div className="grid grid-cols-4 items-start gap-4">
//             <Label htmlFor="description" className="text-right mt-2">
//               Description
//             </Label>
//             <Textarea
//               id="description"
//               value={formData.description}
//               onChange={(e) => setFormData({ ...formData, description: e.target.value })}
//               className="col-span-3"
//               readOnly={isReadOnly}
//             />
//           </div>

//           <div className="grid grid-cols-4 items-center gap-4">
//             <Label htmlFor="category" className="text-right">
//               Category
//             </Label>
//             {isReadOnly ? (
//               <div className="col-span-3 text-gray-900">{formData.category}</div>
//             ) : (
//               <div className="col-span-3">
//                 <Select
//                   value={formData.category}
//                   onValueChange={(value: "Achievement" | "Progress" | "Special" | "Milestone") =>
//                     setFormData({ ...formData, category: value })
//                   }
//                 >
//                   <SelectItem value="Achievement">Achievement</SelectItem>
//                   <SelectItem value="Progress">Progress</SelectItem>
//                   <SelectItem value="Special">Special</SelectItem>
//                   <SelectItem value="Milestone">Milestone</SelectItem>
//                 </Select>
//               </div>
//             )}
//           </div>

//           {!isReadOnly && (
//             <>
//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="icon" className="text-right">
//                   Icon
//                 </Label>
//                 <div className="col-span-3">
//                   <Select 
//                     value={formData.icon} 
//                     onValueChange={(value) => setFormData({ ...formData, icon: value })}
//                   >
//                     {iconOptions.map((icon) => {
//                       const IconComp = icon.component
//                       return (
//                         <SelectItem key={icon.value} value={icon.value}>
//                           <div className="flex items-center gap-2">
//                             <IconComp className="h-4 w-4" />
//                             {icon.label}
//                           </div>
//                         </SelectItem>
//                       )
//                     })}
//                   </Select>
//                 </div>
//               </div>

//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="color" className="text-right">
//                   Color
//                 </Label>
//                 <div className="col-span-3">
//                   <Select 
//                     value={formData.color} 
//                     onValueChange={(value) => setFormData({ ...formData, color: value })}
//                   >
//                     {colorOptions.map((color) => (
//                       <SelectItem key={color.value} value={color.value}>
//                         <div className="flex items-center gap-2">
//                           <div className="w-4 h-4 rounded-full border" style={{ backgroundColor: color.value }}></div>
//                           {color.label}
//                         </div>
//                       </SelectItem>
//                     ))}
//                   </Select>
//                 </div>
//               </div>
//             </>
//           )}

//           <div className="grid grid-cols-4 items-start gap-4">
//             <Label htmlFor="criteria" className="text-right mt-2">
//               Criteria
//             </Label>
//             <Textarea
//               id="criteria"
//               value={formData.criteria}
//               onChange={(e) => setFormData({ ...formData, criteria: e.target.value })}
//               className="col-span-3"
//               placeholder="What does a user need to do to earn this badge?"
//               readOnly={isReadOnly}
//             />
//           </div>

//           <div className="grid grid-cols-4 items-center gap-4">
//             <Label htmlFor="creator" className="text-right">
//               Creator
//             </Label>
//             <Input
//               id="creator"
//               value={formData.creator}
//               onChange={(e) => setFormData({ ...formData, creator: e.target.value })}
//               className="col-span-3"
//               readOnly={isReadOnly}
//             />
//           </div>

//           {!isReadOnly && (
//             <div className="grid grid-cols-4 items-center gap-4">
//               <Label htmlFor="status" className="text-right">
//                 Status
//               </Label>
//               <div className="col-span-3">
//                 <Select
//                   value={formData.status}
//                   onValueChange={(value: "Pending" | "Approved" | "Rejected") =>
//                     setFormData({ ...formData, status: value })
//                   }
//                 >
//                   <SelectItem value="Pending">Pending</SelectItem>
//                   <SelectItem value="Approved">Approved</SelectItem>
//                   <SelectItem value="Rejected">Rejected</SelectItem>
//                 </Select>
//               </div>
//             </div>
//           )}
//         </div>
        
//         <DialogFooter>
//           <Button variant="outline" onClick={onClose}>
//             {isReadOnly ? "Close" : "Cancel"}
//           </Button>
//           {!isReadOnly && onSave && (
//             <Button onClick={handleSave}>
//               {mode === "create" ? "Create Badge" : "Save Changes"}
//             </Button>
//           )}
//         </DialogFooter>
//       </DialogContent>
//     </Dialog>
//   )
// }
