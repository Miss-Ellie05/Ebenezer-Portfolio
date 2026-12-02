import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Outfit, Inter, Caveat } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://ebenezeratoarthur.vercel.app"
  ),
  title: {
    default: "Ebenezer Ato Arthur — Graphic, UI/UX Designer & Video Editor",
    template: "%s | Ebenezer Ato Arthur",
  },
  description:
    "Hi, I’m Ebenezer Ato Arthur. I’m a creative designer and videographer who transforms ideas into compelling visual experiences for individuals, brands and businesses.",
  keywords: [
    "Ebenezer Ato Arthur",
    "UI/UX Designer",
    "Graphic Designer",
    "Video Editor",
    "Brand Identity",
    "Motion Content",
    "Creative Portfolio",
  ],
  authors: [{ name: "Ebenezer Ato Arthur" }],
  openGraph: {
    title: "Ebenezer Ato Arthur — Graphic, UI/UX Designer & Video Editor",
    description:
      "Hi, I’m Ebenezer Ato Arthur. I’m a creative designer and videographer who transforms ideas into compelling visual experiences for individuals, brands and businesses.",
    type: "website",
    locale: "en_US",
    siteName: "Ebenezer Ato Arthur Portfolio",
    images: [
      {
        url: "/images/ebenezer-portrait.jpg",
        width: 1200,
        height: 1500,
        alt: "Ebenezer Ato Arthur — Graphic, UI/UX Designer & Video Editor",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ebenezer Ato Arthur — Graphic, UI/UX Designer & Video Editor",
    description:
      "UI/UX Design, Graphic Design, and Content & Video Editing portfolio of Ebenezer Ato Arthur.",
    images: ["/images/ebenezer-portrait.jpg"],
  },
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('ebenezer-portfolio-theme');
    if (saved === 'dark') {
      document.documentElement.classList.add('dark');
    } else if (saved === 'light') {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${outfit.variable} ${inter.variable} ${caveat.variable} scroll-smooth antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen flex flex-col bg-white dark:bg-[#0D1510] text-[#1E2420] dark:text-[#F2F6F3] selection:bg-[#F5A623]/25 selection:text-[#1E2420] dark:selection:text-[#F2F6F3]">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
