import type { AppProps } from 'next/app'
import Script from 'next/script'
import { ThemeProvider } from '@/components/ThemeProvider'
import { useRouter } from 'next/router'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/next'
import '@/index.css'

const GA_MEASUREMENT_ID = 'G-Q6J8PSE4KP'

function GoogleAnalytics() {
  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      <Script id="gtag-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${GA_MEASUREMENT_ID}');
        `}
      </Script>
    </>
  )
}

export default function App({ Component, pageProps }: AppProps) {
  const router = useRouter()
  const isDocsPage = router.pathname.startsWith('/docs')

  // Render docs pages without ThemeProvider (Nextra handles it)
  if (isDocsPage) {
    return (
      <>
        <Component {...pageProps} />
        <GoogleAnalytics />
        <Analytics />
        <SpeedInsights />
      </>
    )
  }

  // Render main site with original ThemeProvider
  return (
    <ThemeProvider>
      <Component {...pageProps} />
      <GoogleAnalytics />
      <Analytics />
      <SpeedInsights />
    </ThemeProvider>
  )
}