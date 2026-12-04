import type { Metadata } from 'next'
import { Figtree, IBM_Plex_Mono, Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  weight: '900',
  variable: '--font-inter',
  display: 'swap'
})

const figtree = Figtree({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-figtree',
  display: 'swap'
})

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-ibm-plex-mono',
  display: 'swap'
})

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://prabhattripathi.com'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Prabhat Tripathi | AI Developer',
  description:
    'Prabhat Tripathi is an AI Developer and B.Tech CSE (AI/ML) student from Kota, building LLM, RAG and ML projects.',
  keywords: ['Prabhat Tripathi', 'AI Developer', 'ML Engineer', 'RAG', 'LLM', 'Next.js', 'Portfolio'],
  authors: [{ name: 'Prabhat Tripathi', url: SITE_URL }],
  creator: 'Prabhat Tripathi',
  icons: {
    icon: '/favicon.png',
    shortcut: '/favicon.png',
    apple: '/favicon.png'
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    title: 'Prabhat Tripathi | AI Developer',
    description:
      'Prabhat Tripathi is an AI Developer and B.Tech CSE (AI/ML) student from Kota, building LLM, RAG and ML projects.',
    siteName: 'Prabhat Tripathi'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Prabhat Tripathi | AI Developer',
    description:
      'Prabhat Tripathi is an AI Developer and B.Tech CSE (AI/ML) student from Kota, building LLM, RAG and ML projects.'
  },
  robots: {
    index: true,
    follow: true
  }
}

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Prabhat Tripathi',
  jobTitle: 'AI Developer',
  url: SITE_URL,
  email: 'mailto:prabhattripathi9351@gmail.com',
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'Career Point University, Kota'
  },
  affiliation: {
    '@type': 'CollegeOrUniversity',
    name: 'Career Point University, Kota'
  },
  sameAs: [
    'https://github.com/prabhattripathi9351',
    'https://www.linkedin.com/in/prabhat-tripathi-355733303/',
    'https://www.instagram.com/prabhattripathi9351/',
    'https://leetcode.com/u/Prabhat_09/'
  ]
}

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang='en'
      className={`${inter.variable} ${figtree.variable} ${ibmPlexMono.variable} scroll-smooth`}
    >
      <body className='bg-[#f6f4f0] text-[#171412] antialiased'>
        <script
          type='application/ld+json'
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        {children}
      </body>
    </html>
  )
}
