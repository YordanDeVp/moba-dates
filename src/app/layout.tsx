import { ClerkProvider } from "@clerk/nextjs";
import { esES } from "@clerk/localizations";
import type { Metadata } from "next";
import "./globals.css";
import { materialSymbolsUrl } from "@/lib/material-symbols";
import { Inter } from "next/font/google";
import { cn } from "@/lib/utils";

const inter = Inter({subsets:['latin'],variable:'--font-sans'});

export const metadata: Metadata = {
  title: "MOBA Dates",
  description: "Encuentra tu próximo dúo en Mobile Legends: Bang Bang.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={cn("font-sans", inter.variable)}>
      <head>
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href={materialSymbolsUrl} />
      </head>
      <body>
        <ClerkProvider
          localization={esES}
          appearance={{ variables: { colorPrimary: "#ba2059" } }}
        >
          {children}
        </ClerkProvider>
      </body>
    </html>
  );
}
