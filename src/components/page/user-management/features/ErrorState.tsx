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