
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sage & Sizzle | Dining & Good Company",
  description:
    "Discover thoughtful food, beautiful flavours and memorable dining at Sage & Sizzle in Nairobi, Kenya.",
  keywords: [
    "restaurant",
    "Nairobi restaurant",
    "dining",
    "food",
    "Sage and Sizzle",
  ],
  openGraph: {
    title: "Sage & Sizzle | Dining & Good Company",
    description:
      "Thoughtful ingredients, beautiful flavours and moments worth slowing down for.",
    type: "website",
  },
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
