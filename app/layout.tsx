import "./globals.css";
import type { ReactNode } from "react";
import Nav from "@/components/nav";
import A11YToggle from "@/components/a11y-toggle";

export const metadata = {
  title: "Arnham Markac Designs",
  description:
    "Principal Product Designer based in Melbourne, creating accessible, human-centred digital experiences."
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-white text-gray-900 antialiased">
        <Nav />
        {children}
        <A11YToggle />
      </body>
    </html>
  );
}

