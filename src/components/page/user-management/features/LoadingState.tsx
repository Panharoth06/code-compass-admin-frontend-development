// components/LoadingState.tsx
export function LoadingState() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
        <p className="mt-4 text-gray-600">Loading users...</p>
      </div>
    </div>
  )
}

// components/ErrorState.tsx
export function ErrorState() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <div className="text-red-600 text-xl font-semibold">Error loading users</div>
        <p className="mt-2 text-gray-600">Please try again later</p>
      </div>
    </div>
  )
}

// components/EmptyState.tsx
export function EmptyState() {
  return (
    <div className="text-center py-16">
      <p className="text-gray-500 text-lg font-medium">No users found matching your criteria</p>
      <p className="text-gray-400 text-sm mt-2">Try adjusting your search or filter settings</p>
    </div>
  )
}