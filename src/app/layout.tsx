import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import { Providers } from "@/components/Providers";
import { cn } from "@/lib/utils";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
});

export const metadata: Metadata = {
  title: "TruePace",
  description: "See if you'll hit your goal time — Strava-connected race finish forecast.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn(archivo.variable, "font-sans", "dark")}
    >
      <body className={archivo.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
