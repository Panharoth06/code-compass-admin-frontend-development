// 'use client';

// import { signIn, signOut } from "next-auth/react";

// export default function SignInPage() {
//   return (
//     <div className="flex flex-col gap-2 items-center justify-center min-h-screen">
//       <h1 className="text-2xl font-bold mb-4">Admin Login</h1>
//       <button
//         onClick={() => signIn("keycloak", { callbackUrl: "/" })}
//         className="px-4 py-2 bg-blue-600 text-white rounded"
//       >
//         Sign in with Keycloak
//       </button>
//       <button
//         onClick={() => signOut({ callbackUrl: "/signin" })}
//         className="px-4 py-2 bg-blue-600 text-white rounded"
//       >
//         Sign out
//       </button>
//     </div>
//   );
// }


'use client';

import { signIn, signOut } from "next-auth/react";

export default function SignInPage() {
  return (
    <div className="flex flex-col gap-2 items-center justify-center min-h-screen">
      <h1 className="text-2xl font-bold mb-4">Admin Login</h1>
      <button
        onClick={() => signIn("keycloak", { callbackUrl: "/overview" })}
        className="px-4 py-2 bg-blue-600 text-white rounded"
      >
        Sign in with Keycloak
      </button>
      <button
        onClick={() => signOut({ callbackUrl: "/signin" })}
        className="px-4 py-2 bg-blue-600 text-white rounded"
      >
        Sign out
      </button>
    </div>
  );
}