// components/EmptyState.tsx
export function EmptyState() {
  return (
    <div className="text-center py-16">
      <p className="text-gray-500 text-lg font-medium">No users found matching your criteria</p>
      <p className="text-gray-400 text-sm mt-2">Try adjusting your search or filter settings</p>
    </div>
  )
}