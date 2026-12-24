import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import {
  ScrollProgress,
  BackToTop,
  FloatingWhatsApp,
  LoadingScreen,
  CustomCursor,
} from "@/components/InteractiveExtras";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "HK TECH SOLUTIONS | Build. Create. Innovate.",
    template: "%s | HK TECH SOLUTIONS",
  },
  description:
    "HK TECH SOLUTIONS offers Website Development, E-commerce, Android Apps, Web Applications, SEO, and Creative Design. Direct WhatsApp enquiries & UPI payments.",
  keywords: [
    "HK TECH SOLUTIONS",
    "Website Development",
    "E-commerce Development",
    "Android App Development",
    "Web Applications",
    "SEO",
    "Logo Design",
    "Poster Design",
    "Student Packages",
    "Startup Packages",
  ],
  openGraph: {
    title: "HK TECH SOLUTIONS | Build. Create. Innovate.",
    description:
      "Modern digital services: Websites, E-commerce, Android Apps, Web Apps, SEO & Creative Design.",
    type: "website",
    locale: "en_IN",
    siteName: "HK TECH SOLUTIONS",
  },
  robots: {
    index: true,
    follow: true,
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
      className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-white dark:bg-navy-950 text-slate-900 dark:text-slate-100 transition-colors">
        <ThemeProvider>
          <LoadingScreen />
          <CustomCursor />
          <ScrollProgress />
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <BackToTop />
          <FloatingWhatsApp />
        </ThemeProvider>
      </body>
    </html>
  );
}
