import { ClerkProvider } from "@clerk/nextjs";
import { esES } from "@clerk/localizations";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MOBA Dates",
  description: "Encuentra tu próximo dúo en Mobile Legends: Bang Bang.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es">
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
