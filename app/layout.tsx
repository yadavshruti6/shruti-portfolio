import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";
import Background from "@/components/Background";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Shruti Yadav — Full Stack Developer | AI/ML Engineer",
  description:
    "Shruti Yadav — B.Tech ECE, IIIT Kota '27. Full Stack Developer and AI/ML Engineer. 887 LeetCode problems solved, 2 internships, 6 featured projects including Smart Attendance AI, Trelloban, NexusHire and ChurnGuard.",
  metadataBase: new URL("https://github.com/yadavshruti6"),
  openGraph: {
    title: "Shruti Yadav — Full Stack Developer | AI/ML Engineer",
    description:
      "Full Stack Developer & AI/ML Engineer — IIIT Kota '27. 887 LeetCode problems solved. Building Trelloban, NexusHire, ChurnGuard and more.",
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Shruti Yadav — Full Stack Developer | AI/ML Engineer" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shruti Yadav — Full Stack Developer | AI/ML Engineer",
    description:
      "Full Stack Developer & AI/ML Engineer — IIIT Kota '27. 887 LeetCode problems solved.",
    images: ["/og.png"],
  },
};

// Inline theme script: runs before paint, so there is no theme flash.
// Default is dark; a saved "light" choice in localStorage wins.
const themeScript = `(function(){try{var t=localStorage.getItem("shruti-theme");if(t==="light"){document.documentElement.classList.remove("dark")}else{document.documentElement.classList.add("dark")}}catch(e){document.documentElement.classList.add("dark")}})();`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className={`${inter.variable} font-sans`}>
        <Background />
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
