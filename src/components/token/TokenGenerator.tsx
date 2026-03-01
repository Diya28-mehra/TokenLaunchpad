'use client'
import { useState } from "react"
import { generateAIToken,AITokenSuggestion } from "@/utils/generateToken"
interface Props {
  onGenerated: (suggestion: AITokenSuggestion) => void
}

export const AITokenGenerator = ({onGenerated}:Props) =>{
    const [idea,setIdea] = useState('')
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')


    const handleGenerate = async()=>{
        if (!idea.trim()) return 
        setLoading(true)
        setError('')

        try{
            const suggestion = await generateAIToken(idea)
            onGenerated(suggestion)
        }
        catch(err){
            setError('AI generation failed. Please try again.')
        }
        finally{
            setLoading(false)
        }
    }
    return (
        <div className="mb-6 p-4 rounded-2xl border border-purple-900"
            style={{ background: 'rgba(80, 20, 120, 0.15)' }}>

        {/* Header */}
        <div className="flex items-center gap-2 mb-3">
            <p className="text-purple-300 font-semibold text-sm">AI Token Generator</p>
            <span className="text-xs text-purple-500 border border-purple-800 rounded-full px-2 py-0.5">Beta</span>
        </div>

        <p className="text-slate-500 text-xs mb-3">
            Describe your token idea and AI will fill in the form for you
        </p>

        {/* Input + Button */}
        <div className="flex gap-2">
            <input
            value={idea}
            onChange={(e) => setIdea(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
            placeholder='e.g. "a meme coin for cat lovers"'
            className="flex-1 text-white border border-purple-900 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-purple-500 placeholder:text-slate-600"
            style={{ background: 'rgba(255,255,255,0.05)' }}
            />
            <button
            onClick={handleGenerate}
            disabled={loading || !idea.trim()}
            className="px-4 py-2.5 rounded-lg text-sm font-medium text-white disabled:opacity-50 transition-all"
            style={{ background: loading ? 'rgba(120,40,180,0.5)' : 'linear-gradient(135deg, #7c3aed, #4f46e5)' }}
            >
            {loading ? (
                <span className="flex items-center gap-2">
                 Generating...
                </span>
            ) : 'Generate'}
            </button>
        </div>

        {/* Error */}
        {error && <p className="text-red-400 text-xs mt-2">{error}</p>}
        </div>
    )
}
