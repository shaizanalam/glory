import type { Metadata } from "next";
import { Geist, Geist_Mono, Montserrat } from "next/font/google";
import { StoreProvider } from "@/components/store-provider";
import CartDrawer from "@/components/cart-drawer";
import SearchDialog from "@/components/search-dialog";
import ScrollProgress from "@/components/scroll-progress";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const montserrat = Montserrat({
  variable: "--font-display",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "glory. — Glory Boutique",
  description: "Minimalist fashion house & interactive clothing rail",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${montserrat.variable} font-sans antialiased`}
      >
        <StoreProvider>
          <ScrollProgress />
          {children}
          <CartDrawer />
          <SearchDialog />
        </StoreProvider>
      </body>
    </html>
  );
}
