import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Upsell A/B Tester — Boost Shopify Revenue',
  description: 'A/B test upsell popups across your Shopify store to maximize conversion rates and revenue.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="8f73669b-5336-457d-9d1a-9d93ea1dc39d"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
