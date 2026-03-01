// app/layout.tsx
import WalletContextProvider from '@/components/layout/walletcontextprovider'
import Navbar from '@/components/layout/Navbar'
import './globals.css'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <WalletContextProvider>
          <Navbar />
          {children}
        </WalletContextProvider>
      </body>
    </html>
  )
}
