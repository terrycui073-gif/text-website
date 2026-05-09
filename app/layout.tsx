import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TwistJoy Toys | Wholesale Twist Toy Manufacturer",
  description:
    "A bilingual wholesale inquiry website prototype for twist toys with 3D product interaction, AI customer service, and lead capture.",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "TwistJoy Toys",
    description: "Wholesale twist toy product showcase with 3D interaction.",
    type: "website"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
