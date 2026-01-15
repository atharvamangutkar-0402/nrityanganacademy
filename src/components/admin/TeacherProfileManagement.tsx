'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { motion } from 'framer-motion'
import { Save } from 'lucide-react'
import Image from 'next/image'
import toast from 'react-hot-toast'

export default function TeacherProfileManagement() {
  const [profile, setProfile] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [formData, setFormData] = useState({
    name: '',
    bio: '',
    years_of_experience: '',
    achievements: [] as string[],
    email: '',
    phone: '',
    profile_image: null as File | null,
  })
  const [newAchievement, setNewAchievement] = useState('')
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

      if (error && error.code !== 'PGRST116') throw error

      if (data) {
        setProfile(data)
        setFormData({
          name: data.name || '',
          bio: data.bio || '',
          years_of_experience: data.years_of_experience?.toString() || '',
          achievements: data.achievements || [],
          email: data.email || '',
          phone: data.phone || '',
          profile_image: null,
        })
      }
    } catch (error: any) {
      toast.error('Failed to load profile')
    } finally {
      setLoading(false)
    }
  }

  const handleImageUpload = async (file: File) => {
    const fileExt = file.name.split('.').pop()
    const fileName = `profile-${Math.random()}.${fileExt}`
    const filePath = `profile/${fileName}`

    const { error: uploadError } = await supabase.storage
      .from('images')
      .upload(filePath, file, { upsert: true })

    if (uploadError) throw uploadError

    const { data } = supabase.storage
      .from('images')
      .getPublicUrl(filePath)

    return data.publicUrl
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.name) {
      toast.error('Name is required')
      return
    }

    try {
      let imageUrl = profile?.profile_image_url

      if (formData.profile_image) {
        imageUrl = await handleImageUpload(formData.profile_image)
      }

      const profileData: any = {
        name: formData.name,
        bio: formData.bio,
        years_of_experience: formData.years_of_experience ? parseInt(formData.years_of_experience) : null,
        achievements: formData.achievements,
        email: formData.email,
        phone: formData.phone,
        profile_image_url: imageUrl,
      }

      if (profile) {
        const { error } = await supabase
          .from('teacher_profile')
          .update(profileData)
          .eq('id', profile.id)

        if (error) throw error
        toast.success('Profile updated!')
      } else {
        const { error } = await supabase
          .from('teacher_profile')
          .insert([profileData])

        if (error) throw error
        toast.success('Profile created!')
      }

      loadProfile()
    } catch (error: any) {
      toast.error(error.message || 'Operation failed')
    }
  }

  const addAchievement = () => {
    if (newAchievement.trim()) {
      setFormData({
        ...formData,
        achievements: [...formData.achievements, newAchievement.trim()]
      })
      setNewAchievement('')
    }
  }

  const removeAchievement = (index: number) => {
    setFormData({
      ...formData,
      achievements: formData.achievements.filter((_, i) => i !== index)
    })
  }

  if (loading) {
    return <p className="text-center py-12 text-gray-500">Loading...</p>
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-elegant font-bold text-classical-maroon">
        Teacher Profile
      </h1>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white p-6 rounded-lg shadow-lg"
      >
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-gray-700 font-semibold mb-2">Name *</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-classical-gold"
                required
              />
            </div>
            <div>
              <label className="block text-gray-700 font-semibold mb-2">Years of Experience</label>
              <input
                type="number"
                value={formData.years_of_experience}
                onChange={(e) => setFormData({ ...formData, years_of_experience: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-classical-gold"
              />
            </div>
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-2">Biography</label>
            <textarea
              value={formData.bio}
              onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
              rows={6}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-classical-gold"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-2">Profile Image</label>
            {profile?.profile_image_url && !formData.profile_image && (
              <div className="mb-4">
                <Image
                  src={profile.profile_image_url}
                  alt="Current profile"
                  width={200}
                  height={200}
                  className="rounded-lg object-cover"
                />
              </div>
            )}
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setFormData({ ...formData, profile_image: e.target.files?.[0] || null })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-classical-gold"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-2">Achievements</label>
            <div className="flex space-x-2 mb-2">
              <input
                type="text"
                value={newAchievement}
                onChange={(e) => setNewAchievement(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addAchievement())}
                placeholder="Add an achievement"
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-classical-gold"
              />
              <button
                type="button"
                onClick={addAchievement}
                className="bg-classical-gold text-classical-maroon px-4 py-2 rounded-lg hover:bg-light-gold transition-colors"
              >
                Add
              </button>
            </div>
            <div className="space-y-2">
              {formData.achievements.map((achievement, index) => (
                <div key={index} className="flex items-center justify-between bg-warm-beige p-3 rounded">
                  <span>{achievement}</span>
                  <button
                    type="button"
                    onClick={() => removeAchievement(index)}
                    className="text-red-600 hover:text-red-800"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-gray-700 font-semibold mb-2">Email</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-classical-gold"
              />
            </div>
            <div>
              <label className="block text-gray-700 font-semibold mb-2">Phone</label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-classical-gold"
              />
            </div>
          </div>

          <button
            type="submit"
            className="bg-classical-maroon text-warm-beige px-6 py-3 rounded-lg hover:bg-deep-maroon transition-colors flex items-center space-x-2"
          >
            <Save size={20} />
            <span>Save Profile</span>
          </button>
        </form>
      </motion.div>
    </div>
  )
}
