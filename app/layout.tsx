import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const jost = localFont({
  src: "./fonts/Jost.ttf",
  weight: "100 900",
  variable: "--font-jost",
  display: "swap",
});

const title = "Island Freeze | Coming soon";
const description =
  "Paradise, served frozen. Coming soon to Aruba.";

export const metadata: Metadata = {
  metadataBase: new URL("https://island-freeze.com"),
  title,
  description,
  openGraph: { title, description, type: "website" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={jost.variable}>
      <body>{children}</body>
    </html>
  );
}
