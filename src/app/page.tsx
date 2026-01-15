'use client'

import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Sparkles, BookOpen, Heart } from 'lucide-react'

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative min-h-screen h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: `url('/images/bharatnatyam-hero.jpg')`,
            }}
          />
          {/* JioHotstar-style gradient: Dark at bottom, fades to top */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/30" />
          {/* Subtle color tint */}
          <div className="absolute inset-0 bg-gradient-to-br from-classical-maroon/20 via-transparent to-classical-gold/10" />
          <div className="absolute inset-0 opacity-10" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23D4AF37' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }}></div>
        </div>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center text-warm-beige px-4 sm:px-6 max-w-5xl mx-auto"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, duration: 0.8, type: "spring", stiffness: 100 }}
            className="mb-6"
          >
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-elegant font-bold mb-2 drop-shadow-2xl leading-tight">
              Nrityangan Academy
            </h1>
            <div className="flex items-center justify-center space-x-2 mt-4">
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-2 h-2 bg-classical-gold rounded-full"
              />
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, delay: 0.2, repeat: Infinity }}
                className="w-2 h-2 bg-classical-gold rounded-full"
              />
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, delay: 0.4, repeat: Infinity }}
                className="w-2 h-2 bg-classical-gold rounded-full"
              />
            </div>
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-lg sm:text-xl md:text-2xl lg:text-3xl mb-8 text-light-gold max-w-3xl mx-auto font-light tracking-wide drop-shadow-lg px-4"
          >
            Experience the Grace and Beauty of Bharatanatyam
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center px-4"
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="w-full sm:w-auto">
              <Link
                href="/classes"
                className="w-full sm:w-auto bg-classical-gold text-classical-maroon px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold hover:bg-light-gold transition-all duration-300 flex items-center justify-center space-x-2 shadow-2xl hover:shadow-classical-gold/50 min-w-[200px]"
              >
                <span>Explore Classes</span>
                <ArrowRight size={20} />
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="w-full sm:w-auto">
              <Link
                href="/reviews-contact"
                className="w-full sm:w-auto bg-transparent border-2 border-classical-gold text-classical-gold px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold hover:bg-classical-gold hover:text-classical-maroon transition-all duration-300 backdrop-blur-sm shadow-xl min-w-[200px] text-center"
              >
                Contact Academy
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* What is Bharatanatyam Section */}
      <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-warm-beige via-light-gold/30 to-warm-beige">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10 md:mb-16"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-elegant font-bold text-classical-maroon mb-4">
              What is Bharatanatyam?
            </h2>
            <div className="w-20 md:w-24 h-1 bg-classical-gold mx-auto"></div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center mb-12 md:mb-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-base sm:text-lg text-gray-700 leading-relaxed mb-4 md:mb-6">
                Bharatanatyam is one of the oldest classical dance forms of India, originating from the temples of Tamil Nadu. 
                It is a highly expressive dance form that combines rhythm, melody, and storytelling through graceful movements, 
                intricate footwork, and emotive expressions.
              </p>
              <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                The dance form is characterized by its precise geometric movements, elaborate hand gestures (mudras), 
                and the ability to convey complex emotions and narratives through the dancer's expressions (abhinaya).
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-gradient-to-br from-classical-maroon via-deep-maroon to-temple-red text-warm-beige p-6 sm:p-8 rounded-xl shadow-2xl"
            >
              <h3 className="text-xl sm:text-2xl font-elegant font-semibold mb-4">Key Elements</h3>
              <ul className="space-y-3">
                <li className="flex items-start space-x-3">
                  <Sparkles className="text-classical-gold mt-1 flex-shrink-0" size={20} />
                  <span className="text-sm sm:text-base">Nritta - Pure dance movements</span>
                </li>
                <li className="flex items-start space-x-3">
                  <BookOpen className="text-classical-gold mt-1 flex-shrink-0" size={20} />
                  <span className="text-sm sm:text-base">Nritya - Expressive dance with meaning</span>
                </li>
                <li className="flex items-start space-x-3">
                  <Heart className="text-classical-gold mt-1 flex-shrink-0" size={20} />
                  <span className="text-sm sm:text-base">Natya - Dramatic element with storytelling</span>
                </li>
              </ul>
            </motion.div>
          </div>

          {/* Visual Elements Section */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8 mb-8 md:mb-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative h-48 sm:h-56 md:h-64 rounded-xl overflow-hidden shadow-xl group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-classical-maroon/90 to-temple-red/90 flex items-center justify-center">
                <div className="text-center text-warm-beige p-4 sm:p-6">
                  <div className="text-5xl sm:text-6xl mb-3 md:mb-4">🙏</div>
                  <h4 className="text-lg sm:text-xl font-elegant font-semibold mb-2">Mudras</h4>
                  <p className="text-xs sm:text-sm text-light-gold">Sacred hand gestures conveying meaning</p>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="relative h-48 sm:h-56 md:h-64 rounded-xl overflow-hidden shadow-xl group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-deep-maroon/90 to-classical-maroon/90 flex items-center justify-center">
                <div className="text-center text-warm-beige p-4 sm:p-6">
                  <div className="text-5xl sm:text-6xl mb-3 md:mb-4">💃</div>
                  <h4 className="text-lg sm:text-xl font-elegant font-semibold mb-2">Adavus</h4>
                  <p className="text-xs sm:text-sm text-light-gold">Basic dance units with rhythm</p>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative h-48 sm:h-56 md:h-64 rounded-xl overflow-hidden shadow-xl group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-temple-red/90 to-deep-maroon/90 flex items-center justify-center">
                <div className="text-center text-warm-beige p-4 sm:p-6">
                  <div className="text-5xl sm:text-6xl mb-3 md:mb-4">😊</div>
                  <h4 className="text-lg sm:text-xl font-elegant font-semibold mb-2">Abhinaya</h4>
                  <p className="text-xs sm:text-sm text-light-gold">Facial expressions and emotions</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* History & Origin Section */}
      <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-white via-warm-beige/20 to-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10 md:mb-16"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-elegant font-bold text-classical-maroon mb-4">
              History & Origin
            </h2>
            <div className="w-20 md:w-24 h-1 bg-classical-gold mx-auto"></div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <div className="prose prose-base sm:prose-lg mx-auto text-gray-700">
              <p className="text-base sm:text-lg leading-relaxed mb-4 md:mb-6">
                Bharatanatyam has its roots in the ancient temple traditions of South India, dating back over 2000 years. 
                Originally performed by Devadasis (temple dancers) as a form of worship and devotion, the dance form 
                was preserved and passed down through generations.
              </p>
              <p className="text-base sm:text-lg leading-relaxed mb-4 md:mb-6">
                The name "Bharatanatyam" is derived from three words: <strong>Bha</strong>va (expression), 
                <strong>Ra</strong>ga (melody), and <strong>Ta</strong>la (rhythm), representing the three essential 
                components of the dance form.
              </p>
              <p className="text-base sm:text-lg leading-relaxed">
                In the 20th century, Bharatanatyam underwent a renaissance, evolving from a temple art to a 
                respected classical performance art form, now practiced and performed worldwide.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Cultural Importance Section */}
      <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-warm-beige/30 via-light-gold/20 to-warm-beige/30">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10 md:mb-16"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-elegant font-bold text-classical-maroon mb-4">
              Cultural Importance
            </h2>
            <div className="w-20 md:w-24 h-1 bg-classical-gold mx-auto"></div>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
            {[
              {
                title: 'Spiritual Connection',
                description: 'Bharatanatyam serves as a bridge between the divine and the human, expressing devotion and spiritual stories through movement.',
              },
              {
                title: 'Cultural Heritage',
                description: 'As one of India\'s oldest dance forms, it preserves and celebrates the rich cultural traditions of South India.',
              },
              {
                title: 'Artistic Expression',
                description: 'The dance form allows dancers to express complex emotions, stories, and philosophical concepts through graceful movements.',
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white p-6 sm:p-8 rounded-lg shadow-lg card-hover"
              >
                <h3 className="text-xl sm:text-2xl font-elegant font-semibold text-classical-maroon mb-3 md:mb-4">
                  {item.title}
                </h3>
                <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Expressions Section */}
      <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-white via-warm-beige/20 to-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10 md:mb-16"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-elegant font-bold text-classical-maroon mb-4">
              Expressions in Bharatanatyam
            </h2>
            <div className="w-20 md:w-24 h-1 bg-classical-gold mx-auto"></div>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
            {[
              {
                title: 'Abhinaya',
                description: 'The art of expression through facial expressions, gestures, and body language to convey emotions and stories.',
              },
              {
                title: 'Mudras',
                description: 'Hand gestures that have specific meanings and are used to tell stories, represent objects, and express emotions.',
              },
              {
                title: 'Bhava',
                description: 'The emotional state or sentiment that the dancer conveys, creating a connection between the performer and audience.',
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-gradient-to-br from-classical-maroon to-deep-maroon text-warm-beige p-6 sm:p-8 rounded-lg shadow-xl"
              >
                <h3 className="text-xl sm:text-2xl font-elegant font-semibold mb-3 md:mb-4 text-classical-gold">
                  {item.title}
                </h3>
                <p className="leading-relaxed text-light-gold text-sm sm:text-base">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
