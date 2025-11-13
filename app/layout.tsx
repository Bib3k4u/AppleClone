import type { Metadata } from "next";
import "./globals.css";
import AppleCloneNavbar from "./components/AppleCloneNavbar";

export const metadata: Metadata = {
  title: "Apple Products - AirPods Pro & Apple Watch",
  description: "Experience the next generation of Apple products",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <AppleCloneNavbar />
        {children}
      </body>
    </html>
  );
}
