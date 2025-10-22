// 'use client';

// import { useSession, signIn } from "next-auth/react";
// import { useEffect, useRef } from "react";

// export default function DashboardPage() {
//   const { data: session, status } = useSession();
//   const hasRedirected = useRef(false);

//   useEffect(() => {
//     if (status === "unauthenticated" && !hasRedirected.current) {
//       hasRedirected.current = true;
//       signIn("keycloak", { callbackUrl: "/" });
//     }
//   }, [status]);

//   if (status === "loading") {
//     return (
//       <div className="flex items-center justify-center min-h-screen">
//         Loading session...
//       </div>
//     );
//   }

//   if (!session) {
//     return (
//       <div className="flex items-center justify-center min-h-screen">
//         Redirecting to login...
//       </div>
//     );
//   }

//   return (
//     <div className="flex flex-col items-center justify-center min-h-screen">
//       <h1 className="text-4xl font-bold mb-4">Welcome to Admin Dashboard 🎉</h1>
//       {/* <p>Signed in as {session.user.email}</p> */}
//     </div>
//   );
// }


// 'use client';

// import { useSession, signIn } from "next-auth/react";
// import { useEffect, useRef, useState } from "react";

// import { AdminSidebar } from "@/components/sidebar/admin-sidebar";
// import { DashboardHeader } from "@/components/dashboard-header";
// import DashboardOverview from "@/components/page/dashboard-overview";
// import UserManagementPage from "@/components/page/user-management-page";
// import ProblemManagementPage from "@/components/page/problem-management-page";
// import BadgeManagementPage from "@/components/page/badge-management-page";
// import PackageManagementPage from "@/components/page/package-management-page";
// import NotificationsPage from "@/components/page/notifications-page";
// import ReportsAndModeration from "@/components/page/reports/reports-and-moderation";

// const pageConfig = {
//   overview: {
//     title: "Admin Dashboard",
//     description: "Monitor and manage your platform's key metrics and activities",
//     component: DashboardOverview,
//   },
//   users: {
//     title: "User Management",
//     description: "Manage user accounts, roles, and permissions",
//     component: UserManagementPage,
//   },
//   problems: {
//     title: "Problem Management",
//     description: "Review and manage problem submissions from creators",
//     component: ProblemManagementPage,
//   },
//   badges: {
//     title: "Badge Management",
//     description: "Create and manage achievement badges",
//     component: BadgeManagementPage,
//   },
//   packages: {
//     title: "Package Management",
//     description: "Organize problems into learning packages",
//     component: PackageManagementPage,
//   },
//   notifications: {
//     title: "Notifications",
//     description: "Handle creator requests and system notifications",
//     component: NotificationsPage,
//   },
//   reports: {
//     title: "Reports & Moderation",
//     description: "Handle user reports and creator requests",
//     component: ReportsAndModeration,
//   },
// };

// export default function AdminDashboardPage() {
//   const { data: session, status } = useSession();
//   const hasRedirected = useRef(false);
//   const [activeSection, setActiveSection] = useState("overview");

//   // Redirect unauthenticated users to Keycloak
//   useEffect(() => {
//     if (status === "unauthenticated" && !hasRedirected.current) {
//       hasRedirected.current = true;
//       signIn("keycloak", { callbackUrl: "/" });
//     }
//   }, [status]);

//   if (status === "loading") {
//     return (
//       <div className="flex items-center justify-center min-h-screen">
//         Loading session...
//       </div>
//     );
//   }

//   if (!session) {
//     return (
//       <div className="flex items-center justify-center min-h-screen">
//         Redirecting to login...
//       </div>
//     );
//   }

//   const currentPage = pageConfig[activeSection as keyof typeof pageConfig];
//   const PageComponent = currentPage.component;

//   return (
//     <div className="flex h-screen bg-background">
//       <AdminSidebar
//         activeSection={activeSection}
//         onSectionChange={setActiveSection}
//       />

//       <div className="flex-1 flex flex-col overflow-hidden">
//         <DashboardHeader
//           title={currentPage.title}
//           description={currentPage.description}
//         />

//         <main className="flex-1 overflow-y-auto p-6">
//           <PageComponent />
//         </main>
//       </div>
//     </div>
//   );
// }



// app/page.tsx
'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';

export default function Home() {
  const router = useRouter();
  const { status } = useSession();

  useEffect(() => {
    if (status === 'authenticated') {
      // User is logged in → go to overview
      router.push('/overview');
    } else if (status === 'unauthenticated') {
      // User not logged in → go to signin
      router.push('/signin');
    }
    // If status === 'loading', wait for it to resolve
  }, [status, router]);

  return (
    <div className="flex items-center justify-center min-h-screen">
      <p>Loading...</p>
    </div>
  );
}