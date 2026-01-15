'use client'

import { useState, useEffect } from 'react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { createClient } from '@/lib/supabase/client'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import BounceCards from '@/components/effects/BounceCards'
import { X } from 'lucide-react'

export default function GalleryPage() {
  const [gallery, setGallery] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedImage, setSelectedImage] = useState<number | null>(null)
  const [viewMode, setViewMode] = useState<'bounce' | 'grid'>('grid')
  const supabase = createClient()

  useEffect(() => {
    loadGallery()
  }, [])

  const loadGallery = async () => {
    try {
      const { data, error } = await supabase
        .from('gallery')
        .select('*')
        .order('created_at', { ascending: false})
      
      if (error) {
        console.error('Error loading gallery:', error)
        throw error
      }
      setGallery(data || [])
    } catch (error) {
      console.error('Error loading gallery:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleCardClick = (index: number) => {
    setSelectedImage(index)
  }

  const closeModal = () => {
    setSelectedImage(null)
  }

  const navigateImage = (direction: 'prev' | 'next') => {
    if (selectedImage === null) return
    
    if (direction === 'prev') {
      setSelectedImage(selectedImage > 0 ? selectedImage - 1 : gallery.length - 1)
    } else {
      setSelectedImage(selectedImage < gallery.length - 1 ? selectedImage + 1 : 0)
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-white via-warm-beige/30 to-light-gold/20">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12 md:mb-16"
          >
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-elegant font-bold text-classical-maroon mb-4 px-4">
              Gallery
            </h1>
            <div className="w-20 md:w-24 h-1 bg-classical-gold mx-auto mb-4 md:mb-6"></div>
            <p className="text-base sm:text-lg text-gray-700 max-w-2xl mx-auto px-4 mb-6">
              Capturing beautiful moments from our performances and classes
            </p>

            {gallery.length >= 3 && (
              <div className="flex justify-center gap-4 mt-6">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                    viewMode === 'grid'
                      ? 'bg-classical-maroon text-warm-beige'
                      : 'bg-white text-classical-maroon border-2 border-classical-maroon'
                  }`}
                >
                  Grid View
                </button>
                <button
                  onClick={() => setViewMode('bounce')}
                  className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                    viewMode === 'bounce'
                      ? 'bg-classical-maroon text-warm-beige'
                      : 'bg-white text-classical-maroon border-2 border-classical-maroon'
                  }`}
                >
                  Bounce View
                </button>
              </div>
            )}
          </motion.div>

          {loading ? (
            <div className="text-center py-20">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                className="inline-block"
              >
                <span className="text-6xl">🎨</span>
              </motion.div>
              <p className="text-gray-500 mt-4">Loading gallery...</p>
            </div>
          ) : gallery && gallery.length > 0 ? (
            <>
              {viewMode === 'bounce' && gallery.length >= 3 && typeof window !== 'undefined' ? (
                <div className="flex justify-center items-center min-h-[500px] mb-12">
                  <BounceCards
                    images={gallery.slice(0, 5).map(item => ({
                      url: item.image_url,
                      title: item.title || 'Gallery image',
                      description: item.description
                    }))}
                    containerWidth={window.innerWidth > 768 ? 800 : 400}
                    containerHeight={window.innerWidth > 768 ? 450 : 350}
                    onCardClick={handleCardClick}
                    enableHover={true}
                  />
                </div>
              ) : null}

              <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 ${viewMode === 'bounce' && gallery.length >= 3 ? 'mt-12' : ''}`}>
                {(viewMode === 'bounce' && gallery.length > 5 ? gallery.slice(5) : gallery).map((item, index) => {
                  const actualIndex = viewMode === 'bounce' && gallery.length > 5 ? index + 5 : index
                  return (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 30, scale: 0.9 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ 
                        duration: 0.5, 
                        delay: index * 0.1,
                        type: "spring",
                        stiffness: 100
                      }}
                      whileHover={{ y: -8, scale: 1.02 }}
                      onClick={() => setSelectedImage(actualIndex)}
                      className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 cursor-pointer"
                    >
                      <div className="relative h-48 sm:h-56 md:h-64 overflow-hidden">
                        <Image
                          src={item.image_url}
                          alt={item.title || 'Gallery image'}
                          fill
                          className="object-cover"
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                      </div>
                      
                      <div className="p-4 sm:p-5 md:p-6 bg-gradient-to-br from-white to-warm-beige/30">
                        <h3 className="font-elegant font-bold text-lg sm:text-xl text-classical-maroon mb-2">
                          {item.title}
                        </h3>
                        {item.description && (
                          <p className="text-gray-700 leading-relaxed text-sm">
                            {item.description}
                          </p>
                        )}
                        <div className="mt-3 md:mt-4 flex items-center space-x-2">
                          <div className="w-8 h-0.5 bg-classical-gold"></div>
                          <span className="text-classical-gold text-xs">✦</span>
                        </div>
                      </div>
                    </motion.div>
                  )
                })}
              </div>
            </>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="text-center py-20"
            >
              <p className="text-xl text-gray-500">Gallery images will be added soon.</p>
            </motion.div>
          )}
        </div>
      </main>

      <AnimatePresence>
        {selectedImage !== null && gallery[selectedImage] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          >
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 text-white hover:text-classical-gold transition-colors z-10"
            >
              <X size={32} />
            </button>

            {gallery.length > 1 && (
              <>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    navigateImage('prev')
                  }}
                  className="absolute left-4 text-white hover:text-classical-gold transition-colors text-4xl font-bold"
                >
                  ‹
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    navigateImage('next')
                  }}
                  className="absolute right-4 text-white hover:text-classical-gold transition-colors text-4xl font-bold"
                >
                  ›
                </button>
              </>
            )}

            <motion.div
              initial={{ scale: 0.8, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 50 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-5xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl"
            >
              <div className="relative w-full h-[60vh] md:h-[70vh]">
                <Image
                  src={gallery[selectedImage].image_url}
                  alt={gallery[selectedImage].title || 'Gallery image'}
                  fill
                  className="object-contain"
                  sizes="100vw"
                />
              </div>
              <div className="p-6 bg-gradient-to-br from-warm-beige to-light-gold">
                <h2 className="text-2xl md:text-3xl font-elegant font-bold text-classical-maroon mb-3">
                  {gallery[selectedImage].title}
                </h2>
                {gallery[selectedImage].description && (
                  <p className="text-gray-700 leading-relaxed text-base md:text-lg">
                    {gallery[selectedImage].description}
                  </p>
                )}
                <div className="mt-4 flex items-center justify-between text-sm text-gray-600">
                  <span>Image {selectedImage + 1} of {gallery.length}</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-12 h-0.5 bg-classical-gold"></div>
                    <span className="text-classical-gold">✦</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  )
}
