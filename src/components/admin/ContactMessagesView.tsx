'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { motion } from 'framer-motion'
import { Mail, Phone, MessageSquare } from 'lucide-react'
import toast from 'react-hot-toast'

export default function ContactMessagesView() {
  const [messages, setMessages] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    loadMessages()
  }, [])

  const loadMessages = async () => {
    try {
      const { data, error } = await supabase
        .from('contact_messages')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) throw error
      setMessages(data || [])
    } catch (error: any) {
      toast.error('Failed to load messages')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-elegant font-bold text-classical-maroon">
        Contact Messages
      </h1>

      {loading ? (
        <p className="text-center py-12 text-gray-500">Loading...</p>
      ) : messages.length > 0 ? (
        <div className="space-y-4">
          {messages.map((message, index) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="bg-white p-6 rounded-lg shadow-lg"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-semibold text-classical-maroon text-lg mb-2">
                    {message.name}
                  </h3>
                  <div className="space-y-1 text-sm text-gray-600">
                    <div className="flex items-center space-x-2">
                      <Mail size={16} />
                      <span>{message.email}</span>
                    </div>
                    {message.phone && (
                      <div className="flex items-center space-x-2">
                        <Phone size={16} />
                        <span>{message.phone}</span>
                      </div>
                    )}
                  </div>
                </div>
                <span className="text-sm text-gray-500">
                  {new Date(message.created_at).toLocaleDateString()}
                </span>
              </div>
              <div className="mt-4 pt-4 border-t border-gray-200">
                <div className="flex items-start space-x-2">
                  <MessageSquare size={20} className="text-classical-gold mt-1" />
                  <p className="text-gray-700 leading-relaxed flex-1">{message.message}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-white rounded-lg shadow-lg">
          <p className="text-gray-500">No messages yet.</p>
        </div>
      )}
    </div>
  )
}
