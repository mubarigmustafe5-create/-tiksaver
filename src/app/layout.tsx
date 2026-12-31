import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TikSaver - TikTok Video Downloader",
  description:
    "Download TikTok videos easily with TikSaver.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}