'use client'

import { useEffect, useState } from 'react'
import { useConnection, useWallet } from '@solana/wallet-adapter-react'
import { TOKEN_PROGRAM_ID, TOKEN_2022_PROGRAM_ID, getTokenMetadata } from '@solana/spl-token'
import { PublicKey } from '@solana/web3.js'

export interface UserToken {
  mint: string
  balance: number
  decimals: number
  name?: string
  symbol?: string
  uri?: string
  description?: string
  website?: string
  social?: string
}

export const useUserToken = () => {
  const { publicKey } = useWallet()
  const { connection } = useConnection()

  const [tokens, setTokens] = useState<UserToken[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (publicKey) fetchTokens()
  }, [publicKey?.toString()])

  const fetchTokens = async () => {
    if (!publicKey) return
    setLoading(true)
    setError(null)

    try {
      const [splAccounts, token22Accounts] = await Promise.all([
        connection.getParsedTokenAccountsByOwner(publicKey, { programId: TOKEN_PROGRAM_ID }),
        connection.getParsedTokenAccountsByOwner(publicKey, { programId: TOKEN_2022_PROGRAM_ID }),
      ])

      const allAccounts = [
        ...splAccounts.value,
        ...token22Accounts.value,
      ]

      // Ab parsed.info se data milega
      const basicTokens: UserToken[] = allAccounts.map((account) => {
        const info = account.account.data.parsed.info
        return {
          mint: info.mint,
          balance: info.tokenAmount.uiAmount || 0,
          decimals: info.tokenAmount.decimals,
        }
      })

      // Metadata fetch karo
      const tokensWithMetadata = await Promise.all(
        basicTokens.map(async (token) => {
          try {
            const metadata = await getTokenMetadata(connection, new PublicKey(token.mint))
            if (!metadata) return token

            const additional = Object.fromEntries(metadata.additionalMetadata || [])
            console.log("backend ",metadata.uri)
            return {
              ...token,
              name: metadata.name,
              symbol: metadata.symbol,
              uri: metadata.uri,
              description: additional['description'] || '',
              website: additional['website'] || '',
              social: additional['social'] || '',
            }
            
          } catch {
            return token
          }
        })
      )
      setTokens(tokensWithMetadata)
    } catch (err: any) {
      setError('Failed to fetch tokens: ' + err.message)
    } finally {
      setLoading(false)
    }
  }
  return { tokens, loading, error, fetchTokens }
}
