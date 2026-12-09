
import { Manrope } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Navbar from "@/components/layout/Navbar";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://thedevdesk.in"),

  title: {
    default: "The Dev Desk | Full Stack Developer & Web Developer",
    template: "%s | The Dev Desk",
  },

  description:
    "The Dev Desk is the portfolio of a Full Stack MERN Developer specializing in modern, responsive websites, frontend development, React, Next.js, Node.js and creative digital experiences.",

  applicationName: "The Dev Desk",

  keywords: [
    "The Dev Desk",
    "Kashish Pahuja",
    "Full Stack Developer",
    "MERN Stack Developer",
    "Frontend Developer",
    "React Developer",
    "Next.js Developer",
    "Node.js Developer",
    "Web Developer",
    "Website Development",
    "UI Development",
    "JavaScript Developer",
  ],

  authors: [{ name: "Kashish Pahuja" }],
  creator: "Kashish Pahuja",
  publisher: "The Dev Desk",

  alternates: {
    canonical: "/",
  },

  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png" },
    ],
    apple: "/apple-icon.png",
  },

  openGraph: {
    title: "The Dev Desk | Building Digital Experiences",
    description:
      "Explore my portfolio of modern websites, creative frontend experiences and full-stack web development projects.",
    url: "https://thedevdesk.in",
    siteName: "The Dev Desk",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "The Dev Desk - Developer Portfolio",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "The Dev Desk | Full Stack Developer",
    description:
      "Building modern websites and digital experiences with React, Next.js and MERN Stack.",
    images: ["/og-image.png"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={manrope.variable}>
      <body className="font-sans antialiased">
        <SmoothScroll>
          <Navbar />
          <main>{children}</main>
        </SmoothScroll>
      </body>
    </html>
  );
}
