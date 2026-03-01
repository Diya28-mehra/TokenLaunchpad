'use client'

import { createContext,useContext, useState } from "react"
import { WalletAdapterNetwork } from "@solana/wallet-adapter-base"

interface NetWorkContextType{
    network: WalletAdapterNetwork,
    setNetwork: (network: WalletAdapterNetwork) =>void
}

const NetworkContext = createContext<NetWorkContextType>({
    network: WalletAdapterNetwork.Devnet,
    setNetwork:()=>{}
})

export const NetworkContextProvider = ({children}: {children:React.ReactNode})=>{
    const [network,setNetwork] = useState<WalletAdapterNetwork>(WalletAdapterNetwork.Devnet);
    return (
        <NetworkContext.Provider value={{network,setNetwork}}>
            {children}
        </NetworkContext.Provider>
    )
}

export const useNetwork = () => useContext(NetworkContext)
