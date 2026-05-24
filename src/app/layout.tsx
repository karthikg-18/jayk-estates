import type { Metadata } from "next";
import "./globals.css";
import NavbarScroll from "./navbar-scroll";

export const metadata: Metadata = {
  title: "JAYK ESTATES | Premium Real Estate in Bangalore",
  description:
    "Trusted premium property deals across Bangalore and South India. Verified listings, direct owner connections, and transparent transactions.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <NavbarScroll />
        {children}
      </body>
    </html>
  );
}
