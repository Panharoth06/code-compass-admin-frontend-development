// "use client"

// import { useState, useEffect } from "react"

// interface Problem {
//   id: string
//   title: string
//   description: string
//   difficulty: "Easy" | "Medium" | "Hard"
//   category: string
//   creator: string
//   status: "Pending" | "Approved" | "Rejected"
//   createdDate: string
//   tags: string[]
// }

// interface ProblemDialogProps {
//   problem: Problem | null
//   open: boolean
//   onClose: () => void
//   onSave?: (problem: Problem) => void
//   mode: "view" | "edit" | "create"
// }

// export function ProblemDialog({ problem, open, onClose, onSave, mode }: ProblemDialogProps) {
//   const [formData, setFormData] = useState<Problem | null>(null)
//   const [newTag, setNewTag] = useState("")

//   useEffect(() => {
//     if (problem) setFormData({ ...problem })
//     else if (mode === "create")
//       setFormData({
//         id: "",
//         title: "",
//         description: "",
//         difficulty: "Easy",
//         category: "",
//         creator: "Admin",
//         status: "Approved",
//         createdDate: new Date().toISOString().split("T")[0],
//         tags: [],
//       })
//   }, [problem, mode])

//   if (!formData || !open) return null

//   const isReadOnly = mode === "view"

//   const handleSave = () => {
//     if (formData && onSave) {
//       onSave(formData)
//       onClose()
//     }
//   }

//   const addTag = () => {
//     const tag = newTag.trim()
//     if (tag && !formData.tags.includes(tag)) {
//       setFormData({ ...formData, tags: [...formData.tags, tag] })
//       setNewTag("")
//     }
//   }

//   const removeTag = (tagToRemove: string) => {
//     setFormData({ ...formData, tags: formData.tags.filter((t) => t !== tagToRemove) })
//   }

//   return (
//     <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
//       <div className="bg-white w-full max-w-lg max-h-[80vh] overflow-y-auto rounded shadow-lg p-6 relative">
//         <h2 className="text-xl font-semibold mb-4">
//           {mode === "view" ? "View Problem" : mode === "edit" ? "Edit Problem" : "Create Problem"}
//         </h2>

//         {/* Form */}
//         <div className="grid gap-4">
//           <div className="grid grid-cols-4 items-center gap-4">
//             <label className="text-right">Title</label>
//             <input
//               type="text"
//               value={formData.title}
//               readOnly={isReadOnly}
//               onChange={(e) => setFormData({ ...formData, title: e.target.value })}
//               className="col-span-3 border px-2 py-1 rounded"
//             />
//           </div>

//           <div className="grid grid-cols-4 items-start gap-4">
//             <label className="text-right mt-2">Description</label>
//             <textarea
//               value={formData.description}
//               readOnly={isReadOnly}
//               onChange={(e) => setFormData({ ...formData, description: e.target.value })}
//               className="col-span-3 border rounded p-2 min-h-[100px]"
//             />
//           </div>

//           <div className="grid grid-cols-4 items-center gap-4">
//             <label className="text-right">Category</label>
//             <input
//               type="text"
//               value={formData.category}
//               readOnly={isReadOnly}
//               onChange={(e) => setFormData({ ...formData, category: e.target.value })}
//               className="col-span-3 border px-2 py-1 rounded"
//             />
//           </div>

//           <div className="grid grid-cols-4 items-center gap-4">
//             <label className="text-right">Difficulty</label>
//             {isReadOnly ? (
//               <span
//                 className={`col-span-3 px-2 py-1 rounded text-white ${
//                   formData.difficulty === "Easy"
//                     ? "bg-green-500"
//                     : formData.difficulty === "Medium"
//                     ? "bg-yellow-500"
//                     : "bg-red-500"
//                 }`}
//               >
//                 {formData.difficulty}
//               </span>
//             ) : (
//               <select
//                 value={formData.difficulty}
//                 onChange={(e) => setFormData({ ...formData, difficulty: e.target.value as any })}
//                 className="col-span-3 border px-2 py-1 rounded"
//               >
//                 <option value="Easy">Easy</option>
//                 <option value="Medium">Medium</option>
//                 <option value="Hard">Hard</option>
//               </select>
//             )}
//           </div>

//           <div className="grid grid-cols-4 items-center gap-4">
//             <label className="text-right">Creator</label>
//             <input
//               type="text"
//               value={formData.creator}
//               readOnly={isReadOnly}
//               onChange={(e) => setFormData({ ...formData, creator: e.target.value })}
//               className="col-span-3 border px-2 py-1 rounded"
//             />
//           </div>

//           {!isReadOnly && (
//             <div className="grid grid-cols-4 items-center gap-4">
//               <label className="text-right">Status</label>
//               <select
//                 value={formData.status}
//                 onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
//                 className="col-span-3 border px-2 py-1 rounded"
//               >
//                 <option value="Pending">Pending</option>
//                 <option value="Approved">Approved</option>
//                 <option value="Rejected">Rejected</option>
//               </select>
//             </div>
//           )}

//           {/* Tags */}
//           <div className="grid grid-cols-4 items-start gap-4">
//             <label className="text-right mt-2">Tags</label>
//             <div className="col-span-3 space-y-2">
//               <div className="flex flex-wrap gap-2">
//                 {formData.tags.map((tag) => (
//                   <span
//                     key={tag}
//                     className="bg-gray-200 text-gray-800 px-2 py-1 rounded flex items-center gap-1"
//                   >
//                     {tag}
//                     {!isReadOnly && (
//                       <button onClick={() => removeTag(tag)} className="text-xs font-bold">
//                         ×
//                       </button>
//                     )}
//                   </span>
//                 ))}
//               </div>
//               {!isReadOnly && (
//                 <div className="flex gap-2">
//                   <input
//                     type="text"
//                     placeholder="Add tag..."
//                     value={newTag}
//                     onChange={(e) => setNewTag(e.target.value)}
//                     onKeyDown={(e) => e.key === "Enter" && addTag()}
//                     className="flex-1 border px-2 py-1 rounded"
//                   />
//                   <button
//                     type="button"
//                     onClick={addTag}
//                     className="px-3 py-1 bg-blue-500 text-white rounded"
//                   >
//                     Add
//                   </button>
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>

//         {/* Footer */}
//         <div className="mt-6 flex justify-end gap-2">
//           <button
//             onClick={onClose}
//             className="px-4 py-2 border rounded bg-gray-100 hover:bg-gray-200"
//           >
//             {isReadOnly ? "Close" : "Cancel"}
//           </button>
//           {!isReadOnly && (
//             <button
//               onClick={handleSave}
//               className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
//             >
//               {mode === "create" ? "Create Problem" : "Save Changes"}
//             </button>
//           )}
//         </div>
//       </div>
//     </div>
//   )
// }
