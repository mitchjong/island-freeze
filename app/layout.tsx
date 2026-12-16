import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const jost = localFont({
  src: "./fonts/Jost.ttf",
  weight: "100 900",
  variable: "--font-jost",
  display: "swap",
});

const title = "Island Freeze | Frozen Cocktails";
const description =
  "Frozen cocktail machines for bars, restaurants and resorts in Aruba. We install the machine and supply the product.";

export const metadata: Metadata = {
  metadataBase: new URL("https://island-freeze.vercel.app"),
  title,
  description,
  openGraph: { title, description, type: "website" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={jost.variable}>
      <body className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
