import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/ui/header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Kevin Fuschetto | Software Developer & IT Professional",
  description: "Kevin Fuschetto is a software developer and IT professional with over three years of experience in .NET development and IT infrastructure management.",
  authors: [{ name: "Kevin Fuschetto" }],
  keywords: ["Software Developer", ".NET", "IT Professional", "Full Stack Developer", "Brisbane", "Queensland", "Australia"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen bg-background`}
      >
        <Header />
        <main className="pt-16">
          {children}
        </main>
      </body>
    </html>
  );
}
