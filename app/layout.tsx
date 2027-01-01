import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { publicPath } from "@/lib/public-path";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "PlaystackInteractive",
    template: "%s · PlaystackInteractive",
  },
  description: "Apps published by PlaystackInteractive.",
  icons: {
    icon: publicPath("/icons/app-privacy.png"),
    apple: publicPath("/icons/app-privacy.png"),
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
