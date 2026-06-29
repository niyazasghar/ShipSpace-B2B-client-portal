import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import { NuqsAdapter } from "nuqs/adapters/next/app";

import "./globals.css";
import { TRPCReactProvider } from "@/trpc/client";
import { Toaster } from "@/components/ui/sonner";

const dmSans = DM_Sans({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "ClientSpace | B2B Client Portal",
    template: "%s | ClientSpace",
  },
  description:
    "Client workspaces, deliverables, invoices, and communication in one secure portal. A DevShuttle Lab Build.",
  keywords: [
    "B2B SaaS",
    "Client Portal",
    "Workspaces",
    "DevShuttle Lab Build",
    "Next.js",
  ],
  authors: [{ name: "DevShuttle Lab Build" }],
  creator: "DevShuttle Lab Build",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://clientspace.vercel.app",
    title: "ClientSpace | B2B Client Portal",
    description:
      "Client workspaces, deliverables, invoices, and communication in one secure portal.",
    siteName: "ClientSpace",
  },
  twitter: {
    card: "summary_large_image",
    title: "ClientSpace | B2B Client Portal",
    description:
      "Client workspaces, deliverables, invoices, and communication in one secure portal.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${dmSans.className} antialiased`}>
        <NuqsAdapter>
          <TRPCReactProvider>
            {children}
            <Toaster />
          </TRPCReactProvider>
        </NuqsAdapter>
      </body>
    </html>
  );
}
