import { DM_Sans, Syne } from 'next/font/google'
import Script from 'next/script'
import './globals.css'

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
})

const syne = Syne({
  subsets: ['latin'],
  variable: '--font-syne',
  weight: ['400', '600', '700', '800'],
  display: 'swap',
})

export const metadata = {
  title: 'Web Design Bahrain | WEBahrain',
  description:
    'Professional web design studio in Bahrain. We build fast, modern websites for restaurants, cafés, and local businesses. Based in Manama, Bahrain.',
  keywords:
    'web design Bahrain, website design Bahrain, web development Bahrain, Manama web design, Bahrain website, restaurant website Bahrain',
  authors: [{ name: 'WEBahrain' }],
  openGraph: {
    title: 'Web Design Bahrain | WEBahrain',
    description:
      'Professional web design studio in Bahrain. Fast, modern websites for local businesses.',
    url: 'https://webahrain.vercel.app',
    type: 'website',
  },
  alternates: {
    canonical: 'https://webahrain.vercel.app',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${dmSans.variable} ${syne.variable}`}>
      <body>
        {children}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-C5472QHZFF"
          strategy="afterInteractive"
        />
        <Script id="ga-init" strategy="afterInteractive">{`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-C5472QHZFF');
        `}</Script>
      </body>
    </html>
  )
}
