import './globals.css'

export const metadata = {
  title: 'Bags DAO Toolkit',
  description: 'Create and manage DAOs on Solana with the Bags protocol',
  keywords: 'DAO, Solana, Blockchain, Governance, Bags Protocol',
  openGraph: {
    title: 'Bags DAO Toolkit',
    description: 'Create and manage DAOs on Solana. Full-stack governance solution.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="theme-color" content="#82403c" />
      </head>
      <body>{children}</body>
    </html>
  )
}