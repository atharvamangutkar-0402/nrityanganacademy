'use client'

import Link from 'next/link'
import { Instagram, Mail, Phone, MapPin } from 'lucide-react'
import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'

export default function Footer() {
  const [settings, setSettings] = useState({
    instagram_url: 'https://instagram.com/nrityangan',
    email: 'info@nrityangan.com',
    phone: '+91 98765 43210',
    address: 'Nrityangan Academy, Kolhapur'
  })

  useEffect(() => {
    const loadSettings = async () => {
      const supabase = createClient()
      const { data } = await supabase
        .from('site_settings')
        .select('*')
        .single()

      if (data) {
        setSettings({
          instagram_url: data.instagram_url || settings.instagram_url,
          email: data.email || settings.email,
          phone: data.phone || settings.phone,
          address: data.address || settings.address
        })
      }
    }
    loadSettings()
  }, [])

  return (
    <footer className="bg-gradient-to-br from-classical-maroon via-deep-maroon to-temple-red text-warm-beige mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 md:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-xl sm:text-2xl font-elegant font-bold mb-3 md:mb-4 text-classical-gold">Nrityangan Academy</h3>
            <p className="text-light-gold leading-relaxed text-sm sm:text-base">
              Preserving and promoting the ancient art of Bharatanatyam through dedicated teaching and practice.
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h4 className="text-lg sm:text-xl font-elegant font-semibold mb-3 md:mb-4 text-classical-gold">Quick Links</h4>
            <ul className="space-y-1.5 sm:space-y-2">
              {[
                { href: '/', label: 'Home' },
                { href: '/about', label: 'Guru' },
                { href: '/classes', label: 'Classes' },
                { href: '/gallery', label: 'Gallery' },
                { href: '/reviews-contact', label: 'Contact' },
              ].map((link) => (
                <motion.li key={link.href} whileHover={{ x: 5 }}>
                  <Link href={link.href} className="hover:text-classical-gold transition-colors text-sm sm:text-base">
                    {link.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4 className="text-lg sm:text-xl font-elegant font-semibold mb-3 md:mb-4 text-classical-gold">Connect With Us</h4>
            <div className="flex space-x-3 sm:space-x-4 mb-4 sm:mb-6">
              {settings.instagram_url && (
                <motion.a 
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  href={settings.instagram_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-classical-gold transition-colors" 
                  aria-label="Instagram"
                >
                  <Instagram className="sm:w-6 sm:h-6" size={20} />
                </motion.a>
              )}
            </div>
            <div className="space-y-2 sm:space-y-3 text-light-gold text-sm sm:text-base">
              <motion.div 
                whileHover={{ x: 5 }}
                className="flex items-center space-x-2"
              >
                <Mail className="flex-shrink-0 sm:w-[18px] sm:h-[18px]" size={16} />
                <span className="break-words">{settings.email}</span>
              </motion.div>
              <motion.div 
                whileHover={{ x: 5 }}
                className="flex items-center space-x-2"
              >
                <Phone className="flex-shrink-0 sm:w-[18px] sm:h-[18px]" size={16} />
                <span>{settings.phone}</span>
              </motion.div>
              <motion.div 
                whileHover={{ x: 5 }}
                className="flex items-start space-x-2"
              >
                <MapPin className="flex-shrink-0 mt-1 sm:w-[18px] sm:h-[18px]" size={16} />
                <span>{settings.address}</span>
              </motion.div>
            </div>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="border-t border-classical-gold/20 mt-6 sm:mt-8 pt-6 sm:pt-8 text-center text-light-gold text-xs sm:text-sm"
        >
          <p>&copy; {new Date().getFullYear()} Nrityangan Academy. All rights reserved.</p>
        </motion.div>
      </div>
    </footer>
  )
}
