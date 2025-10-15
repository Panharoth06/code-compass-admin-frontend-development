'use client';

export default function ForbiddenPage() {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <h1 className="text-4xl font-bold text-red-600">Access Denied</h1>
      <p>You do not have permission to access this page.</p>
    </div>
  );
}
