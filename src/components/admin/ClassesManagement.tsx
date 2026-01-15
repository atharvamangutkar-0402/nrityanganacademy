'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { motion } from 'framer-motion'
import { Plus, Trash2, Edit2, X } from 'lucide-react'
import toast from 'react-hot-toast'

export default function ClassesManagement() {
  const [classes, setClasses] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState<any>(null)
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    batch_timings: '',
    days: [] as string[],
    age_group: '',
    mode: 'offline' as 'online' | 'offline',
    meet_link: '',
    join_link: '',
  })
  const supabase = createClient()

  const daysOptions = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

  useEffect(() => {
    loadClasses()
  }, [])

  const loadClasses = async () => {
    try {
      const { data, error } = await supabase
        .from('classes')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) throw error
      setClasses(data || [])
    } catch (error: any) {
      toast.error('Failed to load classes')
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.name || !formData.batch_timings || formData.days.length === 0) {
      toast.error('Please fill in all required fields')
      return
    }

    try {
      const classData: any = {
        name: formData.name,
        description: formData.description,
        batch_timings: formData.batch_timings,
        days: formData.days,
        age_group: formData.age_group,
        mode: formData.mode,
        join_link: formData.join_link || null,
      }

      if (formData.mode === 'online' && formData.meet_link) {
        classData.meet_link = formData.meet_link
      }

      if (editing) {
        const { error } = await supabase
          .from('classes')
          .update(classData)
          .eq('id', editing.id)

        if (error) throw error
        toast.success('Class updated!')
      } else {
        const { error } = await supabase
          .from('classes')
          .insert([classData])

        if (error) throw error
        toast.success('Class added!')
      }

      setShowForm(false)
      setEditing(null)
      setFormData({
        name: '',
        description: '',
        batch_timings: '',
        days: [],
        age_group: '',
        mode: 'offline',
        meet_link: '',
        join_link: '',
      })
      loadClasses()
    } catch (error: any) {
      toast.error(error.message || 'Operation failed')
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this class?')) return

    try {
      const { error } = await supabase
        .from('classes')
        .delete()
        .eq('id', id)

      if (error) throw error
      toast.success('Class deleted!')
      loadClasses()
    } catch (error: any) {
      toast.error('Failed to delete class')
    }
  }

  const handleEdit = (classItem: any) => {
    setEditing(classItem)
    setFormData({
      name: classItem.name,
      description: classItem.description || '',
      batch_timings: classItem.batch_timings,
      days: classItem.days || [],
      age_group: classItem.age_group || '',
      mode: classItem.mode,
      meet_link: classItem.meet_link || '',
      join_link: classItem.join_link || '',
    })
    setShowForm(true)
  }

  const toggleDay = (day: string) => {
    setFormData({
      ...formData,
      days: formData.days.includes(day)
        ? formData.days.filter(d => d !== day)
        : [...formData.days, day]
    })
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-elegant font-bold text-classical-maroon">
          Manage Classes
        </h1>
        <button
          onClick={() => {
            setShowForm(true)
            setEditing(null)
            setFormData({
              name: '',
              description: '',
              batch_timings: '',
              days: [],
              age_group: '',
              mode: 'offline',
              meet_link: '',
              join_link: '',
            })
          }}
          className="bg-classical-maroon text-warm-beige px-4 py-2 rounded-lg hover:bg-deep-maroon transition-colors flex items-center space-x-2"
        >
          <Plus size={20} />
          <span>Add Class</span>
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
              {editing ? 'Edit Class' : 'Add Class'}
            </h2>
            <button onClick={() => setShowForm(false)}>
              <X size={24} className="text-gray-500" />
            </button>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-gray-700 font-semibold mb-2">Class Name *</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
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
              <label className="block text-gray-700 font-semibold mb-2">Batch Timings *</label>
              <input
                type="text"
                value={formData.batch_timings}
                onChange={(e) => setFormData({ ...formData, batch_timings: e.target.value })}
                placeholder="e.g., 6:00 PM - 7:30 PM"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-classical-gold"
                required
              />
            </div>
            <div>
              <label className="block text-gray-700 font-semibold mb-2">Days *</label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {daysOptions.map((day) => (
                  <label key={day} className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.days.includes(day)}
                      onChange={() => toggleDay(day)}
                      className="rounded border-gray-300 text-classical-maroon focus:ring-classical-gold"
                    />
                    <span className="text-sm">{day}</span>
                  </label>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-gray-700 font-semibold mb-2">Age Group</label>
              <input
                type="text"
                value={formData.age_group}
                onChange={(e) => setFormData({ ...formData, age_group: e.target.value })}
                placeholder="e.g., 8-12 years"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-classical-gold"
              />
            </div>
            <div>
              <label className="block text-gray-700 font-semibold mb-2">Mode *</label>
              <select
                value={formData.mode}
                onChange={(e) => setFormData({ ...formData, mode: e.target.value as 'online' | 'offline' })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-classical-gold"
                required
              >
                <option value="offline">Offline</option>
                <option value="online">Online</option>
              </select>
            </div>
            {formData.mode === 'online' && (
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Meet/Zoom Link</label>
                <input
                  type="url"
                  value={formData.meet_link}
                  onChange={(e) => setFormData({ ...formData, meet_link: e.target.value })}
                  placeholder="https://meet.google.com/..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-classical-gold"
                />
              </div>
            )}
            <div>
              <label className="block text-gray-700 font-semibold mb-2">Google Classroom / Join Link (Optional)</label>
              <input
                type="url"
                value={formData.join_link}
                onChange={(e) => setFormData({ ...formData, join_link: e.target.value })}
                placeholder="https://classroom.google.com/... or any enrollment link"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-classical-gold"
              />
              <p className="text-sm text-gray-500 mt-1">
                Add Google Classroom invite link, registration form, or any enrollment URL
              </p>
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
        <div className="space-y-4">
          {classes.map((classItem) => (
            <motion.div
              key={classItem.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white p-6 rounded-lg shadow-lg"
            >
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-classical-maroon mb-2">
                    {classItem.name}
                  </h3>
                  {classItem.description && (
                    <p className="text-gray-600 mb-3">{classItem.description}</p>
                  )}
                  <div className="grid sm:grid-cols-2 gap-2 text-sm text-gray-700">
                    <p><strong>Timings:</strong> {classItem.batch_timings}</p>
                    <p><strong>Days:</strong> {classItem.days?.join(', ')}</p>
                    {classItem.age_group && (
                      <p><strong>Age Group:</strong> {classItem.age_group}</p>
                    )}
                    <p><strong>Mode:</strong> {classItem.mode}</p>
                    {classItem.meet_link && (
                      <p><strong>Link:</strong> <a href={classItem.meet_link} target="_blank" rel="noopener noreferrer" className="text-classical-maroon hover:underline">{classItem.meet_link}</a></p>
                    )}
                  </div>
                </div>
                <div className="flex space-x-2 ml-4">
                  <button
                    onClick={() => handleEdit(classItem)}
                    className="bg-classical-gold text-classical-maroon px-4 py-2 rounded hover:bg-light-gold transition-colors"
                  >
                    <Edit2 size={18} />
                  </button>
                  <button
                    onClick={() => handleDelete(classItem.id)}
                    className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition-colors"
                  >
                    <Trash2 size={18} />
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
