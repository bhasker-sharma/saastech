import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import {
  LayoutDashboard,
  MessageSquare,
  FileText,
  LogOut,
  Menu,
  X,
  Mail,
  Quote,
  Users
} from 'lucide-react'
import { getUser, logout } from '../utils/auth'
import { adminAPI } from '../utils/api'

const AdminLayout = ({ children }) => {
  const navigate = useNavigate()
  const location = useLocation()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const user = getUser()

  const handleLogout = async () => {
    try {
      await adminAPI.logout()
    } catch (error) {
      console.error('Logout error:', error)
    } finally {
      logout()
      navigate('/admin')
    }
  }

  // Helper function to check if user has permission
  const hasPermission = (permission) => {
    if (!user) return false

    // Super admin has all permissions
    if (user.email === import.meta.env.VITE_SUPER_ADMIN_EMAIL || user.role === 'super_admin') {
      return true
    }

    // Check role-based permissions
    if (user.role === 'admin') {
      // Admin can access everything except user management
      return permission !== 'manage_users'
    }

    // Check custom permissions array
    return user.permissions && user.permissions.includes(permission)
  }

  // Filter navigation based on user permissions
  const allNavigation = [
    {
      name: 'Dashboard',
      href: '/admin/dashboard',
      icon: LayoutDashboard,
      permission: 'view_dashboard'
    },
    {
      name: 'Contacts',
      href: '/admin/contacts',
      icon: Mail,
      permission: 'manage_contacts'
    },
    {
      name: 'Quotes',
      href: '/admin/quotes',
      icon: Quote,
      permission: 'manage_quotes'
    },
    {
      name: 'Blogs',
      href: '/admin/blogs',
      icon: FileText,
      permission: 'manage_blogs'
    },
    {
      name: 'Users',
      href: '/admin/users',
      icon: Users,
      permission: 'manage_users'
    },
  ]

  // Filter navigation items based on permissions
  const navigation = allNavigation.filter(item => hasPermission(item.permission))

  const isActive = (path) => location.pathname === path

  return (
    <div className="min-h-screen bg-slate-900">
      {/* Mobile sidebar backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`
        fixed top-0 left-0 h-full w-64 bg-slate-800 border-r border-slate-700 z-50
        transform transition-transform duration-300 ease-in-out
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0
      `}>
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="p-6 border-b border-slate-700">
            <div className="flex items-center justify-between">
              <h1 className="text-xl font-bold text-white">Systech Admin</h1>
              <button
                onClick={() => setSidebarOpen(false)}
                className="lg:hidden text-slate-400 hover:text-white"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <p className="text-sm text-slate-400 mt-1">{user?.name}</p>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-2">
            {navigation.map((item) => {
              const Icon = item.icon
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={`
                    flex items-center gap-3 px-4 py-3 rounded-lg transition-colors
                    ${isActive(item.href)
                      ? 'bg-primary text-white'
                      : 'text-slate-300 hover:bg-slate-700 hover:text-white'
                    }
                  `}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.name}</span>
                </Link>
              )
            })}
          </nav>

          {/* Logout */}
          <div className="p-4 border-t border-slate-700">
            <button
              onClick={handleLogout}
              className="flex items-center gap-3 px-4 py-3 w-full rounded-lg text-slate-300 hover:bg-slate-700 hover:text-white transition-colors"
            >
              <LogOut className="w-5 h-5" />
              <span className="font-medium">Logout</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="lg:pl-64">
        {/* Top bar */}
        <div className="sticky top-0 z-30 bg-slate-800 border-b border-slate-700 px-4 py-3">
          <div className="flex items-center justify-between">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden text-slate-300 hover:text-white"
            >
              <Menu className="w-6 h-6" />
            </button>
            <div className="lg:hidden" />
            <div className="flex items-center gap-4">
              <Link
                to="/"
                className="text-sm text-slate-400 hover:text-white transition-colors"
              >
                View Website →
              </Link>
            </div>
          </div>
        </div>

        {/* Page content */}
        <main className="p-6">
          {children}
        </main>
      </div>
    </div>
  )
}

export default AdminLayout
