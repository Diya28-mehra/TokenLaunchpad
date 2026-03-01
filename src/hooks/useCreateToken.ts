'use client'

import { useState } from 'react'
import { useWallet, useConnection } from '@solana/wallet-adapter-react'
import {
  TOKEN_2022_PROGRAM_ID,
  createInitializeMintInstruction,
  createInitializeMetadataPointerInstruction,
  createAssociatedTokenAccountInstruction,
  createMintToInstruction,
  createUpdateFieldInstruction,
  getAssociatedTokenAddressSync,
  getMintLen,
  ExtensionType,
  TYPE_SIZE,
  LENGTH_SIZE,
} from '@solana/spl-token'
import {
  createInitializeInstruction,   
  pack,                          
} from '@solana/spl-token-metadata'
import { Keypair, SystemProgram, Transaction, PublicKey } from '@solana/web3.js'
import { TokenFormData } from '@/types/token'

export const useCreateToken = () => {
  const [loading, setLoading] = useState(false)
  const [txSignature, setTxSignature] = useState('')
  const [mintAddress, setMintAddress] = useState('')
  const [error, setError] = useState('')

  const { publicKey, sendTransaction } = useWallet()
  const { connection } = useConnection()

  const createToken = async (formData: TokenFormData) => {
    if (!publicKey) {
      setError('Please connect your wallet first!')
      return
    }

    setLoading(true)
    setError('')
    setTxSignature('')

    try {


      const balance = await connection.getBalance(publicKey)
      const minRequired = 0.05 * 1e9 // 0.05 SOL in lamports

      if (balance < minRequired) {
        setError(
          `Insufficient SOL. You have ${(balance / 1e9).toFixed(4)} SOL but need at least ~0.05 SOL to create a token.`
        )
        setLoading(false)
        return
      }

      
      const mintKeypair = Keypair.generate()
      const additionalMetadata: [string, string][] = []
      if (formData.description?.trim()) additionalMetadata.push(['description', formData.description.trim()])
      if (formData.website?.trim()) additionalMetadata.push(['website', formData.website.trim()])
      if (formData.social?.trim()) additionalMetadata.push(['social', formData.social.trim()])


      // Metadata object banao
      const metadata = {
        mint: mintKeypair.publicKey,
        name: formData.name,
        symbol: formData.symbol,
        uri: formData.imageUrl || '',   
        additionalMetadata,
      }

      // Mint size calculate karo with extensions
      const mintLen = getMintLen([ExtensionType.MetadataPointer])

      // Metadata size calculate karo
      const metadataLen = TYPE_SIZE + LENGTH_SIZE + pack({
        ...metadata,
        additionalMetadata,
      }).length


      // Total lamports chahiye
      const lamports = await connection.getMinimumBalanceForRentExemption(
        mintLen + metadataLen
      )

      const { blockhash, lastValidBlockHeight } = await connection.getLatestBlockhash()

      // Ek hi transaction mein sab karo
      const transaction = new Transaction().add(

        // 1. Mint account create karo
        SystemProgram.createAccount({
          fromPubkey: publicKey,
          newAccountPubkey: mintKeypair.publicKey,
          space: mintLen,
          lamports,
          programId: TOKEN_2022_PROGRAM_ID,
        }),

        // 2. MetadataPointer initialize karo
        createInitializeMetadataPointerInstruction(
          mintKeypair.publicKey,
          publicKey,
          mintKeypair.publicKey,  // metadata mint ke andar hi store hogi
          TOKEN_2022_PROGRAM_ID
        ),

        // 3. Mint initialize karo
        createInitializeMintInstruction(
          mintKeypair.publicKey,
          Number(formData.decimals),
          publicKey,
          publicKey,
          TOKEN_2022_PROGRAM_ID
        ),

        // 4. Metadata initialize karo
        createInitializeInstruction({
          programId: TOKEN_2022_PROGRAM_ID,
          mint: mintKeypair.publicKey,
          metadata: mintKeypair.publicKey,
          name: metadata.name,
          symbol: metadata.symbol,
          uri: metadata.uri,
          mintAuthority: publicKey,
          updateAuthority: publicKey,
        }),


        ...additionalMetadata.map(([field, value]) =>
          createUpdateFieldInstruction({
            programId: TOKEN_2022_PROGRAM_ID,
            metadata: mintKeypair.publicKey,
            updateAuthority: publicKey,
            field,
            value,
          })
        ),

      )

      transaction.recentBlockhash = blockhash
      transaction.feePayer = publicKey
      transaction.partialSign(mintKeypair)

      // Transaction 1 — Mint + Metadata
      const sig1 = await sendTransaction(transaction, connection)
      await connection.confirmTransaction({
        signature: sig1,
        blockhash,
        lastValidBlockHeight
      }, 'confirmed')

      // Transaction 2 — ATA banao
      const ataAddress = getAssociatedTokenAddressSync(
        mintKeypair.publicKey,
        publicKey,
        false,
        TOKEN_2022_PROGRAM_ID  // ← Token-2022 program
      )

      const { blockhash: bh2, lastValidBlockHeight: lbh2 } = await connection.getLatestBlockhash()

      const ataTx = new Transaction().add(
        createAssociatedTokenAccountInstruction(
          publicKey,
          ataAddress,
          publicKey,
          mintKeypair.publicKey,
          TOKEN_2022_PROGRAM_ID  // ← Token-2022 program
        )
      )
      ataTx.recentBlockhash = bh2
      ataTx.feePayer = publicKey

      const sig2 = await sendTransaction(ataTx, connection)
      await connection.confirmTransaction({
        signature: sig2,
        blockhash: bh2,
        lastValidBlockHeight: lbh2
      }, 'confirmed')

      // Transaction 3 — Tokens mint karo
      const { blockhash: bh3, lastValidBlockHeight: lbh3 } = await connection.getLatestBlockhash()

      const mintTx = new Transaction().add(
        createMintToInstruction(
          mintKeypair.publicKey,
          ataAddress,
          publicKey,
          Number(formData.supply) * Math.pow(10, Number(formData.decimals)),
          [],
          TOKEN_2022_PROGRAM_ID  
        )
      )
      mintTx.recentBlockhash = bh3
      mintTx.feePayer = publicKey

      const sig3 = await sendTransaction(mintTx, connection)
      await connection.confirmTransaction({
        signature: sig3,
        blockhash: bh3,
        lastValidBlockHeight: lbh3
      }, 'confirmed')

      setTxSignature(sig3)
      setMintAddress(mintKeypair.publicKey.toString())

    } catch (err: any) {
      setError(err.message || 'Something went wrong!')
    } finally {
      setLoading(false)
    }
  }

  return { createToken, loading, txSignature, mintAddress, error }
}
