'use client'

import { useState, useEffect } from 'react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { createClient } from '@/lib/supabase/client'
import { motion } from 'framer-motion'
import { Calendar, Clock, Users, Video, MapPin } from 'lucide-react'
import Link from 'next/link'

export default function ClassesPage() {
  const [classes, setClasses] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    loadClasses()
  }, [])

  const loadClasses = async () => {
    try {
      const { data, error } = await supabase
        .from('classes')
        .select('*')
        .order('created_at', { ascending: false })
      
      if (error) {
        console.error('Error loading classes:', error)
        throw error
      }
      setClasses(data || [])
    } catch (error) {
      console.error('Error loading classes:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-warm-beige via-light-gold/20 to-warm-beige">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12 md:mb-16"
          >
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-elegant font-bold text-classical-maroon mb-4 px-4">
              Our Classes
            </h1>
            <div className="w-20 md:w-24 h-1 bg-classical-gold mx-auto mb-4 md:mb-6"></div>
            <p className="text-base sm:text-lg text-gray-700 max-w-2xl mx-auto px-4">
              Explore our range of Bharatanatyam classes designed for all skill levels
            </p>
          </motion.div>

          {loading ? (
            <div className="text-center py-20">
              <p className="text-gray-500">Loading classes...</p>
            </div>
          ) : classes && classes.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {classes.map((classItem, index) => (
                <motion.div
                  key={classItem.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ 
                    duration: 0.6, 
                    delay: index * 0.1,
                    type: "spring",
                    stiffness: 80
                  }}
                  whileHover={{ y: -10, scale: 1.02 }}
                  className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500"
                >
                  <div className="bg-gradient-to-br from-classical-maroon via-deep-maroon to-temple-red p-5 sm:p-6 text-warm-beige relative overflow-hidden">
                    <motion.div
                      animate={{ 
                        scale: [1, 1.2, 1],
                        rotate: [0, 90, 0]
                      }}
                      transition={{ 
                        duration: 20, 
                        repeat: Infinity,
                        ease: "linear"
                      }}
                      className="absolute -right-8 -top-8 w-32 h-32 bg-classical-gold/10 rounded-full"
                    />
                    <h2 className="text-xl sm:text-2xl font-elegant font-bold mb-2 relative z-10">{classItem.name}</h2>
                    {classItem.age_group && (
                      <p className="text-light-gold flex items-center space-x-2 relative z-10 text-sm sm:text-base">
                        <Users className="sm:w-[18px] sm:h-[18px]" size={16} />
                        <span>{classItem.age_group}</span>
                      </p>
                    )}
                  </div>
                  
                  <div className="p-5 sm:p-6 space-y-3 sm:space-y-4">
                    {classItem.description && (
                      <p className="text-gray-700 leading-relaxed text-sm sm:text-base">{classItem.description}</p>
                    )}
                    
                    <div className="space-y-2 sm:space-y-3">
                      <motion.div 
                        whileHover={{ x: 5 }}
                        className="flex items-start space-x-2 sm:space-x-3"
                      >
                        <Clock className="text-classical-gold mt-1 flex-shrink-0 sm:w-5 sm:h-5" size={18} />
                        <div>
                          <p className="font-semibold text-classical-maroon text-sm sm:text-base">Timings</p>
                          <p className="text-gray-700 text-sm sm:text-base">{classItem.batch_timings}</p>
                        </div>
                      </motion.div>
                      
                      {classItem.days && classItem.days.length > 0 && (
                        <motion.div 
                          whileHover={{ x: 5 }}
                          className="flex items-start space-x-2 sm:space-x-3"
                        >
                          <Calendar className="text-classical-gold mt-1 flex-shrink-0 sm:w-5 sm:h-5" size={18} />
                          <div>
                            <p className="font-semibold text-classical-maroon text-sm sm:text-base">Days</p>
                            <p className="text-gray-700 text-sm sm:text-base">{classItem.days.join(', ')}</p>
                          </div>
                        </motion.div>
                      )}
                      
                      <motion.div 
                        whileHover={{ x: 5 }}
                        className="flex items-start space-x-2 sm:space-x-3"
                      >
                        {classItem.mode === 'online' ? (
                          <Video className="text-classical-gold mt-1 flex-shrink-0 sm:w-5 sm:h-5" size={18} />
                        ) : (
                          <MapPin className="text-classical-gold mt-1 flex-shrink-0 sm:w-5 sm:h-5" size={18} />
                        )}
                        <div>
                          <p className="font-semibold text-classical-maroon text-sm sm:text-base">Mode</p>
                          <p className="text-gray-700 capitalize text-sm sm:text-base">{classItem.mode}</p>
                        </div>
                      </motion.div>
                    </div>

                    {/* Action Buttons */}
                    {classItem.meet_link ? (
                      <div className="pt-3 sm:pt-4 border-t border-gray-200">
                        {/* Join Class Button - Opens Google Meet Link */}
                        <motion.a
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          href={classItem.meet_link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full bg-gradient-to-r from-classical-gold to-light-gold text-classical-maroon px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg font-semibold hover:from-light-gold hover:to-classical-gold transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl text-sm sm:text-base"
                        >
                          <Video className="sm:w-[18px] sm:h-[18px]" size={16} />
                          <span>Join Class</span>
                        </motion.a>
                      </div>
                    ) : (
                      <div className="pt-3 sm:pt-4 border-t border-gray-200">
                        <Link
                          href="/reviews-contact"
                          className="w-full bg-gradient-to-r from-classical-gold to-light-gold text-classical-maroon px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg font-semibold hover:from-light-gold hover:to-classical-gold transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl text-sm sm:text-base inline-block"
                        >
                          <Users className="sm:w-[18px] sm:h-[18px]" size={16} />
                          <span>Contact to Join</span>
                        </Link>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="text-center py-20"
            >
              <p className="text-xl text-gray-500 mb-6">No classes available at the moment.</p>
              <Link
                href="/reviews-contact"
                className="inline-block bg-classical-maroon text-warm-beige px-6 py-3 rounded-lg hover:bg-deep-maroon transition-colors"
              >
                Contact us for more information
              </Link>
            </motion.div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}
