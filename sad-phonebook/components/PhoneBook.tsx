'use client'

import { useEffect, useState, useCallback } from 'react'
import { supabase } from '@/lib/supabase'
import { Contact } from '@/types/contact'
import ContactForm from '@/components/ContactForm'
import ContactTable from '@/components/ContactTable'

export default function PhoneBook() {
  const [contacts, setContacts] = useState<Contact[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const fetchContacts = useCallback(async () => {
    setLoading(true)
    const { data, error: dbError } = await supabase
      .from('contacts')
      .select('*')
      .order('created_at', { ascending: false })
    setLoading(false)
    if (dbError) {
      setError('데이터를 불러오지 못했습니다: ' + dbError.message)
      return
    }
    setContacts(data ?? [])
  }, [])

  useEffect(() => {
    fetchContacts()
  }, [fetchContacts])

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="max-w-2xl mx-auto px-4 py-10">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">전화번호부</h1>
        <ContactForm onAdded={fetchContacts} />
        {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
        {loading ? (
          <p className="text-gray-400 text-center py-10">불러오는 중...</p>
        ) : (
          <ContactTable contacts={contacts} onChanged={fetchContacts} />
        )}
      </div>
    </main>
  )
}
