import type { Metadata } from "next";
import { Hanken_Grotesk, Manrope } from "next/font/google";
import { AuthProvider } from "@/context/AuthContext";
import "./globals.css";

const hankenGrotesk = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-hanken-grotesk" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope" });

export const metadata: Metadata = {
  title: "Novamart - The Future of Shopping",
  description: "AI-powered multi-mall ecommerce ecosystem. The Future of Shopping is Here.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={`${hankenGrotesk.variable} ${manrope.variable} font-body bg-beige`}>
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
