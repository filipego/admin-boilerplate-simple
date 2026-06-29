import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Admin Boilerplate",
  description: "Starter kit for building admin apps",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider>
          {/* Fetch user in a Server Component boundary */}
          <AuthShell>{children}</AuthShell>
        </ThemeProvider>
      </body>
    </html>
  );
}

// Server Component: wraps children in app shell if authenticated
async function AuthShell({ children }: { children: React.ReactNode }) {
  const supabase = getSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return <>{children}</>;
  }
  return (
    <div className="min-h-dvh grid grid-cols-1 md:grid-cols-[auto_1fr]">
      <div className="hidden md:block">
        <Sidebar />
      </div>
      <div className="min-w-0">
        <Header />
        {children}
      </div>
    </div>
  );
}
