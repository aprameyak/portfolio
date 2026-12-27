import type React from "react"
import type { Metadata } from "next"
import { Geist } from "next/font/google"
import "./globals.css"

const geist = Geist({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist",
})

const description =
  "Aprameya Kannan is a computer science student at the University of Maryland who has interned at Microsoft and Lockheed Martin. Experience, projects and certifications."

export const metadata: Metadata = {
  metadataBase: new URL("https://aprameyakannan.com"),
  title: "Aprameya Kannan | Software Engineer",
  description,
  keywords: [
    "Aprameya Kannan",
    "aprameyak",
    "full-stack developer",
    "web developer",
    "TypeScript developer",
    "React developer",
    "Python developer",
    "software engineer",
    "AI integration",
    "full-stack applications",
    "portfolio",
    "web development",
    "frontend developer",
    "backend developer"
  ],
  authors: [{ name: "Aprameya Kannan" }],
  creator: "Aprameya Kannan",
  openGraph: {
    title: "Aprameya Kannan | Software Engineer",
    description,
    url: "https://aprameyakannan.com",
    siteName: "Aprameya Kannan",
    locale: "en_US",
    type: "profile",
    firstName: "Aprameya",
    lastName: "Kannan",
    username: "aprameyak",
  },
  twitter: {
    card: "summary",
    title: "Aprameya Kannan | Software Engineer",
    description,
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
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
    ],
  },
}

const person = {
  "@type": "Person",
  "@id": "https://aprameyakannan.com/#person",
  name: "Aprameya Kannan",
  givenName: "Aprameya",
  familyName: "Kannan",
  alternateName: "aprameyak",
  description,
  jobTitle: "Software Engineer",
  email: "aprameyakannan@gmail.com",
  url: "https://aprameyakannan.com",
  affiliation: { "@type": "CollegeOrUniversity", name: "University of Maryland" },
  sameAs: [
    "https://www.linkedin.com/in/aprameyak",
    "https://github.com/aprameyak"
  ],
  knowsAbout: [
    "TypeScript",
    "React",
    "Python",
    "Full-Stack Development",
    "AI Integration",
    "API Integration",
    "Database Integration"
  ]
}

const projects = [
  ["Nara", "Automated security vulnerability scanner with analysis and prioritization."],
  ["chalkline", "Pins each line of a contractor's quote to a 3D model."],
  ["Pathos", "Real-time face recognition and emotion classification system."],
  ["PhilaWatch", "Crime data visualization and public safety analytics platform."],
  ["IronMiner", "Workplace safety monitoring with PPE detection and zone analysis."],
  ["DataVision", "Turns data into real-time business insights and visualizations."],
].map(([name, summary]) => ({
  "@type": "SoftwareSourceCode",
  name,
  description: summary,
  codeRepository: `https://github.com/aprameyak/${name}`,
  contributor: { "@id": "https://aprameyakannan.com/#person" },
}))

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://aprameyakannan.com/#website",
      name: "Aprameya Kannan",
      url: "https://aprameyakannan.com",
    },
    {
      "@type": "ProfilePage",
      url: "https://aprameyakannan.com",
      name: "Aprameya Kannan",
      isPartOf: { "@id": "https://aprameyakannan.com/#website" },
      mainEntity: { "@id": "https://aprameyakannan.com/#person" },
    },
    person,
    ...projects,
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${geist.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans antialiased" suppressHydrationWarning>{children}</body>
    </html>
  )
}
