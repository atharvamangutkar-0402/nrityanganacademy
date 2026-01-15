'use client'

import { useState, useEffect } from 'react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { motion } from 'framer-motion'
import { createClient } from '@/lib/supabase/client'
import { Star, Send, Mail, Phone, MapPin } from 'lucide-react'
import toast from 'react-hot-toast'

export default function ReviewsContactPage() {
  const [reviews, setReviews] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [reviewForm, setReviewForm] = useState({ name: '', rating: 5, review_text: '' })
  const [contactForm, setContactForm] = useState({ name: '', email: '', phone: '', message: '' })
  const [submitting, setSubmitting] = useState(false)

  const supabase = createClient()

  useEffect(() => {
    loadReviews()
  }, [])

  const loadReviews = async () => {
    try {
      const { data, error } = await supabase
        .from('reviews')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(10)

      if (error) throw error
      setReviews(data || [])
    } catch (error: any) {
      toast.error('Failed to load reviews')
    } finally {
      setLoading(false)
    }
  }

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!reviewForm.name || !reviewForm.review_text) {
      toast.error('Please fill in all required fields')
      return
    }

    setSubmitting(true)
    try {
      const { error } = await supabase
        .from('reviews')
        .insert([reviewForm])

      if (error) throw error
      toast.success('Review submitted successfully!')
      setReviewForm({ name: '', rating: 5, review_text: '' })
      loadReviews()
    } catch (error: any) {
      toast.error('Failed to submit review')
    } finally {
      setSubmitting(false)
    }
  }

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!contactForm.name || !contactForm.email || !contactForm.message) {
      toast.error('Please fill in all required fields')
      return
    }

    setSubmitting(true)
    try {
      const { error } = await supabase
        .from('contact_messages')
        .insert([contactForm])

      if (error) throw error
      toast.success('Message sent successfully!')
      setContactForm({ name: '', email: '', phone: '', message: '' })
    } catch (error: any) {
      toast.error('Failed to send message')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-light-gold/20 via-warm-beige/40 to-white">
        <div className="max-w-7xl mx-auto">
          {/* Reviews Section */}
          <section className="mb-12 sm:mb-16 md:mb-20">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-8 md:mb-12"
            >
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-elegant font-bold text-classical-maroon mb-4 px-4">
                Reviews
              </h1>
              <div className="w-20 md:w-24 h-1 bg-classical-gold mx-auto"></div>
            </motion.div>

            {/* Review Form */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white rounded-xl shadow-xl p-6 sm:p-8 mb-8 md:mb-12 max-w-2xl mx-auto border border-classical-gold/20"
            >
              <h2 className="text-xl sm:text-2xl font-elegant font-semibold text-classical-maroon mb-4 md:mb-6">
                Share Your Experience
              </h2>
              <form onSubmit={handleReviewSubmit} className="space-y-4 md:space-y-6">
                <div>
                  <label className="block text-gray-700 font-semibold mb-2 text-sm sm:text-base">Your Name</label>
                  <input
                    type="text"
                    value={reviewForm.name}
                    onChange={(e) => setReviewForm({ ...reviewForm, name: e.target.value })}
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-classical-gold focus:border-transparent transition-all text-sm sm:text-base"
                    required
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-2 text-sm sm:text-base">Rating</label>
                  <div className="flex space-x-1 sm:space-x-2">
                    {[1, 2, 3, 4, 5].map((rating) => (
                      <motion.button
                        key={rating}
                        type="button"
                        onClick={() => setReviewForm({ ...reviewForm, rating })}
                        whileHover={{ scale: 1.2 }}
                        whileTap={{ scale: 0.9 }}
                        className={`p-2 rounded transition-colors ${
                          reviewForm.rating >= rating
                            ? 'text-classical-gold'
                            : 'text-gray-300 hover:text-gray-400'
                        }`}
                      >
                        <Star className="sm:w-7 sm:h-7" size={24} fill={reviewForm.rating >= rating ? 'currentColor' : 'none'} />
                      </motion.button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-2 text-sm sm:text-base">Your Review</label>
                  <textarea
                    value={reviewForm.review_text}
                    onChange={(e) => setReviewForm({ ...reviewForm, review_text: e.target.value })}
                    rows={4}
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-classical-gold focus:border-transparent transition-all text-sm sm:text-base"
                    required
                  />
                </div>
                <motion.button
                  type="submit"
                  disabled={submitting}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-classical-maroon text-warm-beige px-4 sm:px-6 py-2.5 sm:py-3 rounded-lg font-semibold hover:bg-deep-maroon transition-colors flex items-center justify-center space-x-2 disabled:opacity-50 shadow-lg text-sm sm:text-base"
                >
                  <Send className="sm:w-5 sm:h-5" size={18} />
                  <span>{submitting ? 'Submitting...' : 'Submit Review'}</span>
                </motion.button>
              </form>
            </motion.div>

            {/* Reviews List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {loading ? (
                <div className="col-span-full text-center py-12">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="inline-block"
                  >
                    <Star size={32} className="text-classical-gold" />
                  </motion.div>
                  <p className="text-gray-500 mt-4">Loading reviews...</p>
                </div>
              ) : reviews.length > 0 ? (
                reviews.map((review, index) => (
                  <motion.div
                    key={review.id}
                    initial={{ opacity: 0, y: 30, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ 
                      duration: 0.5, 
                      delay: index * 0.1,
                      type: "spring",
                      stiffness: 100
                    }}
                    whileHover={{ y: -8, scale: 1.02 }}
                    className="bg-white rounded-xl shadow-lg p-4 sm:p-5 md:p-6 hover:shadow-2xl transition-all duration-500"
                  >
                    <div className="flex items-center space-x-1 mb-2 md:mb-3">
                      {[1, 2, 3, 4, 5].map((rating) => (
                        <motion.div
                          key={rating}
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: index * 0.1 + rating * 0.05 }}
                        >
                          <Star
                            size={16}
                            className={`sm:w-[18px] sm:h-[18px] ${rating <= review.rating ? 'text-classical-gold fill-current' : 'text-gray-300'}`}
                          />
                        </motion.div>
                      ))}
                    </div>
                    <h3 className="font-semibold text-classical-maroon mb-2 text-base sm:text-lg">{review.name}</h3>
                    <p className="text-gray-700 leading-relaxed text-sm sm:text-base">{review.review_text}</p>
                    <p className="text-xs sm:text-sm text-gray-500 mt-3 md:mt-4">
                      {new Date(review.created_at).toLocaleDateString('en-US', { 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                      })}
                    </p>
                  </motion.div>
                ))
              ) : (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="col-span-full text-center py-12"
                >
                  <p className="text-gray-500">No reviews yet. Be the first to share your experience!</p>
                </motion.div>
              )}
            </div>
          </section>

          {/* Contact Section */}
          <section>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-8 md:mb-12"
            >
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-elegant font-bold text-classical-maroon mb-4 px-4">
                Contact Us
              </h1>
              <div className="w-20 md:w-24 h-1 bg-classical-gold mx-auto"></div>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="space-y-4 md:space-y-6"
              >
                <div className="bg-white rounded-lg shadow-lg p-6 sm:p-8">
                  <h2 className="text-xl sm:text-2xl font-elegant font-semibold text-classical-maroon mb-4 md:mb-6">
                    Get in Touch
                  </h2>
                  <div className="space-y-3 md:space-y-4">
                    <div className="flex items-start space-x-3 md:space-x-4">
                      <Mail className="text-classical-gold mt-1 flex-shrink-0" size={20} />
                      <div>
                        <p className="font-semibold text-classical-maroon text-sm sm:text-base">Email</p>
                        <p className="text-gray-700 text-sm sm:text-base break-words">info@nrityangan.com</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3 md:space-x-4">
                      <Phone className="text-classical-gold mt-1 flex-shrink-0" size={20} />
                      <div>
                        <p className="font-semibold text-classical-maroon text-sm sm:text-base">Phone</p>
                        <p className="text-gray-700 text-sm sm:text-base">+91 98765 43210</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3 md:space-x-4">
                      <MapPin className="text-classical-gold mt-1 flex-shrink-0" size={20} />
                      <div>
                        <p className="font-semibold text-classical-maroon text-sm sm:text-base">Address</p>
                        <p className="text-gray-700 text-sm sm:text-base">
                          Nrityangan Academy<br />
                          Kolhapur, Maharashtra, India
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="bg-white rounded-lg shadow-lg p-6 sm:p-8"
              >
                <h2 className="text-xl sm:text-2xl font-elegant font-semibold text-classical-maroon mb-4 md:mb-6">
                  Send us a Message
                </h2>
                <form onSubmit={handleContactSubmit} className="space-y-3 md:space-y-4">
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2 text-sm sm:text-base">Name</label>
                    <input
                      type="text"
                      value={contactForm.name}
                      onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                      className="w-full px-3 sm:px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-classical-gold focus:border-transparent text-sm sm:text-base"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2 text-sm sm:text-base">Email</label>
                    <input
                      type="email"
                      value={contactForm.email}
                      onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                      className="w-full px-3 sm:px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-classical-gold focus:border-transparent text-sm sm:text-base"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2 text-sm sm:text-base">Phone (Optional)</label>
                    <input
                      type="tel"
                      value={contactForm.phone}
                      onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                      className="w-full px-3 sm:px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-classical-gold focus:border-transparent text-sm sm:text-base"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2 text-sm sm:text-base">Message</label>
                    <textarea
                      value={contactForm.message}
                      onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                      rows={5}
                      className="w-full px-3 sm:px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-classical-gold focus:border-transparent text-sm sm:text-base"
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full bg-classical-maroon text-warm-beige px-4 sm:px-6 py-2.5 sm:py-3 rounded-lg font-semibold hover:bg-deep-maroon transition-colors flex items-center justify-center space-x-2 disabled:opacity-50 text-sm sm:text-base"
                  >
                    <Send className="sm:w-5 sm:h-5" size={18} />
                    <span>{submitting ? 'Sending...' : 'Send Message'}</span>
                  </button>
                </form>
              </motion.div>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  )
}
