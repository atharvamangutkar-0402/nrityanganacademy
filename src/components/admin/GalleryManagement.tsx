'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { motion } from 'framer-motion'
import { Plus, Trash2, Edit2, X } from 'lucide-react'
import Image from 'next/image'
import toast from 'react-hot-toast'

export default function GalleryManagement() {
  const [gallery, setGallery] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState<any>(null)
  const [formData, setFormData] = useState({ title: '', description: '', image: null as File | null })
  const supabase = createClient()

  useEffect(() => {
    loadGallery()
  }, [])

  const loadGallery = async () => {
    try {
      const { data, error } = await supabase
        .from('gallery')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) throw error
      setGallery(data || [])
    } catch (error: any) {
      toast.error('Failed to load gallery')
    } finally {
      setLoading(false)
    }
  }

  const handleImageUpload = async (file: File) => {
    const fileExt = file.name.split('.').pop()
    const fileName = `${Math.random()}.${fileExt}`
    const filePath = `gallery/${fileName}`

    const { error: uploadError } = await supabase.storage
      .from('images')
      .upload(filePath, file)

    if (uploadError) throw uploadError

    const { data } = supabase.storage
      .from('images')
      .getPublicUrl(filePath)

    return data.publicUrl
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.title || !formData.image) {
      toast.error('Please fill in all required fields')
      return
    }

    try {
      let imageUrl = editing?.image_url

      if (formData.image) {
        imageUrl = await handleImageUpload(formData.image)
      }

      if (editing) {
        const { error } = await supabase
          .from('gallery')
          .update({
            title: formData.title,
            description: formData.description,
            image_url: imageUrl,
          })
          .eq('id', editing.id)

        if (error) throw error
        toast.success('Gallery item updated!')
      } else {
        const { error } = await supabase
          .from('gallery')
          .insert([{
            title: formData.title,
            description: formData.description,
            image_url: imageUrl,
          }])

        if (error) throw error
        toast.success('Gallery item added!')
      }

      setShowForm(false)
      setEditing(null)
      setFormData({ title: '', description: '', image: null })
      loadGallery()
    } catch (error: any) {
      toast.error(error.message || 'Operation failed')
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this item?')) return

    try {
      const { error } = await supabase
        .from('gallery')
        .delete()
        .eq('id', id)

      if (error) throw error
      toast.success('Item deleted!')
      loadGallery()
    } catch (error: any) {
      toast.error('Failed to delete item')
    }
  }

  const handleEdit = (item: any) => {
    setEditing(item)
    setFormData({ title: item.title, description: item.description || '', image: null })
    setShowForm(true)
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-elegant font-bold text-classical-maroon">
          Manage Gallery
        </h1>
        <button
          onClick={() => {
            setShowForm(true)
            setEditing(null)
            setFormData({ title: '', description: '', image: null })
          }}
          className="bg-classical-maroon text-warm-beige px-4 py-2 rounded-lg hover:bg-deep-maroon transition-colors flex items-center space-x-2"
        >
          <Plus size={20} />
          <span>Add Image</span>
        </button>
      </div>

      {showForm && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-6 rounded-lg shadow-lg"
        >
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-classical-maroon">
              {editing ? 'Edit Gallery Item' : 'Add Gallery Item'}
            </h2>
            <button onClick={() => setShowForm(false)}>
              <X size={24} className="text-gray-500" />
            </button>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-gray-700 font-semibold mb-2">Title *</label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-classical-gold"
                required
              />
            </div>
            <div>
              <label className="block text-gray-700 font-semibold mb-2">Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={3}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-classical-gold"
              />
            </div>
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                {editing ? 'New Image (leave empty to keep current)' : 'Image *'}
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setFormData({ ...formData, image: e.target.files?.[0] || null })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-classical-gold"
                required={!editing}
              />
            </div>
            <div className="flex space-x-4">
              <button
                type="submit"
                className="bg-classical-maroon text-warm-beige px-6 py-2 rounded-lg hover:bg-deep-maroon transition-colors"
              >
                {editing ? 'Update' : 'Add'}
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="bg-gray-300 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-400 transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </motion.div>
      )}

      {loading ? (
        <p className="text-center py-12 text-gray-500">Loading...</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {gallery.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-lg shadow-lg overflow-hidden"
            >
              <div className="relative h-48">
                <Image
                  src={item.image_url}
                  alt={item.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-classical-maroon mb-2">{item.title}</h3>
                {item.description && (
                  <p className="text-sm text-gray-600 mb-4 line-clamp-2">{item.description}</p>
                )}
                <div className="flex space-x-2">
                  <button
                    onClick={() => handleEdit(item)}
                    className="flex-1 bg-classical-gold text-classical-maroon px-4 py-2 rounded hover:bg-light-gold transition-colors flex items-center justify-center space-x-1"
                  >
                    <Edit2 size={16} />
                    <span>Edit</span>
                  </button>
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="flex-1 bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition-colors flex items-center justify-center space-x-1"
                  >
                    <Trash2 size={16} />
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}
