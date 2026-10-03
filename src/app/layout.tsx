import type { Metadata, Viewport } from "next";
import { Archivo, Fraunces, Space_Mono, Special_Elite, VT323 } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";

// Archivo: the wide "bureau signage" display (wdth 125) for headlines.
const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
});

// Fraunces: 70s soft serif (Cooper/Windsor lineage). Roman for body copy, wonky italic for accent words.
const serif = Fraunces({
  variable: "--font-serif",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["SOFT", "WONK", "opsz"],
});

// Typewriter face for the typed "Subject profile" statement.
const typewriter = Special_Elite({
  variable: "--font-type",
  subsets: ["latin"],
  weight: "400",
});

const mono = Space_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

// Phosphor terminal text: preloader, ticker, readouts only.
const crt = VT323({
  variable: "--font-crt",
  subsets: ["latin"],
  weight: "400",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ece1c8" },
    { media: "(prefers-color-scheme: dark)", color: "#140e0a" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://nabilhaniyazafri.vercel.app"),
  title: "Nabil Haniya Zafri — Electrical Engineering, Universitas Indonesia",
  description:
    "Portfolio of Nabil Haniya Zafri, Electrical Engineering undergraduate at Universitas Indonesia (GPA 3.64/4.00). Vice Head of R&D at IME FTUI and co-author of Eco-Power from Waste, a Microbial Fuel Cell concept awarded Favorable Idea at the Innovation Idea Competition 2025 by PT Pertamina Hulu Energi.",
  keywords: [
    "Nabil Haniya Zafri",
    "Teknik Elektro UI",
    "Electrical Engineering Universitas Indonesia",
    "IME FTUI",
    "Microbial Fuel Cell",
    "Eco-Power from Waste",
    "MAN 2 Jakarta Robotics",
    "Landing page developer",
    "Next.js web developer Indonesia",
  ],
  authors: [{ name: "Nabil Haniya Zafri", url: "https://www.linkedin.com/in/nabilhaniyazafri" }],
  creator: "Nabil Haniya Zafri",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://nabilhaniyazafri.vercel.app",
    title: "Nabil Haniya Zafri — Electrical Engineering, Universitas Indonesia",
    description:
      "Electrical Engineering undergraduate at Universitas Indonesia. Power systems, data-driven problem solving, and a Microbial Fuel Cell concept awarded Favorable Idea (2025).",
    siteName: "Nabil Haniya Zafri",
    images: ["/profile.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nabil Haniya Zafri — Electrical Engineering, Universitas Indonesia",
    description: "Electrical Engineering undergraduate at Universitas Indonesia.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Nabil Haniya Zafri",
    jobTitle: "Electrical Engineering Undergraduate",
    affiliation: {
      "@type": "Organization",
      name: "Universitas Indonesia",
      department: "Fakultas Teknik - Departemen Teknik Elektro",
    },
    alumniOf: [
      {
        "@type": "EducationalOrganization",
        name: "MAN 2 Jakarta",
      },
    ],
    knowsAbout: [
      "Electrical Engineering",
      "Power Systems",
      "Microbial Fuel Cells",
      "Arduino",
      "Proteus",
      "MATLAB / Simulink",
    ],
    sameAs: [
      "https://www.linkedin.com/in/nabilhaniyazafri",
      "https://github.com/mesdsky",
      "https://instagram.com/nbl.zfr",
    ],
    email: "mailto:nhaniya14@gmail.com",
  };

  return (
    <html
      lang="en"
      suppressHydrationWarning
      // Font variables must live on <html>: the :root tokens in globals.css reference them.
      className={`${archivo.variable} ${serif.variable} ${typewriter.variable} ${mono.variable} ${crt.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange={false}
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}