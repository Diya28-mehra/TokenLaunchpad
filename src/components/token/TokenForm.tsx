'use client'

import { useState } from 'react'
import { useWallet } from '@solana/wallet-adapter-react'
import { TokenFormData } from '@/types/token'
import { useCreateToken } from '@/hooks/useCreateToken'
import { TokenFormFields } from './TokenFormFields'
import { TokenSuccess } from './TokenSuccess'
import { AITokenGenerator } from './TokenGenerator'
import { AITokenSuggestion } from '@/utils/generateToken'

const defaultForm: TokenFormData = {
  name: '', symbol: '', supply: '', decimals: '9',
  imageUrl: '', description: '', website: '', social: ''
}

export const TokenForm = () => {
  const [formData, setFormData] = useState<TokenFormData>(defaultForm)
  const { publicKey } = useWallet()
  const { createToken, loading, txSignature, mintAddress, error } = useCreateToken()
  const [imagePromptHint, setImagePromptHint] = useState('')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleReset = () => {
    setFormData(defaultForm)
  }

  const handleImageUploaded = (url: string) => {
    setFormData(prev => ({ ...prev, imageUrl: url }))
  }

  const handleAIGenerated = (suggestion: AITokenSuggestion) => {
    setFormData(prev => ({
      ...prev,
      name: suggestion.name,
      symbol: suggestion.symbol,
      description: suggestion.description,
      imageUrl: suggestion.generatedImageUrl || '',
    }))
    setImagePromptHint(suggestion.imagePrompt)
  }

  // Success screen
  if (txSignature) {
    return <TokenSuccess formData={formData} mintAddress={mintAddress} onReset={handleReset} />
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-10"
      style={{ background: 'linear-gradient(135deg, #000005 0%, #00002e 50%, #00003c 100%)' }}>

      <div className="border border-blue-900 rounded-2xl p-8 w-full max-w-lg shadow-xl"
        style={{ background: 'rgba(10, 15, 46, 0.8)' }}>

        <h1 className="text-2xl font-bold text-white mb-1">Create Your Token</h1>
        <p className="text-slate-400 text-sm mb-6">Launch your Solana token in seconds</p>

        {/* AI Generator inside the card, above the form */}
        <AITokenGenerator onGenerated={handleAIGenerated} />


        <TokenFormFields
          formData={formData}
          onChange={handleChange}
          onImageUploaded={handleImageUploaded} 
        />

        {error && (
          <div className="mt-4 text-red-400 text-sm bg-red-950 border border-red-800 rounded-lg px-4 py-2">
            {error}
          </div>
        )}

        <button
          onClick={() => createToken(formData)}
          disabled={loading || !formData.name || !formData.symbol || !formData.supply}
          className="mt-6 w-full text-white font-semibold py-3 rounded-lg transition-all disabled:opacity-40 disabled:cursor-not-allowed hover:brightness-110"
          style={{ background: 'linear-gradient(90deg, #1d4ed8, #2563eb)' }}>
          {loading ? 'Creating...' : !publicKey ? 'Connect Wallet First' : 'Create Token'}
        </button>

      </div>
    </div>
  )
}
