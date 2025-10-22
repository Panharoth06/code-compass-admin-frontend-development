// import { Bell, Search, User } from "lucide-react"

// interface DashboardHeaderProps {
//   title: string
//   description?: string
// }

// export function DashboardHeader({ title, description }: DashboardHeaderProps) {
//   return (
//     <header className="bg-white border-b border-gray-200 px-6 py-4">
//       <div className="flex items-center justify-between">
//         <div>
//           <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
//           {description && (
//             <p className="text-sm text-gray-500 mt-1">{description}</p>
//           )}
//         </div>

//         <div className="flex items-center gap-4">
//           {/* Search Input */}
//           <div className="relative">
//             <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
//             <input
//               type="text"
//               placeholder="Search..."
//               className="pl-10 w-64 rounded-md border border-gray-300 bg-white py-2 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//             />
//           </div>

//           {/* Notification Button */}
//           <button
//             className="relative flex items-center justify-center rounded-full p-2 hover:bg-gray-100 transition"
//           >
//             <Bell className="h-5 w-5 text-gray-700" />
//             <span className="absolute -top-1 -right-1 h-3 w-3 bg-red-500 rounded-full"></span>
//           </button>

//           {/* User Button */}
//           <button
//             className="flex items-center justify-center rounded-full p-2 hover:bg-gray-100 transition"
//           >
//             <User className="h-5 w-5 text-gray-700" />
//           </button>
//         </div>
//       </div>
//     </header>
//   )
// }


'use client';

import { Bell, User, LogOut, LogIn } from "lucide-react";
import { useSession, signIn, signOut } from "next-auth/react";
import { useState } from "react";

interface DashboardHeaderProps {
  title: string;
  description?: string;
}

export function DashboardHeader({ title, description }: DashboardHeaderProps) {
  const { data: session } = useSession();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleSignOut = async () => {
    await signOut({ callbackUrl: "/signin" });
  };

  const handleSignIn = async () => {
    await signIn("keycloak", { callbackUrl: "/overview" });
  };

  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
          {description && (
            <p className="text-sm text-gray-500 mt-1">{description}</p>
          )}
        </div>

        <div className="flex items-center gap-4">
          {/* Search Input */}
          

          {/* Notification Button */}
          <button className="relative flex items-center justify-center rounded-full p-2 hover:bg-gray-100 transition">
            <Bell className="h-5 w-5 text-gray-700" />
            <span className="absolute -top-1 -right-1 h-3 w-3 bg-red-500 rounded-full"></span>
          </button>

          {/* User Menu Button */}
          <div className="relative">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="flex items-center justify-center rounded-full p-2 hover:bg-gray-100 transition"
            >
              <User className="h-5 w-5 text-gray-700" />
            </button>

            {/* Dropdown Menu */}
            {isMenuOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg border border-gray-200 py-2 z-50">
                {session ? (
                  <>
                    {/* User Info */}
                    <div className="px-4 py-2 border-b border-gray-200">
                      <p className="text-sm font-semibold text-gray-900">
                        {session.user?.name || "User"}
                      </p>
                      <p className="text-xs text-gray-500">
                        {session.user?.email}
                      </p>
                      <p className="text-xs text-red-600 mt-1">
                        Role: Admin
                      </p>
                    </div>

                    {/* Sign Out Button */}
                    <button
                      onClick={() => {
                        setIsMenuOpen(false);
                        handleSignOut();
                      }}
                      className="w-full flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition"
                    >
                      <LogOut className="h-4 w-4" />
                      Sign Out
                    </button>
                  </>
                ) : (
                  <>
                    {/* Sign In Button */}
                    <button
                      onClick={() => {
                        setIsMenuOpen(false);
                        handleSignIn();
                      }}
                      className="w-full flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition"
                    >
                      <LogIn className="h-4 w-4" />
                      Sign In
                    </button>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}