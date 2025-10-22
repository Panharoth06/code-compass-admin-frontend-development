// /* eslint-disable */ 
// // lib/auth/next-auth-options.ts
// import type { JWT } from "next-auth/jwt";
// import type { User } from "next-auth";
// import type { AuthOptions } from "next-auth";
// import KeycloakProvider from "next-auth/providers/keycloak";
// import { refreshKeycloakToken, logoutRequest } from "./oidc";

// const validateAuthConfig = () => {
//   const required = [
//     "OIDC_CLIENT_ID",
//     "OIDC_CLIENT_SECRET",
//     "OIDC_ISSUER",
//     "NEXTAUTH_SECRET",
//   ];
//   const missing = required.filter((key) => !process.env[key]);
//   if (missing.length > 0) {
//     throw new Error(
//       `Missing required authentication environment variables: ${missing.join(", ")}`
//     );
//   }
// };

// validateAuthConfig();

// declare global {
//   var __NEXTAUTH_REFRESH_TOKEN__: string | undefined;
// }

// export const authOptions: AuthOptions = {
//   providers: [
//     KeycloakProvider({
//       clientId: process.env.OIDC_CLIENT_ID!,
//       clientSecret: process.env.OIDC_CLIENT_SECRET!,
//       issuer: process.env.OIDC_ISSUER,
//       authorization: { params: { scope: "openid email profile" } },
//     }),
//   ],

//   callbacks: {
//   async jwt({ token, account, user }) {
//     const currentTime = Math.floor(Date.now() / 1000);
//     const buffer = 300;

//     // === Initial login ===
//     if (account && user) {
//       globalThis.__NEXTAUTH_REFRESH_TOKEN__ = account.refresh_token;

//       return {
//         ...token,
//         accessToken: account.access_token,
//         expiresAt: currentTime + Number(account.expires_in || 300),
//         user: {
//           id: user.id,
//           name: user.name,
//           email: user.email,
//           role: (user as any).role || "user", // add role here
//         },
//         error: undefined,
//       };
//     }

//     // === Token refresh ===
//     if (token.expiresAt && currentTime >= token.expiresAt - buffer) {
//       const refreshToken = globalThis.__NEXTAUTH_REFRESH_TOKEN__;
//       if (!refreshToken) {
//         return {
//           ...token,
//           error: "RefreshError",
//           accessToken: undefined,
//           expiresAt: undefined,
//         };
//       }

//       try {
//         const refreshed = await refreshKeycloakToken(refreshToken);
//         globalThis.__NEXTAUTH_REFRESH_TOKEN__ = refreshed.refreshToken ?? refreshToken;

//         return {
//           ...token,
//           accessToken: refreshed.accessToken,
//           expiresAt: currentTime + refreshed.expiresIn,
//           error: undefined,
//         };
//       } catch (err: any) {
//         return {
//           ...token,
//           error: "RefreshError",
//           accessToken: undefined,
//           expiresAt: undefined,
//         };
//       }
//     }

//     return token;
//   },

//   async session({ session, token }) {
//     session.user = {
//       id: token.user?.id ?? "",
//       name: token.user?.name ?? "",
//       email: token.user?.email,
//       role: token.user?.role ?? "user", // include role in session
//     };
//     session.accessToken = token.accessToken;
//     session.error = token.error;

//     return session;
//   },
// },



//   events: {
//     async signOut({ token }) {
//       const refreshToken = globalThis.__NEXTAUTH_REFRESH_TOKEN__;
//       if (refreshToken) {
//         try {
//           await logoutRequest(refreshToken);
//           console.log("✅ Keycloak logout successful");
//         } catch (error) {
//           console.error("❌ Keycloak logout failed:", error);
//         }
//       }
//     },
//   },

//   session: {
//     strategy: "jwt", // keep JWT strategy, but minimal payload
//     maxAge: 30 * 24 * 60 * 60,
//   },

//   debug: process.env.NODE_ENV === "development",
// };


// declare module "next-auth" {
//   interface Session {
//     user: {
//       id: string;
//       name: string;
//       email?: string;
//       role: string; // <-- add role here
//     };
//     accessToken?: string;
//     error?: string;
//     requireRegistration?: boolean;
//     isRegistered?: boolean;
//     provider?: "google" | "github";
//     oauthData?: {
//       email: string;
//       name?: string;
//       given_name?: string;
//       family_name?: string;
//       login?: string;
//     };
//   }

//   interface User {
//     id: string;
//     email: string;
//     name: string;
//     image?: string;
//     role?: string; // <-- add role here too
//   }
// }

// declare module "next-auth/jwt" {
//   interface JWT {
//     accessToken?: string;
//     refreshToken?: string;
//     expiresAt?: number;
//     user?: {
//       id: string;
//       name: string;
//       email?: string;
//       role?: string; // <-- add role here
//     };
//     error?: string;
//     requireRegistration?: boolean;
//     isRegistered?: boolean;
//     provider?: "google" | "github";
//     oauthData?: {
//       email: string;
//       name?: string;
//       given_name?: string;
//       family_name?: string;
//       login?: string;
//     };
//   }
// }


