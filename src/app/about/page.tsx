'use client'

import { useState, useEffect } from 'react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { createClient } from '@/lib/supabase/client'
import { motion } from 'framer-motion'
import Image from 'next/image'

export default function AboutPage() {
  const [profile, setProfile] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    loadProfile()
  }, [])

  const loadProfile = async () => {
    try {
      const { data, error } = await supabase
        .from('teacher_profile')
        .select('*')
        .single()
      
      if (error && error.code !== 'PGRST116') {
        console.error('Error loading profile:', error)
        throw error
      }
      setProfile(data)
    } catch (error) {
      console.error('Error loading profile:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-warm-beige/50 via-white to-light-gold/30">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12 md:mb-16"
          >
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-elegant font-bold text-classical-maroon mb-4 px-4">
              About the Guru
            </h1>
            <div className="w-20 md:w-24 h-1 bg-classical-gold mx-auto"></div>
          </motion.div>

          {loading ? (
            <div className="text-center py-20">
              <p className="text-gray-500">Loading profile...</p>
            </div>
          ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-start">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              {profile?.profile_image_url ? (
                <motion.div 
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                  className="relative w-full h-[400px] sm:h-[500px] md:h-[600px] rounded-xl overflow-hidden shadow-2xl border-4 border-classical-gold/30"
                >
                  <Image
                    src={profile.profile_image_url}
                    alt={profile.name || 'Guru'}
                    fill
                    className="object-contain bg-gradient-to-br from-warm-beige to-light-gold"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </motion.div>
              ) : (
                <div className="w-full h-[400px] sm:h-[500px] md:h-[600px] bg-gradient-to-br from-classical-maroon via-deep-maroon to-temple-red rounded-xl flex items-center justify-center shadow-2xl border-4 border-classical-gold/30">
                  <span className="text-5xl sm:text-6xl text-warm-beige">👩‍🏫</span>
                </div>
              )}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="space-y-4 md:space-y-6"
            >
              <div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-elegant font-bold text-classical-maroon mb-3 md:mb-4">
                  {profile?.name || 'Teacher Name'}
                </h2>
                {profile?.years_of_experience && (
                  <p className="text-lg sm:text-xl text-classical-gold font-semibold mb-4 md:mb-6">
                    {profile.years_of_experience} Years of Experience
                  </p>
                )}
              </div>

              {profile?.bio && (
                <div className="prose prose-base sm:prose-lg max-w-none">
                  <p className="text-gray-700 leading-relaxed text-base sm:text-lg whitespace-pre-line">
                    {profile.bio}
                  </p>
                </div>
              )}

              {profile?.achievements && profile.achievements.length > 0 && (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="mt-6 md:mt-8"
                >
                  <h3 className="text-xl sm:text-2xl font-elegant font-semibold text-classical-maroon mb-3 md:mb-4">
                    Achievements
                  </h3>
                  <ul className="space-y-2 md:space-y-3">
                    {profile.achievements.map((achievement: string, index: number) => (
                      <motion.li 
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.6 + index * 0.1 }}
                        whileHover={{ x: 5 }}
                        className="flex items-start space-x-3"
                      >
                        <span className="text-classical-gold mt-1 text-lg sm:text-xl flex-shrink-0">✦</span>
                        <span className="text-gray-700 text-base sm:text-lg">{achievement}</span>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              )}

              {(profile?.email || profile?.phone) && (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 }}
                  className="mt-6 md:mt-8 p-4 sm:p-5 md:p-6 bg-gradient-to-br from-warm-beige to-light-gold rounded-xl border-2 border-classical-gold shadow-lg"
                >
                  <h3 className="text-lg sm:text-xl font-elegant font-semibold text-classical-maroon mb-3 md:mb-4">
                    Contact Information
                  </h3>
                  <div className="space-y-2 text-gray-700">
                    {profile.email && (
                      <p className="text-base sm:text-lg break-words">
                        <strong>Email:</strong> {profile.email}
                      </p>
                    )}
                    {profile.phone && (
                      <p className="text-base sm:text-lg">
                        <strong>Phone:</strong> {profile.phone}
                      </p>
                    )}
                  </div>
                </motion.div>
              )}

              {!profile && (
                <div className="text-center py-12 text-gray-500">
                  <p className="text-lg">Teacher profile information will be available soon.</p>
                </div>
              )}
            </motion.div>
          </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}
