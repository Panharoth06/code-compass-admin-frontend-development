// components/Table.tsx
import { ReactNode } from "react"

interface TableProps {
  children: ReactNode
}

interface TableHeadProps {
  children: ReactNode
}

interface TableRowProps {
  children: ReactNode
}

interface TableCellProps {
  children: ReactNode
  className?: string
}

export function Table({ children }: TableProps) {
  return (
    <div className="relative overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">{children}</table>
      </div>
    </div>
  )
}

export function TableHead({ children }: TableHeadProps) {
  return (
    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider bg-gray-50 sticky top-0 z-20">
      {children}
    </th>
  )
}

export function TableRow({ children }: TableRowProps) {
  return <tr className="hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-b-0">{children}</tr>
}

export function TableCell({ children, className = "" }: TableCellProps) {
  return <td className={`px-6 py-4 text-sm ${className}`}>{children}</td>
}