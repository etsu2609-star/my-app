'use client'
import { useRef, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import Image from 'next/image'

type Props = {
  profileId: string
  currentUrl: string
  onUpload: (url: string) => void
}

export default function BannerUpload({ profileId, currentUrl, onUpload }: Props) {
  const supabase = createClient()
  const inputRef = useRef<HTMLInputElement>(null)
  const [uploading, setUploading] = useState(false)
  const [preview, setPreview] = useState(currentUrl)

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return

    setPreview(URL.createObjectURL(file))
    setUploading(true)

    const ext = file.name.split('.').pop()
    const path = `${profileId}-banner.${ext}`
    const { error: uploadError } = await supabase.storage
      .from('avatars')
      .upload(path, file, { upsert: true })

    if (uploadError) {
      console.error('アップロードエラー:', uploadError)
      setUploading(false)
      return
    }

    const { data } = supabase.storage.from('avatars').getPublicUrl(path)
    onUpload(`${data.publicUrl}?t=${Date.now()}`)
    setUploading(false)
  }

  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm text-gray-600">バナー画像</label>
      <div className="relative w-full h-32 rounded-xl overflow-hidden bg-gray-100">
        {preview ? (
          <Image src={preview} alt="banner" fill className="object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-300 text-sm">
            未設定
          </div>
        )}
      </div>
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
          className="text-sm px-4 py-2 border rounded-lg hover:bg-gray-50 disabled:opacity-40 transition"
        >
          {uploading ? 'アップロード中...' : '画像を変更'}
        </button>
        <p className="text-xs text-gray-400">JPG・PNG・GIF（最大2MB）</p>
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />
    </div>
  )
}
