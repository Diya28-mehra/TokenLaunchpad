'use client'

import { useState } from 'react'
import { TokenFormData } from '@/types/token'
import { uploadToCloudinary } from '@/utils/photoUpload' 

interface Props {
  formData: TokenFormData
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  onImageUploaded: (url: string) => void 
}

const inputClass = "w-full text-white border border-blue-900 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-blue-500 placeholder:text-slate-600"
const inputStyle = { background: 'rgba(255,255,255,0.05)' }

export const TokenFormFields = ({ formData, onChange, onImageUploaded }: Props) => {
  const [imagePreview, setImagePreview] = useState<string>('')
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [uploading, setUploading] = useState(false)
  const [uploadedUrl, setUploadedUrl] = useState<string>('')
  const [uploadError, setUploadError] = useState<string>('')

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    if (!file.type.startsWith('image/')) {
      setUploadError('Please select an image file.')
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      setUploadError('Image must be under 5MB.')
      return
    }

    setUploadError('')
    setUploadedUrl('')
    setImageFile(file)
    setImagePreview(URL.createObjectURL(file))
  }

  const handleUpload = async () => {
    if (!imageFile) return
    setUploading(true)
    setUploadError('')
    try {
      const url = await uploadToCloudinary(imageFile)
      setUploadedUrl(url)
      onImageUploaded(url) 
    } catch (err) {
      setUploadError('Upload failed. Check your API key and try again.')
    } finally {
      setUploading(false)
    }
  }

  return (
    <div className="flex flex-col gap-4">

      <div>
        <label className="text-slate-400 text-xs mb-1 block">Token Name *</label>
        <input name="name" value={formData.name} onChange={onChange}
          type="text" placeholder="e.g. SPX Coin"
          className={inputClass} style={inputStyle} />
      </div>

      <div>
        <label className="text-slate-400 text-xs mb-1 block">Token Symbol *</label>
        <input name="symbol" value={formData.symbol} onChange={onChange}
          type="text" placeholder="e.g. SPACEX"
          className={inputClass} style={inputStyle} />
      </div>

      <div className="flex gap-3">
        <div className="flex-1">
          <label className="text-slate-400 text-xs mb-1 block">Initial Supply *</label>
          <input name="supply" value={formData.supply} onChange={onChange}
            type="number" placeholder="e.g. 1000000"
            className={inputClass} style={inputStyle} />
        </div>
        <div className="w-28">
          <label className="text-slate-400 text-xs mb-1 block">Decimals *</label>
          <input name="decimals" value={formData.decimals} onChange={onChange}
            type="number" className={inputClass} style={inputStyle} />
        </div>
      </div>

      {/* Image Upload — replaces image URL input */}
      <div>
        <label className="text-slate-400 text-xs mb-2 block">
          Token Image <span className="text-slate-600">(optional)</span>
        </label>

        <div className="flex items-center gap-4">
          {/* Preview circle */}
          <div className="flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              {/* Hidden file input */}
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
                id="token-image-input"
              />

              {/* Choose file button */}
              <label htmlFor="token-image-input"
                className="cursor-pointer text-xs px-3 py-2 rounded-lg border border-blue-800 text-blue-400 hover:text-blue-300 hover:border-blue-600 transition-colors">
                {imageFile ? 'Change Image' : 'Choose Image'}
              </label>

              {/* Upload button — only show after file picked and not yet uploaded */}
              {imageFile && !uploadedUrl && (
                <button
                  type="button"
                  onClick={handleUpload}
                  disabled={uploading}
                  className="text-xs px-3 py-2 rounded-lg bg-blue-700 hover:bg-blue-600 disabled:opacity-50 text-white transition-colors">
                  {uploading ? 'Uploading...' : 'Upload to Cloudinary'}
                </button>
              )}

              {/* Success */}
              {uploadedUrl && (
                <span className="text-green-400 text-xs">Uploaded!</span>
              )}
            </div>

            {/* Error */}
            {uploadError && (
              <p className="text-red-400 text-xs mt-1">{uploadError}</p>
            )}

            <p className="text-slate-600 text-xs mt-1">PNG, JPG, GIF · Max 5MB</p>
          </div>
        </div>
      </div>

      <div>
        <label className="text-slate-400 text-xs mb-1 block">Description <span className="text-slate-600">(optional)</span></label>
        <input name="description" value={formData.description} onChange={onChange}
          type="text" placeholder="What is your token about?"
          className={inputClass} style={inputStyle} />
      </div>

      <div className="flex gap-3">
        <div className="flex-1">
          <label className="text-slate-400 text-xs mb-1 block">Website <span className="text-slate-600">(optional)</span></label>
          <input name="website" value={formData.website} onChange={onChange}
            type="text" placeholder="https://..."
            className={inputClass} style={inputStyle} />
        </div>
        <div className="flex-1">
          <label className="text-slate-400 text-xs mb-1 block">Social <span className="text-slate-600">(optional)</span></label>
          <input name="social" value={formData.social} onChange={onChange}
            type="text" placeholder="Twitter/Telegram"
            className={inputClass} style={inputStyle} />
        </div>
      </div>
    </div>
  )
}
