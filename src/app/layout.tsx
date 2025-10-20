import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import SessionProviderWrapper from "./sessionWrapper";
import StoreProvider from "./storeProvider";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CodeCompass | ADMIN",
  description: "Admin dashboard for CodeCompass application to manage users, problems, badges, packages, and more.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={geistSans.className}>
      <body className={`${geistSans.variable} antialiased`}>
        <SessionProviderWrapper>
          <StoreProvider>
            {children}
          </StoreProvider>
        </SessionProviderWrapper>
      </body>
    </html>
  );
}
