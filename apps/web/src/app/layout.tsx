import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Polyglot Backend Portfolio",
    template: "%s | Polyglot Backend Portfolio",
  },
  description:
    "A polyglot backend architecture demonstrating intentional language choice behind a single API gateway.",
  keywords: ["portfolio", "polyglot", "backend", "architecture", "API gateway", "Next.js"],
  authors: [{ name: "Portfolio Author" }],
  openGraph: {
    title: "Polyglot Backend Portfolio",
    description:
      "A polyglot backend architecture demonstrating intentional language choice behind a single API gateway.",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-white text-gray-900 antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
