import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "L'Incubateur Express",
  description: "L'Incubateur Express - Créez votre business plan et votre landing page en 3 minutes grâce à l'IA.",
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      suppressHydrationWarning
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
