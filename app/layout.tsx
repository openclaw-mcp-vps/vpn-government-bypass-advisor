import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'VPN Bypass Advisor — Find Working VPNs in Restricted Countries',
  description: 'Crowdsourced database of VPN bypass methods that work in specific countries with government blocks, updated in real-time.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="9ea3ef94-c69d-41bc-84a8-4776fc444ee5"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  )
}
