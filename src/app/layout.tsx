import type { Metadata } from "next";
import { Cormorant_Garamond, Lora, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-serif-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const lora = Lora({
  variable: "--font-serif-letter",
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-sans-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "For Selina — A New Year Experience 2027",
  description:
    "A personal interactive New Year 2027 experience dedicated to Selina. Happy New Year 2027.",
  openGraph: {
    title: "For Selina — A New Year Experience 2027",
    description:
      "May 2027 bring you beautiful moments, unexpected happiness, and everything your heart has been hoping for.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${lora.variable} ${jakarta.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-[#120711] text-[#fdf6f9] selection:bg-[#f497b6]/30 selection:text-[#fdf6f9] overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
