'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabase'

interface Props {
  onAdded: () => void
}

export default function ContactForm({ onAdded }: Props) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!name.trim() || !phone.trim()) {
      setError('이름과 전화번호를 모두 입력해주세요.')
      return
    }
    setError('')
    setLoading(true)
    const { error: dbError } = await supabase
      .from('contacts')
      .insert({ name: name.trim(), phone: phone.trim() })
    setLoading(false)
    if (dbError) {
      setError('저장에 실패했습니다: ' + dbError.message)
      return
    }
    setName('')
    setPhone('')
    onAdded()
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2 mb-6">
      <input
        type="text"
        placeholder="이름"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="border border-gray-300 rounded px-3 py-2 flex-1 focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      <input
        type="text"
        placeholder="전화번호"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        className="border border-gray-300 rounded px-3 py-2 flex-1 focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      <button
        type="submit"
        disabled={loading}
        className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50"
      >
        {loading ? '저장 중...' : '추가'}
      </button>
      {error && <p className="text-red-500 text-sm w-full">{error}</p>}
    </form>
  )
}