/* eslint-disable */ 
// lib/auth/next-auth-options.ts
import type { JWT } from "next-auth/jwt";
import type { User } from "next-auth";
import type { AuthOptions } from "next-auth";
import KeycloakProvider from "next-auth/providers/keycloak";
import { refreshKeycloakToken, logoutRequest } from "./oidc";

const validateAuthConfig = () => {
  const required = [
    "OIDC_CLIENT_ID",
    "OIDC_CLIENT_SECRET",
    "OIDC_ISSUER",
    "NEXTAUTH_SECRET",
  ];
  const missing = required.filter((key) => !process.env[key]);
  if (missing.length > 0) {
    throw new Error(
      `Missing required authentication environment variables: ${missing.join(", ")}`
    );
  }
};

validateAuthConfig();

declare global {
  var __NEXTAUTH_REFRESH_TOKEN__: string | undefined;
}

export const authOptions: AuthOptions = {
  providers: [
    KeycloakProvider({
      clientId: process.env.OIDC_CLIENT_ID!,
      clientSecret: process.env.OIDC_CLIENT_SECRET!,
      issuer: process.env.OIDC_ISSUER,
      authorization: { 
        params: { 
          scope: "openid email profile roles" // Add roles to scope
        } 
      },
      allowDangerousEmailAccountLinking: true,
    }),
  ],

  callbacks: {
    async jwt({ token, account, user, profile }) {
      const currentTime = Math.floor(Date.now() / 1000);
      const buffer = 300;

      // === Initial login ===
      if (account && user) {
        globalThis.__NEXTAUTH_REFRESH_TOKEN__ = account.refresh_token;

        // Extract role from profile or default to user
        let userRole = "user";
        
        // Try to get role from profile.realm_access (Keycloak roles)
        if ((profile as any)?.realm_access?.roles) {
          const roles = (profile as any).realm_access.roles;
          if (roles.includes("admin")) {
            userRole = "admin";
          } else if (roles.length > 0) {
            userRole = roles[0];
          }
        }
        // Fallback to user.role if profile doesn't have it
        else if ((user as any).role) {
          userRole = (user as any).role;
        }

        console.log("✅ User logged in with role:", userRole);

        return {
          ...token,
          accessToken: account.access_token,
          refreshToken: account.refresh_token,
          expiresAt: currentTime + Number(account.expires_in || 300),
          user: {
            id: user.id,
            name: user.name,
            email: user.email,
            role: userRole,
          },
          error: undefined,
        };
      }

      // === Token refresh ===
      if (token.expiresAt && currentTime >= token.expiresAt - buffer) {
        const refreshToken = globalThis.__NEXTAUTH_REFRESH_TOKEN__;
        if (!refreshToken) {
          return {
            ...token,
            error: "RefreshError",
            accessToken: undefined,
            expiresAt: undefined,
          };
        }

        try {
          const refreshed = await refreshKeycloakToken(refreshToken);
          globalThis.__NEXTAUTH_REFRESH_TOKEN__ = refreshed.refreshToken ?? refreshToken;

          return {
            ...token,
            accessToken: refreshed.accessToken,
            refreshToken: refreshed.refreshToken ?? refreshToken,
            expiresAt: currentTime + refreshed.expiresIn,
            error: undefined,
          };
        } catch (err: any) {
          console.error("❌ Token refresh failed:", err);
          return {
            ...token,
            error: "RefreshError",
            accessToken: undefined,
            expiresAt: undefined,
          };
        }
      }

      return token;
    },

    async session({ session, token }) {
      session.user = {
        id: token.user?.id ?? "",
        name: token.user?.name ?? "",
        email: token.user?.email,
        role: token.user?.role ?? "user",
      };
      session.accessToken = token.accessToken;
      session.error = token.error;

      return session;
    },
  },

  events: {
    async signOut({ token }) {
      const refreshToken = globalThis.__NEXTAUTH_REFRESH_TOKEN__;
      if (refreshToken) {
        try {
          await logoutRequest(refreshToken);
          console.log("✅ Keycloak logout successful");
        } catch (error) {
          console.error("❌ Keycloak logout failed:", error);
        }
      }
    },
  },

  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60,
  },

  debug: process.env.NODE_ENV === "development",
};

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      name: string;
      email?: string;
      role: string;
    };
    accessToken?: string;
    error?: string;
    requireRegistration?: boolean;
    isRegistered?: boolean;
    provider?: "google" | "github";
    oauthData?: {
      email: string;
      name?: string;
      given_name?: string;
      family_name?: string;
      login?: string;
    };
  }

  interface User {
    id: string;
    email: string;
    name: string;
    image?: string;
    role?: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    accessToken?: string;
    refreshToken?: string;
    expiresAt?: number;
    user?: {
      id: string;
      name: string;
      email?: string;
      role?: string;
    };
    error?: string;
    requireRegistration?: boolean;
    isRegistered?: boolean;
    provider?: "google" | "github";
    oauthData?: {
      email: string;
      name?: string;
      given_name?: string;
      family_name?: string;
      login?: string;
    };
  }
}