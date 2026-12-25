import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Figtree, Gabarito, IBM_Plex_Mono } from 'next/font/google'
import './globals.css'
import { CookieConsent } from '@/components/cookie-consent'
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from '@/lib/site'

// Mono is only small uppercase labels/eyebrows, never the LCP, so keep it off
// the preload list to free critical-path bandwidth; it loads with swap on use.
const mono = IBM_Plex_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-plex-mono',
  weight: ['400', '500', '600'],
  preload: false,
})

// v2 type system, now site-wide. Gabarito is the display face (--font-display), Figtree the
// body (--font-sans); the old Fraunces/Plex Sans faces were removed once every surface moved
// to these. IBM Plex Mono stays for the small uppercase eyebrow labels (--font-mono).
const displayV2 = Gabarito({
  subsets: ['latin'],
  display: 'swap',
  variable: '--ff-gabarito',
  weight: ['600', '700', '800'],
})

const sansV2 = Figtree({
  subsets: ['latin'],
  display: 'swap',
  variable: '--ff-figtree',
  weight: ['400', '500', '600', '700'],
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME}: Accommodation Management Software`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: [
    'accommodation management software',
    'HMO management software',
    'co-living management software',
    'student accommodation management',
    'hostel management software',
    'rent and occupancy management',
    'multi-property accommodation management',
    'resident and tenant management',
    'PulseHub',
  ],
  authors: [{ name: SITE_NAME }],
  openGraph: {
    siteName: SITE_NAME,
    locale: 'en_GB',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FFC107' },
    { media: '(prefers-color-scheme: dark)', color: '#FFC107' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en-GB"
      className={`${mono.variable} ${displayV2.variable} ${sansV2.variable} promo-open bg-background max-w-full overflow-x-clip`}
    >
      <body className="antialiased">
        {/* No-flash: hide the announcement bar before paint for visitors who dismissed it,
            so its height (--promo-h) never flickers in and out. Mirrors a theme no-flash script. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(localStorage.getItem('ph-promo-dismissed'))document.documentElement.classList.remove('promo-open')}catch(e){}",
          }}
        />
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
        <CookieConsent />
      </body>
    </html>
  )
}
