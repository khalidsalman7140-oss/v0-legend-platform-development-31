import type { Metadata, Viewport } from 'next'
import { Cairo, Tajawal, Amiri } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const cairo = Cairo({ 
  subsets: ['arabic', 'latin'],
  variable: '--font-cairo',
  display: 'swap',
})

const tajawal = Tajawal({ 
  subsets: ['arabic', 'latin'],
  weight: ['200', '300', '400', '500', '700', '800', '900'],
  variable: '--font-tajawal',
  display: 'swap',
})

const amiri = Amiri({ 
  subsets: ['arabic', 'latin'],
  weight: ['400', '700'],
  variable: '--font-amiri',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'الأسطورة | للدعاية والإعلان وتجهيز العرسان',
  description: 'مركز الأسطورة للدعاية والإعلان وتجهيز العرسان - خدمات المطبعة، الهوية البصرية، كروت الدعوة، حجز الزفات، والتسويق الرقمي',
  keywords: ['دعاية', 'إعلان', 'تجهيز عرسان', 'مطبعة', 'هوية بصرية', 'كروت دعوة', 'زفات', 'تسويق رقمي'],
  authors: [{ name: 'مركز الأسطورة' }],
  creator: 'مركز الأسطورة',
  openGraph: {
    title: 'الأسطورة | للدعاية والإعلان وتجهيز العرسان',
    description: 'مركز الأسطورة للدعاية والإعلان وتجهيز العرسان',
    locale: 'ar_SA',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'الأسطورة | للدعاية والإعلان وتجهيز العرسان',
    description: 'مركز الأسطورة للدعاية والإعلان وتجهيز العرسان',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#1a1a1a',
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
    <html lang="ar" dir="rtl" className={`${cairo.variable} ${tajawal.variable} ${amiri.variable}`}>
      <body className="font-sans antialiased bg-background">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
