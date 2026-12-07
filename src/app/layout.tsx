import '../styles/index.scss';
import type { Metadata, Viewport } from 'next';
import { EB_Garamond } from 'next/font/google';
import Script from 'next/script';

import Providers from '@/components/Providers';
import Header from '@/layouts/headers';
import Footer from '@/layouts/footers/Footer';

const ebGaramond = EB_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-eb-garamond',
  display: 'swap',
});

const SITE_URL = 'https://jardineasiapasific.asia';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0D1A1C',
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      'Jakarta Asia Property | PT Jardine Asia Pacific — Sewa Kantor & Properti Komersial Jakarta',
    template: '%s | Jakarta Asia Property - PT Jardine Asia Pacific',
  },
  description:
    'Jakarta Asia Property, a subsidiary of PT Jardine Asia Pacific (Jardine Asia Pasific). Konsultan properti komersial & sewa kantor profesional di Jakarta dan Jabodetabek dengan pengalaman lebih dari 7 tahun.',
  keywords: [
    'jardine asia pasific',
    'jardine asia pacific',
    'pt jardine asia pacific',
    'jakarta asia property',
    'sewa kantor jakarta',
    'office space jakarta',
    'workspace jabodetabek',
    'property consultant jakarta',
    'coworking space jakarta',
    'serviced office jakarta',
  ],
  authors: [{ name: 'Jakarta Asia Property - PT Jardine Asia Pacific' }],
  creator: 'Jakarta Asia Property',
  publisher: 'PT Jardine Asia Pacific',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    url: SITE_URL,
    siteName: 'Jakarta Asia Property - PT Jardine Asia Pacific',
    title:
      'Jakarta Asia Property | PT Jardine Asia Pacific — Sewa Kantor Jakarta',
    description:
      'Jakarta Asia Property, a subsidiary of PT Jardine Asia Pacific (Jardine Asia Pasific). Spesialis sewa kantor, properti komersial, dan solusi workspace di Jakarta & Jabodetabek.',
    images: [
      {
        url: '/assets/images/banner/banner-image-13.jpg',
        width: 1200,
        height: 630,
        alt: 'Jakarta Asia Property - PT Jardine Asia Pacific',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Jakarta Asia Property | PT Jardine Asia Pacific',
    description:
      'Jakarta Asia Property, a subsidiary of PT Jardine Asia Pacific. Konsultan properti komersial & sewa kantor di Jakarta.',
    images: ['/assets/images/banner/banner-image-13.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/favicon.png',
    apple: '/favicon.png',
  },
  other: {
    'msapplication-navbutton-color': '#0D1A1C',
    'apple-mobile-web-app-status-bar-style': '#0D1A1C',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'RealEstateAgent',
  name: 'Jakarta Asia Property',
  legalName: 'PT Jardine Asia Pacific',
  alternateName: [
    'PT Jardine Asia Pacific',
    'Jardine Asia Pacific',
    'Jardine Asia Pasific',
    'JAP',
  ],
  url: SITE_URL,
  logo: `${SITE_URL}/assets/images/logo/logo_jap.png`,
  image: `${SITE_URL}/assets/images/banner/banner-image-13.jpg`,
  description:
    'Jakarta Asia Property, a subsidiary of PT Jardine Asia Pacific. Konsultan properti komersial dan spesialis sewa kantor di Jakarta dan Jabodetabek.',
  telephone: '+62-821-1178-2867',
  email: 'infosewakantorjakarta@gmail.com',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'World Trade Center 5, 11th Floor, Jl. Jendral Sudirman Kav 29-31',
    addressLocality: 'Jakarta Selatan',
    addressRegion: 'DKI Jakarta',
    postalCode: '12920',
    addressCountry: 'ID',
  },
  parentOrganization: {
    '@type': 'Organization',
    name: 'PT Jardine Asia Pacific',
    alternateName: 'Jardine Asia Pasific',
  },
  sameAs: [
    'https://youtube.com/@jakartasiaproperty?si=orvP7QZX4dc-k2ue',
    'https://www.tiktok.com/@sewakantorjakarta?_t=ZS-8uMvyc1aCsK&_r=1',
    'https://www.instagram.com/jakartaasiaproperty?igsh=MXB1OTRqYWZvenMzMA==',
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const isDev = process.env.NODE_ENV === 'development';

  return (
    <html lang="id" className={ebGaramond.variable} suppressHydrationWarning={isDev}>
      <body suppressHydrationWarning={true}>
        <Script
          id="organization-jsonld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        {/* Google Analytics Primary */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-74ES17K0X0"
          strategy="afterInteractive"
        />
        <Script id="google-analytics-primary" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-74ES17K0X0');
            gtag('config', 'G-3QHBXTFPLF');
          `}
        </Script>

        {/* Meta Pixel */}
        <Script id="meta-pixel" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '2949984038727465');
            fbq('track', 'PageView');
          `}
        </Script>

        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-KW8V6BHQ"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
          <img
            height="1"
            width="1"
            style={{ display: 'none' }}
            src="https://www.facebook.com/tr?id=2949984038727465&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>

        <div className="main-page-wrapper">
          <Providers>
            <Header />
            {children}
            <Footer />
          </Providers>
        </div>
      </body>
    </html>
  );
}
