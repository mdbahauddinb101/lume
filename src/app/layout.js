import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});
import { DM_Sans, Instrument_Serif } from "next/font/google";
import StoreProvider from "@/store/storeProvider";
import "./globals.css";
const sans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans", display: "swap" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-instrument", display: "swap" });
export const metadata = {
  title: "Lumé Eccomerce",
  description: "Roomy everyday tote in full-grain pebbled leather.",
};
export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body className="min-h-screen bg-[#f1eee6] font-sans text-neutral-900 antialiased">
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}