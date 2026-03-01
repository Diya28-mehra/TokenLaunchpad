export interface AITokenSuggestion {
    name: string,
    symbol: string,
    description: string,
    imagePrompt: string,
    generatedImageUrl?: string
}


export const generateAIToken = async(idea: string): Promise<AITokenSuggestion> =>{
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${process.env.NEXT_PUBLIC_GROQ_API_KEY}`,
        },
        body: JSON.stringify({
            model: 'llama-3.1-8b-instant',  
            max_tokens: 500,
            messages: [
            {
                role: 'user',
                content: `You are a creative Solana token naming expert. Based on this idea: "${idea}"
                
        Generate a Solana token. Respond ONLY with valid JSON, no extra text:
        {
        "name": "Token name (2-3 words max)",
        "symbol": "SYMBOL (3-5 letters uppercase)",
        "description": "Fun one-liner (max 100 chars)",
        "imagePrompt": "Image generation prompt for token logo"
        }`,
            },
            ],
        }),
    })
    const data = await response.json()
    if (!response.ok) throw new Error(data?.error?.message || 'AI generation failed')

    const text = data.choices[0].message.content
    const clean = text.replace(/```json|```/g, '').trim()
    const parsed = JSON.parse(clean) as AITokenSuggestion
    const encodedPrompt = encodeURIComponent(parsed.imagePrompt + ', token logo, crypto, transparent background')
    parsed.generatedImageUrl = `https://image.pollinations.ai/prompt/${encodedPrompt}?width=512&height=512&nologo=true`

    return parsed

}
