import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://rag-agentic-ai-article-title-generator.vercel.app"),
  title: "Article Topic Generator",
  description: "Create engaging article topics with AI",
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Article Topic Generator",
    title: "Article Topic Generator",
    description: "Create engaging article topics with AI",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Article Topic Generator — create engaging article topics with AI",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Article Topic Generator",
    description: "Create engaging article topics with AI",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
