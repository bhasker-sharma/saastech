import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Mail, FileText, TrendingUp, Clock, MessageSquare, Quote as QuoteIcon } from 'lucide-react'
import AdminLayout from '../components/AdminLayout'
import { adminAPI } from '../utils/api'

const AdminDashboard = () => {
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    loadStats()
  }, [])

  const loadStats = async () => {
    try {
      setLoading(true)
      const response = await adminAPI.getStats()
      setStats(response.data)
    } catch (err) {
      setError(err.message)
      console.error('Error loading stats:', err)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-white">Loading dashboard...</div>
        </div>
      </AdminLayout>
    )
  }

  if (error) {
    return (
      <AdminLayout>
        <div className="bg-red-500/10 border border-red-500 rounded-lg p-4">
          <p className="text-red-300">Error loading dashboard: {error}</p>
        </div>
      </AdminLayout>
    )
  }

  const statCards = [
    {
      title: 'Total Contacts',
      value: stats?.contacts?.total || 0,
      icon: Mail,
      color: 'blue',
      link: '/admin/contacts'
    },
    {
      title: 'New Contacts',
      value: stats?.contacts?.new || 0,
      icon: TrendingUp,
      color: 'green',
      link: '/admin/contacts?status=new'
    },
    {
      title: 'Total Quotes',
      value: stats?.quotes?.total || 0,
      icon: QuoteIcon,
      color: 'purple',
      link: '/admin/quotes'
    },
    {
      title: 'New Quotes',
      value: stats?.quotes?.new || 0,
      icon: FileText,
      color: 'yellow',
      link: '/admin/quotes?status=new'
    },
  ]

  const colorClasses = {
    blue: 'bg-blue-500/10 text-blue-400 border-blue-500/30',
    green: 'bg-green-500/10 text-green-400 border-green-500/30',
    purple: 'bg-purple-500/10 text-purple-400 border-purple-500/30',
    yellow: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/30',
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-white">Dashboard</h1>
          <p className="text-slate-400 mt-1">Welcome back! Here's what's happening today.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {statCards.map((stat) => {
            const Icon = stat.icon
            return (
              <Link
                key={stat.title}
                to={stat.link}
                className={`${colorClasses[stat.color]} border rounded-xl p-6 hover:scale-105 transition-transform`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm opacity-80">{stat.title}</p>
                    <p className="text-3xl font-bold mt-2">{stat.value}</p>
                  </div>
                  <Icon className="w-12 h-12 opacity-50" />
                </div>
              </Link>
            )
          })}
        </div>

        {/* Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Contacts */}
          <div className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden">
            <div className="p-6 border-b border-slate-700">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-white flex items-center gap-2">
                  <Mail className="w-5 h-5 text-blue-400" />
                  Recent Contacts
                </h2>
                <Link
                  to="/admin/contacts"
                  className="text-sm text-blue-400 hover:text-blue-300"
                >
                  View all →
                </Link>
              </div>
            </div>
            <div className="divide-y divide-slate-700">
              {stats?.recent_contacts?.length > 0 ? (
                stats.recent_contacts.map((contact) => (
                  <div key={contact.id} className="p-4 hover:bg-slate-700/50 transition-colors">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="font-medium text-white">{contact.name}</h3>
                        <p className="text-sm text-slate-400 mt-1">{contact.email}</p>
                        <p className="text-sm text-slate-500 mt-2 line-clamp-2">{contact.message}</p>
                      </div>
                      <span className={`
                        px-2 py-1 text-xs rounded-full
                        ${contact.status === 'new' ? 'bg-green-500/20 text-green-400' : ''}
                        ${contact.status === 'read' ? 'bg-blue-500/20 text-blue-400' : ''}
                        ${contact.status === 'closed' ? 'bg-slate-500/20 text-slate-400' : ''}
                      `}>
                        {contact.status}
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-8 text-center text-slate-500">
                  No contacts yet
                </div>
              )}
            </div>
          </div>

          {/* Recent Quotes */}
          <div className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden">
            <div className="p-6 border-b border-slate-700">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-white flex items-center gap-2">
                  <QuoteIcon className="w-5 h-5 text-purple-400" />
                  Recent Quotes
                </h2>
                <Link
                  to="/admin/quotes"
                  className="text-sm text-purple-400 hover:text-purple-300"
                >
                  View all →
                </Link>
              </div>
            </div>
            <div className="divide-y divide-slate-700">
              {stats?.recent_quotes?.length > 0 ? (
                stats.recent_quotes.map((quote) => (
                  <div key={quote.id} className="p-4 hover:bg-slate-700/50 transition-colors">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="font-medium text-white">{quote.name}</h3>
                        <p className="text-sm text-slate-400 mt-1">{quote.email}</p>
                        <div className="flex gap-2 mt-2">
                          <span className="text-xs bg-slate-700 text-slate-300 px-2 py-1 rounded">
                            {quote.service}
                          </span>
                          {quote.budget && (
                            <span className="text-xs bg-slate-700 text-slate-300 px-2 py-1 rounded">
                              {quote.budget}
                            </span>
                          )}
                        </div>
                      </div>
                      <span className={`
                        px-2 py-1 text-xs rounded-full
                        ${quote.status === 'new' ? 'bg-green-500/20 text-green-400' : ''}
                        ${quote.status === 'read' ? 'bg-blue-500/20 text-blue-400' : ''}
                        ${quote.status === 'closed' ? 'bg-slate-500/20 text-slate-400' : ''}
                      `}>
                        {quote.status}
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-8 text-center text-slate-500">
                  No quote requests yet
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}

export default AdminDashboard
