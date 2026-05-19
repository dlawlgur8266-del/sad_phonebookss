'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabase'
import { Contact } from '@/types/contact'

interface Props {
  contacts: Contact[]
  onChanged: () => void
}

export default function ContactTable({ contacts, onChanged }: Props) {
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editName, setEditName] = useState('')
  const [editPhone, setEditPhone] = useState('')
  const [loadingId, setLoadingId] = useState<string | null>(null)

  function startEdit(contact: Contact) {
    setEditingId(contact.id)
    setEditName(contact.name)
    setEditPhone(contact.phone)
  }

  function cancelEdit() {
    setEditingId(null)
  }

  async function saveEdit(id: string) {
    if (!editName.trim() || !editPhone.trim()) return
    setLoadingId(id)
    const { error } = await supabase
      .from('contacts')
      .update({ name: editName.trim(), phone: editPhone.trim() })
      .eq('id', id)
    setLoadingId(null)
    if (!error) {
      setEditingId(null)
      onChanged()
    }
  }

  async function deleteContact(id: string) {
    if (!window.confirm('정말 삭제하시겠습니까?')) return
    setLoadingId(id)
    const { error } = await supabase.from('contacts').delete().eq('id', id)
    setLoadingId(null)
    if (!error) onChanged()
  }

  if (contacts.length === 0) {
    return <p className="text-gray-400 text-center py-10">저장된 연락처가 없습니다.</p>
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-gray-200 text-gray-500 text-sm">
            <th className="py-2 pr-4 font-medium">이름</th>
            <th className="py-2 pr-4 font-medium">전화번호</th>
            <th className="py-2 font-medium text-right">작업</th>
          </tr>
        </thead>
        <tbody>
          {contacts.map((contact) => (
            <tr key={contact.id} className="border-b border-gray-100 hover:bg-gray-50">
              {editingId === contact.id ? (
                <>
                  <td className="py-2 pr-4">
                    <input
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      className="border border-gray-300 rounded px-2 py-1 w-full focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />
                  </td>
                  <td className="py-2 pr-4">
                    <input
                      value={editPhone}
                      onChange={(e) => setEditPhone(e.target.value)}
                      className="border border-gray-300 rounded px-2 py-1 w-full focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />
                  </td>
                  <td className="py-2 text-right whitespace-nowrap">
                    <button
                      onClick={() => saveEdit(contact.id)}
                      disabled={loadingId === contact.id}
                      className="text-sm bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded mr-1 disabled:opacity-50"
                    >
                      저장
                    </button>
                    <button
                      onClick={cancelEdit}
                      className="text-sm bg-gray-200 hover:bg-gray-300 text-gray-700 px-3 py-1 rounded"
                    >
                      취소
                    </button>
                  </td>
                </>
              ) : (
                <>
                  <td className="py-2 pr-4">{contact.name}</td>
                  <td className="py-2 pr-4">{contact.phone}</td>
                  <td className="py-2 text-right whitespace-nowrap">
                    <button
                      onClick={() => startEdit(contact)}
                      className="text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1 rounded mr-1"
                    >
                      수정
                    </button>
                    <button
                      onClick={() => deleteContact(contact.id)}
                      disabled={loadingId === contact.id}
                      className="text-sm bg-red-100 hover:bg-red-200 text-red-600 px-3 py-1 rounded disabled:opacity-50"
                    >
                      삭제
                    </button>
                  </td>
                </>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
