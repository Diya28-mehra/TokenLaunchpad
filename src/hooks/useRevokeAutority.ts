'use client'

import {useState} from 'react'
import {useWallet,useConnection} from '@solana/wallet-adapter-react'
import{PublicKey, Transaction} from '@solana/web3.js'
import { AuthorityType,getMint, createSetAuthorityInstruction,TOKEN_PROGRAM_ID, TOKEN_2022_PROGRAM_ID } from '@solana/spl-token'
export const useRevokeAuthority = () =>{
    const [loadingMint,setLoadingMint] = useState(false)
    const [loadingFreeze,setLoadingFreeze]= useState(false)
    const [error,setError] = useState('')

    const {publicKey,sendTransaction} = useWallet()
    const {connection} = useConnection()

    const revokeAuthority = async (mintAddress: string, authorityType: 'mint'|'freeze') =>{
        if (!publicKey){
            setError('Please Connect your wallet')
            return 
        }

        const isMint = authorityType === 'mint'
        isMint?setLoadingMint(true):setLoadingFreeze(true)
        setError('')
        
        try{
            const mintPubKey = new PublicKey(mintAddress)
            const {blockhash,lastValidBlockHeight} = await connection.getLatestBlockhash()

            let programId = TOKEN_2022_PROGRAM_ID
            try {
                await getMint(connection, mintPubKey, 'confirmed', TOKEN_2022_PROGRAM_ID)
                programId = TOKEN_2022_PROGRAM_ID
                } catch {
                await getMint(connection, mintPubKey, 'confirmed', TOKEN_PROGRAM_ID)
                programId = TOKEN_PROGRAM_ID
            }

            const mintInfo = await getMint(connection, mintPubKey, 'confirmed', programId)
            if (authorityType === 'mint' && mintInfo.mintAuthority === null) {
                setError('Mint authority is already revoked.')
                isMint ? setLoadingMint(false) : setLoadingFreeze(false)
                return
            }

            if (authorityType === 'freeze' && mintInfo.freezeAuthority === null) {
                setError('Freeze authority is already revoked.')
                isMint ? setLoadingMint(false) : setLoadingFreeze(false)
                return
            }

            // Check you are the authority
            if (authorityType === 'mint' && mintInfo.mintAuthority?.toString() !== publicKey.toString()) {
                setError('You are not the mint authority for this token.')
                isMint ? setLoadingMint(false) : setLoadingFreeze(false)
                return
            }

            const transaction = new Transaction().add(
                createSetAuthorityInstruction(
                    mintPubKey,
                    publicKey,
                    isMint?AuthorityType.MintTokens:AuthorityType.FreezeAccount,
                    null,
                    [],
                    programId
                )
            )

            transaction.recentBlockhash=blockhash
            transaction.feePayer=publicKey
            const sig = await sendTransaction(transaction,connection)
            await connection.confirmTransaction({signature:sig,blockhash,lastValidBlockHeight},'confirmed')
        }
        catch(err){
            setError("Something went wrong")
        }
        finally {
            isMint ? setLoadingMint(false) : setLoadingFreeze(false)
        }
    }
    return {revokeAuthority,loadingMint,loadingFreeze,error}
}
