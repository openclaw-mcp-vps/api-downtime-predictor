import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "API Downtime Predictor — Predict API Failures Before They Happen",
  description: "Monitor API endpoints and predict failures 15-30 minutes before they occur using ML. Built for DevOps teams and SaaS companies."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="6cb4b842-bf12-4f46-89bc-03bb15f84530"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  );
}
