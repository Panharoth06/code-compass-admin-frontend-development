// components/DropdownMenu.tsx
import { useState, useEffect, ReactNode, MouseEvent } from "react"

interface DropdownMenuProps {
  children: ReactNode
  trigger: ReactNode
}

interface DropdownItemProps {
  children: ReactNode
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void
  className?: string
}

export function DropdownMenu({ children, trigger }: DropdownMenuProps) {
  const [isOpen, setIsOpen] = useState(false)

  const handleClose = () => setIsOpen(false)

  useEffect(() => {
    if (isOpen) {
      const handleEscape = (e: KeyboardEvent) => {
        if (e.key === "Escape") handleClose()
      }
      const handleClickOutside = (e: Event) => {
        const target = e.target as HTMLElement
        if (!target.closest('[data-dropdown]')) {
          handleClose()
        }
      }
      document.addEventListener("keydown", handleEscape)
      document.addEventListener("click", handleClickOutside)
      return () => {
        document.removeEventListener("keydown", handleEscape)
        document.removeEventListener("click", handleClickOutside)
      }
    }
  }, [isOpen])

  return (
    <div className="relative z-40" data-dropdown>
      <div onClick={() => setIsOpen(!isOpen)} className="cursor-pointer">
        {trigger}
      </div>
      {isOpen && (
        <div
          className="absolute right-0 top-full mt-1 bg-white border border-gray-200 rounded-lg shadow-xl py-1 z-50 min-w-48"
          style={{
            transformOrigin: "top right",
          }}
          onClick={(e) => {
            e.stopPropagation()
            handleClose()
          }}
        >
          {children}
        </div>
      )}
    </div>
  )
}

export function DropdownItem({ children, onClick, className = "" }: DropdownItemProps) {
  const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation()
    onClick?.(e)
  }

  return (
    <button
      onClick={handleClick}
      className={`w-full px-4 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2 transition-colors duration-150 ${className}`}
    >
      {children}
    </button>
  )
}