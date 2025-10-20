'use client';

import { useSession, signIn } from "next-auth/react";
import { useEffect, useRef } from "react";

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const hasRedirected = useRef(false);

  useEffect(() => {
    if (status === "unauthenticated" && !hasRedirected.current) {
      hasRedirected.current = true;
      signIn("keycloak", { callbackUrl: "/" });
    }
  }, [status]);

  if (status === "loading") {
    return (
      <div className="flex items-center justify-center min-h-screen">
        Loading session...
      </div>
    );
  }

  if (!session) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        Redirecting to login...
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-4xl font-bold mb-4">Welcome to Admin Dashboard 🎉</h1>
      {/* <p>Signed in as {session.user.email}</p> */}
    </div>
  );
}
