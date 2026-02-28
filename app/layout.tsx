import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "AI + Systems Workshop — March 21, 2026",
  description:
    "Stop doing it manually. Learn how to set up your own AI agent and automate the workflows you do every day. A two-part workshop for online creators and VAs.",
  openGraph: {
    title: "AI + Systems Workshop — March 21, 2026",
    description:
      "Stop doing it manually. Let your AI do it for you. A hands-on workshop for online creators and virtual assistants.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
