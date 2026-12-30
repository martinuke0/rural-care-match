import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rural Care Match | Home Health Aides for Rural America",
  description: "Find trusted caregivers for seniors in rural communities where options are scarce.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-emerald-50 text-gray-900">{children}</body>
    </html>
  );
}