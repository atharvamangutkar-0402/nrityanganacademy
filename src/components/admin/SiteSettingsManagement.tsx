'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { motion } from 'framer-motion'
import { Save, Instagram, Mail, Phone, MapPin } from 'lucide-react'
import toast from 'react-hot-toast'

export default function SiteSettingsManagement() {
  const [settings, setSettings] = useState({
    instagram_url: '',
    email: '',
    phone: '',
    address: ''
  })
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const supabase = createClient()

  useEffect(() => {
    loadSettings()
  }, [])

  const loadSettings = async () => {
    try {
      const { data, error } = await supabase
        .from('site_settings')
        .select('*')
        .single()

      if (error && error.code !== 'PGRST116') {
        throw error
      }

      if (data) {
        setSettings({
          instagram_url: data.instagram_url || '',
          email: data.email || '',
          phone: data.phone || '',
          address: data.address || ''
        })
      }
    } catch (error: any) {
      console.error('Error loading settings:', error)
      toast.error('Failed to load settings')
    } finally {
      setLoading(false)
    }
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)

    try {
      // Check if settings exist
      const { data: existing } = await supabase
        .from('site_settings')
        .select('id')
        .single()

      if (existing) {
        // Update existing
        const { error } = await supabase
          .from('site_settings')
          .update({
            ...settings,
            updated_at: new Date().toISOString()
          })
          .eq('id', existing.id)

        if (error) throw error
      } else {
        // Insert new
        const { error } = await supabase
          .from('site_settings')
          .insert([settings])

        if (error) throw error
      }

      toast.success('Settings saved successfully!')
    } catch (error: any) {
      console.error('Error saving settings:', error)
      toast.error('Failed to save settings')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <p className="text-gray-500">Loading settings...</p>
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <h1 className="text-2xl sm:text-3xl font-elegant font-bold text-classical-maroon">
        Site Settings
      </h1>

      <div className="bg-white rounded-lg shadow-lg p-6 sm:p-8">
        <h2 className="text-xl font-elegant font-semibold text-classical-maroon mb-6">
          Footer & Contact Information
        </h2>

        <form onSubmit={handleSave} className="space-y-6">
          <div>
            <label className="flex items-center space-x-2 text-gray-700 font-semibold mb-2">
              <Instagram size={20} className="text-classical-gold" />
              <span>Instagram URL</span>
            </label>
            <input
              type="url"
              value={settings.instagram_url}
              onChange={(e) => setSettings({ ...settings, instagram_url: e.target.value })}
              placeholder="https://instagram.com/yourusername"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-classical-gold focus:border-transparent"
            />
            <p className="text-sm text-gray-500 mt-1">
              This will be displayed in the footer
            </p>
          </div>

          <div>
            <label className="flex items-center space-x-2 text-gray-700 font-semibold mb-2">
              <Mail size={20} className="text-classical-gold" />
              <span>Email</span>
            </label>
            <input
              type="email"
              value={settings.email}
              onChange={(e) => setSettings({ ...settings, email: e.target.value })}
              placeholder="info@nrityangan.com"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-classical-gold focus:border-transparent"
              required
            />
          </div>

          <div>
            <label className="flex items-center space-x-2 text-gray-700 font-semibold mb-2">
              <Phone size={20} className="text-classical-gold" />
              <span>Phone</span>
            </label>
            <input
              type="tel"
              value={settings.phone}
              onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
              placeholder="+91 98765 43210"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-classical-gold focus:border-transparent"
              required
            />
          </div>

          <div>
            <label className="flex items-center space-x-2 text-gray-700 font-semibold mb-2">
              <MapPin size={20} className="text-classical-gold" />
              <span>Address</span>
            </label>
            <textarea
              value={settings.address}
              onChange={(e) => setSettings({ ...settings, address: e.target.value })}
              placeholder="Nrityangan Academy, Kolhapur, Maharashtra, India"
              rows={3}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-classical-gold focus:border-transparent"
              required
            />
          </div>

          <motion.button
            type="submit"
            disabled={saving}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full bg-classical-maroon text-warm-beige px-6 py-3 rounded-lg font-semibold hover:bg-deep-maroon transition-colors flex items-center justify-center space-x-2 disabled:opacity-50"
          >
            <Save size={20} />
            <span>{saving ? 'Saving...' : 'Save Settings'}</span>
          </motion.button>
        </form>
      </div>
    </motion.div>
  )
}
