'use client'

import { WalletMultiButton } from '@solana/wallet-adapter-react-ui'
import Link from 'next/link'

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-10 py-5 fixed top-0 left-0 right-0 z-50"
      style={{ background: 'linear-gradient(135deg, #000005 0%, #01014d 100%)' }}>

      {/* Logo */}
      <div className="text-xl font-bold text-white">
        🚀 TokenLaunch
      </div>

      {/* Links */}
      <div className="flex items-center gap-8 text-zinc-300 text-lg">
        <Link href="/" className="hover:text-white transition-colors">Home</Link>
        <Link href="/create-token" className="hover:text-white transition-colors">Create Token</Link>
        <Link href="#" className="hover:text-white transition-colors">Your Tokens</Link>
      </div>

      {/* Wallet Button */}
      <WalletMultiButton />
    </nav>
  )
}