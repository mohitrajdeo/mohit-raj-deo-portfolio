import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { CustomCursor } from "@/components/effects/CustomCursor";
import { BackgroundElements } from "@/components/effects/BackgroundElements";
import { Navbar } from "@/components/layout/Navbar";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mohitrajdeo.in"),
  title: {
    default: "Mohit Raj Deo | Founding Systems Engineer | Creator of NEPHIS",
    template: "%s | Mohit Raj Deo",
  },
  description:
    "Official portfolio of Mohit Raj Deo — Founding Systems Engineer | Low-Latency Runtimes & Kernel Virtualization. Creator of NEPHIS. Judge0-compatible grading backend with real databases and isolated labs. Published Patent #202511089783. Live evidence: eschaton.theeducode.com/proof.",
  keywords: [
    "Mohit Raj Deo",
    "Mohit Raj",
    "Mohit Raj Dev",
    "Founding Systems Engineer",
    "Creator of NEPHIS",
    "nephis.theeducode.com",
    "mohitrajdeo.in",
    "mohit@mohitrajdeo.in",
    "Linux KVM MicroVMs",
    "Database Branching",
    "XFS Reflink",
    "Systems Engineer",
    "Kernel Virtualization",
    "TheEduCode",
    "NEPHIS",
    "APAC Cloud Infrastructure",
    "Patent 202511089783",
    "Judge0",
    "PostgreSQL",
    "Redis",
    "Rust",
  ],
  authors: [{ name: "Mohit Raj Deo", url: "https://mohitrajdeo.in" }],
  creator: "Mohit Raj Deo",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Mohit Raj Deo | Founding Systems Engineer | Creator of NEPHIS",
    description:
      "Portfolio of Mohit Raj Deo — Founding Systems Engineer | Low-Latency Runtimes & Kernel Virtualization (nephis.theeducode.com).",
    url: "https://mohitrajdeo.in",
    siteName: "Mohit Raj Deo Entity Home",
    images: [
      {
        url: "/avatar.jpeg",
        width: 800,
        height: 800,
        alt: "Mohit Raj Deo",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mohit Raj Deo | Founding Systems Engineer | Creator of NEPHIS",
    description:
      "Founding Systems Engineer | Low-Latency Runtimes & Kernel Virtualization (nephis.theeducode.com) | NEPHIS / TheEduCode | Published Patent #202511089783",
    images: ["/avatar.jpeg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "google1d176efe9b99feb4",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Mohit Raj Deo",
  alternateName: ["Mohit Raj", "MRD"],
  url: "https://mohitrajdeo.in",
  image: "https://mohitrajdeo.in/avatar.jpeg",
  email: "mohit@mohitrajdeo.in",
  jobTitle: "Founding Systems Engineer & Creator of NEPHIS",
  worksFor: {
    "@type": "Organization",
    name: "NEPHIS Cloud Platform (TheEduCode)",
    url: "https://nephis.theeducode.com",
  },
  sameAs: [
    "https://mohitrajdeo.in",
    "https://nephis.theeducode.com",
    "https://github.com/mohitrajdeo",
    "https://www.linkedin.com/in/mohitrajdeo/",
    "https://dev.to/mohitrajdeo",
    "https://orcid.org/0009-0009-4179-7275",
    "https://x.com/mohitrajdeo1315",
    "https://www.kaggle.com/mohitrajdeo",
    "https://leetcode.com/u/edgrfrtfqa/",
    "https://auth.geeksforgeeks.org/user/mohitrajdeoidn2/",
  ],
  knowsAbout: [
    "Linux KVM MicroVMs",
    "PostgreSQL XFS Reflink Branching",
    "Judge0-Compatible Code Execution",
    "eBPF Kernel Bypass",
    "Deterministic State Simulation",
    "Distributed Systems",
    "Rust Systems Programming",
    "System Design",
    "Machine Learning & Isolation Forest",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} dark`} style={{ scrollBehavior: "smooth" }}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {/* Google Analytics (GA4) */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-LSQ1N4CJKZ" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-LSQ1N4CJKZ');
            `,
          }}
        />
        {/* Microsoft Clarity */}
        <script
          type="text/javascript"
          dangerouslySetInnerHTML={{
            __html: `
              (function(c,l,a,r,i,t,y){
                  c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                  t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                  y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
              })(window, document, "clarity", "script", "zd50lmsy56");
            `,
          }}
        />
      </head>
      <body className="antialiased min-h-screen relative flex flex-col bg-space-900 text-foreground overflow-x-hidden selection:bg-accent-cyan/30">
        <div className="noise-bg pointer-events-none" />
        <CustomCursor />
        <BackgroundElements />
        <Navbar />
        <main className="flex-grow pt-24 pb-12">
          {children}
        </main>
      </body>
    </html>
  );
}
