import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import AuthProvider from "@/components/AuthProvider"; // The wrapper from Step 1
import Layout from "@/components/Layout";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Fleet Management System",
  description: "User Application",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {/* Wrap everything in AuthProvider for session access */}
        <AuthProvider>
          {/* Layout wraps the page content */}
          <Layout>
            {/* In App Router, 'children' IS the active page */}
            {children}
          </Layout>
        </AuthProvider>
      </body>
    </html>
  );
}
