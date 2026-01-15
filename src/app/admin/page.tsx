'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { motion } from 'framer-motion'
import { 
  LayoutDashboard, 
  Image as ImageIcon, 
  BookOpen, 
  User, 
  MessageSquare, 
  Star,
  LogOut,
  Menu,
  X,
  Settings
} from 'lucide-react'
import toast from 'react-hot-toast'
import GalleryManagement from '@/components/admin/GalleryManagement'
import ClassesManagement from '@/components/admin/ClassesManagement'
import TeacherProfileManagement from '@/components/admin/TeacherProfileManagement'
import ReviewsView from '@/components/admin/ReviewsView'
import ContactMessagesView from '@/components/admin/ContactMessagesView'
import SiteSettingsManagement from '@/components/admin/SiteSettingsManagement'

type Tab = 'dashboard' | 'gallery' | 'classes' | 'profile' | 'reviews' | 'messages' | 'settings'

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null)
  const router = useRouter()
  const supabase = createClient()

  // Check authentication on mount
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const { data: { user } } = await supabase.auth.getUser()
        if (!user) {
          router.push('/admin/login')
        } else {
          setIsAuthenticated(true)
        }
      } catch (error) {
        router.push('/admin/login')
      }
    }
    checkAuth()
  }, [router, supabase])

  const handleLogout = async () => {
    try {
      await supabase.auth.signOut()
      toast.success('Logged out successfully')
      router.push('/admin/login')
      router.refresh()
    } catch (error: any) {
      toast.error('Logout failed')
    }
  }

  const menuItems = [
    { id: 'dashboard' as Tab, label: 'Dashboard', icon: LayoutDashboard },
    { id: 'gallery' as Tab, label: 'Manage Gallery', icon: ImageIcon },
    { id: 'classes' as Tab, label: 'Manage Classes', icon: BookOpen },
    { id: 'profile' as Tab, label: 'Teacher Profile', icon: User },
    { id: 'reviews' as Tab, label: 'Reviews', icon: Star },
    { id: 'messages' as Tab, label: 'Contact Messages', icon: MessageSquare },
    { id: 'settings' as Tab, label: 'Site Settings', icon: Settings },
  ]

  // Show loading state while checking auth
  if (isAuthenticated === null) {
    return (
      <div className="min-h-screen bg-warm-beige flex items-center justify-center">
        <div className="text-center">
          <p className="text-classical-maroon">Loading...</p>
        </div>
      </div>
    )
  }

  // Don't render if not authenticated (will redirect)
  if (!isAuthenticated) {
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-warm-beige via-light-gold/20 to-warm-beige">
      {/* Mobile Header */}
      <div className="md:hidden bg-classical-maroon text-warm-beige p-4 flex items-center justify-between">
        <h1 className="text-xl font-elegant font-bold">Admin Dashboard</h1>
        <button onClick={() => setSidebarOpen(!sidebarOpen)}>
          {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <div className="flex">
        {/* Sidebar */}
        <aside className={`
          fixed md:static inset-y-0 left-0 z-50
          w-64 bg-classical-maroon text-warm-beige
          transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
          transition-transform duration-300 ease-in-out
          md:flex flex-col h-screen
        `}>
          <div className="p-4 sm:p-6 border-b border-classical-gold/20">
            <h2 className="text-xl sm:text-2xl font-elegant font-bold">Nrityangan Academy</h2>
            <p className="text-xs sm:text-sm text-light-gold mt-1">Admin Panel</p>
          </div>

          <nav className="flex-1 p-3 sm:p-4 space-y-1.5 sm:space-y-2 overflow-y-auto">
            {menuItems.map((item) => {
              const Icon = item.icon
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id)
                    setSidebarOpen(false)
                  }}
                  className={`
                    w-full flex items-center space-x-2 sm:space-x-3 px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg
                    transition-colors duration-200 text-sm sm:text-base
                    ${activeTab === item.id
                      ? 'bg-classical-gold text-classical-maroon'
                      : 'hover:bg-deep-maroon text-warm-beige'
                    }
                  `}
                >
                  <Icon className="sm:w-5 sm:h-5 flex-shrink-0" size={18} />
                  <span className="font-semibold truncate">{item.label}</span>
                </button>
              )
            })}
          </nav>

          <div className="p-3 sm:p-4 border-t border-classical-gold/20">
            <button
              onClick={handleLogout}
              className="w-full flex items-center space-x-2 sm:space-x-3 px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg hover:bg-deep-maroon transition-colors text-warm-beige text-sm sm:text-base"
            >
              <LogOut className="sm:w-5 sm:h-5 flex-shrink-0" size={18} />
              <span className="font-semibold">Logout</span>
            </button>
          </div>
        </aside>

        {/* Overlay for mobile */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black/50 z-40 md:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Main Content */}
        <main className="flex-1 p-4 sm:p-6 md:p-8 overflow-x-hidden">
          {activeTab === 'dashboard' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <h1 className="text-2xl sm:text-3xl font-elegant font-bold text-classical-maroon mb-4 md:mb-6">
                Dashboard
              </h1>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                <div className="bg-white p-5 sm:p-6 rounded-lg shadow-lg">
                  <h3 className="text-base sm:text-lg font-semibold text-classical-maroon mb-2">Welcome Back!</h3>
                  <p className="text-gray-600 text-sm sm:text-base">Manage your academy content from here.</p>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'gallery' && <GalleryManagement />}
          {activeTab === 'classes' && <ClassesManagement />}
          {activeTab === 'profile' && <TeacherProfileManagement />}
          {activeTab === 'reviews' && <ReviewsView />}
          {activeTab === 'messages' && <ContactMessagesView />}
          {activeTab === 'settings' && <SiteSettingsManagement />}
        </main>
      </div>
    </div>
  )
}
