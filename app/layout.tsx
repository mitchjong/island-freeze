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
  "Frozen Margarita and Mango Margarita in a cup you keep. Coming to Aruba in 2027.";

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
