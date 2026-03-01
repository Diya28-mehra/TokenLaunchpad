'use client'   

import { WalletAdapterNetwork } from '@solana/wallet-adapter-base'
import { ConnectionProvider, WalletProvider } from '@solana/wallet-adapter-react'
import { WalletModalProvider } from '@solana/wallet-adapter-react-ui'
import { PhantomWalletAdapter } from '@solana/wallet-adapter-wallets'
import { clusterApiUrl } from '@solana/web3.js'
import { useMemo } from 'react'
import '@solana/wallet-adapter-react-ui/styles.css'
import { NetworkContextProvider, useNetwork } from '@/context/NetworkContext'


const WalletProviderInner=({ children }: { children: React.ReactNode })=> {
  const {network} = useNetwork()
  const endpoint = useMemo(() => {
      if (network === WalletAdapterNetwork.Mainnet) {
        return process.env.NEXT_PUBLIC_MAINNET_RPC || clusterApiUrl(network)    
      }
      if (network === WalletAdapterNetwork.Devnet) {
        return process.env.NEXT_PUBLIC_DEVNET_RPC || clusterApiUrl(network)   
      }

      return clusterApiUrl(network)
    }, [network])
  const wallets = useMemo(() => [new PhantomWalletAdapter()], [network])

  return (
    <ConnectionProvider endpoint={endpoint} key={endpoint}>
      <WalletProvider wallets={wallets} key={network} autoConnect>
        <WalletModalProvider>
          {children}
        </WalletModalProvider>
      </WalletProvider>
    </ConnectionProvider>
  )
}
export default function WalletContextProvider({ children }: { children: React.ReactNode }) {
  return (
    <NetworkContextProvider>
      <WalletProviderInner>
        {children}
      </WalletProviderInner>
    </NetworkContextProvider>
  )
}

