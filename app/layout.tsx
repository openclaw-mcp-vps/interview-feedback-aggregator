import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Interview Feedback Aggregator – Collect Structured Interviewer Feedback",
  description: "Ensure all interviewers provide consistent, structured feedback before hiring decisions. Simple form system for HR teams and small to medium companies."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="d5a10cdd-1030-47fa-b937-de2a3384a07f"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  );
}
