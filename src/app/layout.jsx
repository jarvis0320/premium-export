import './globals.css'

export const metadata = {
  title: 'Premium Export | Japanese Products to Middle East',
  description: 'Export premium Japanese products — compliant, cold-chain ready, delivered reliably.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
