import type { Metadata } from "next";
import { Poppins, Open_Sans } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/components/providers/AppProvider";
import { ToastRoot } from "@/components/ui/Toaster";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-open-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Planning Marché ACC — Hôpital Saint-Louis",
  description:
    "Planification et gestion des interventions des entreprises titulaires de l'accord-cadre de travaux de l'Hôpital Saint-Louis.",
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={`${poppins.variable} ${openSans.variable}`}>
      <body>
        <ToastRoot>
          <AppProvider>{children}</AppProvider>
        </ToastRoot>
      </body>
    </html>
  );
}
