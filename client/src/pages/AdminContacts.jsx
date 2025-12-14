import { useState, useEffect } from 'react'
import { Mail, Trash2, MessageSquare, X, Clock } from 'lucide-react'
import AdminLayout from '../components/AdminLayout'
import { adminAPI } from '../utils/api'

const AdminContacts = () => {
  const [contacts, setContacts] = useState([])
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const [selectedStatus, setSelectedStatus] = useState('')
  const [selectedContact, setSelectedContact] = useState(null)
  const [comment, setComment] = useState('')
  const [addingComment, setAddingComment] = useState(false)

  useEffect(() => {
    loadContacts()
  }, [selectedStatus])

  const loadContacts = async () => {
    try {
      setLoading(true)
      const response = await adminAPI.getContacts(selectedStatus)
      setContacts(response.data.data)
      setStats(response.data.stats)
    } catch (err) {
      console.error('Error loading contacts:', err)
    } finally {
      setLoading(false)
    }
  }

  const updateStatus = async (id, status) => {
    try {
      await adminAPI.updateEnquiryStatus('contact', id, status)
      loadContacts()
      if (selectedContact?.id === id) {
        setSelectedContact({ ...selectedContact, status })
      }
    } catch (err) {
      console.error('Error updating status:', err)
    }
  }

  const deleteContact = async (id) => {
    if (!confirm('Are you sure you want to delete this contact?')) return

    try {
      await adminAPI.deleteEnquiry('contact', id)
      loadContacts()
      if (selectedContact?.id === id) {
        setSelectedContact(null)
      }
    } catch (err) {
      console.error('Error deleting contact:', err)
    }
  }

  const addComment = async () => {
    if (!comment.trim()) return

    try {
      setAddingComment(true)
      await adminAPI.addEnquiryComment('contact', selectedContact.id, comment)
      setComment('')
      loadContacts()
      // Refresh selected contact to show new comment
      const response = await adminAPI.getContacts('')
      const updated = response.data.data.find(c => c.id === selectedContact.id)
      if (updated) setSelectedContact(updated)
    } catch (err) {
      console.error('Error adding comment:', err)
    } finally {
      setAddingComment(false)
    }
  }

  const statusColors = {
    new: 'bg-green-500/20 text-green-400 border-green-500/30',
    read: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
    closed: 'bg-slate-500/20 text-slate-400 border-slate-500/30',
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white flex items-center gap-3">
              <Mail className="w-8 h-8 text-blue-400" />
              Contact Enquiries
            </h1>
            <p className="text-slate-400 mt-1">Manage customer contact requests</p>
          </div>
        </div>

        {/* Stats */}
        {stats && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-slate-800 rounded-lg border border-slate-700 p-4">
              <p className="text-slate-400 text-sm">Total</p>
              <p className="text-2xl font-bold text-white mt-1">{stats.total}</p>
            </div>
            <div className="bg-green-500/10 rounded-lg border border-green-500/30 p-4">
              <p className="text-green-400 text-sm">New</p>
              <p className="text-2xl font-bold text-green-400 mt-1">{stats.new}</p>
            </div>
            <div className="bg-blue-500/10 rounded-lg border border-blue-500/30 p-4">
              <p className="text-blue-400 text-sm">Read</p>
              <p className="text-2xl font-bold text-blue-400 mt-1">{stats.read}</p>
            </div>
            <div className="bg-slate-500/10 rounded-lg border border-slate-500/30 p-4">
              <p className="text-slate-400 text-sm">Closed</p>
              <p className="text-2xl font-bold text-slate-400 mt-1">{stats.closed}</p>
            </div>
          </div>
        )}

        {/* Filters */}
        <div className="flex gap-2">
          <button
            onClick={() => setSelectedStatus('')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              selectedStatus === ''
                ? 'bg-primary text-white'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setSelectedStatus('new')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              selectedStatus === 'new'
                ? 'bg-primary text-white'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            New
          </button>
          <button
            onClick={() => setSelectedStatus('read')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              selectedStatus === 'read'
                ? 'bg-primary text-white'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            Read
          </button>
          <button
            onClick={() => setSelectedStatus('closed')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              selectedStatus === 'closed'
                ? 'bg-primary text-white'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            Closed
          </button>
        </div>

        {/* Contacts List */}
        <div className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden">
          {loading ? (
            <div className="p-8 text-center text-slate-400">Loading contacts...</div>
          ) : contacts.length === 0 ? (
            <div className="p-8 text-center text-slate-400">No contacts found</div>
          ) : (
            <div className="divide-y divide-slate-700">
              {contacts.map((contact) => (
                <div
                  key={contact.id}
                  className="p-4 hover:bg-slate-700/50 transition-colors cursor-pointer"
                  onClick={() => setSelectedContact(contact)}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <h3 className="font-semibold text-white">{contact.name}</h3>
                        <span className={`px-2 py-1 text-xs rounded-full border ${statusColors[contact.status]}`}>
                          {contact.status}
                        </span>
                      </div>
                      <p className="text-sm text-slate-400 mt-1">{contact.email}</p>
                      {contact.phone && (
                        <p className="text-sm text-slate-400">{contact.phone}</p>
                      )}
                      <p className="text-sm text-slate-300 mt-2 line-clamp-2">{contact.message}</p>
                      <div className="flex items-center gap-4 mt-2 text-xs text-slate-500">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {new Date(contact.created_at).toLocaleDateString()}
                        </span>
                        {contact.comments?.length > 0 && (
                          <span className="flex items-center gap-1">
                            <MessageSquare className="w-3 h-3" />
                            {contact.comments.length} comments
                          </span>
                        )}
                      </div>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        deleteContact(contact.id)
                      }}
                      className="text-red-400 hover:text-red-300 p-2"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Contact Details Modal */}
      {selectedContact && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-slate-800 rounded-xl border border-slate-700 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-slate-700 flex items-center justify-between sticky top-0 bg-slate-800">
              <h2 className="text-xl font-bold text-white">Contact Details</h2>
              <button
                onClick={() => setSelectedContact(null)}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Contact Info */}
              <div>
                <h3 className="font-semibold text-white text-lg">{selectedContact.name}</h3>
                <p className="text-slate-400 mt-1">{selectedContact.email}</p>
                {selectedContact.phone && (
                  <p className="text-slate-400">{selectedContact.phone}</p>
                )}
                <p className="text-sm text-slate-500 mt-2">
                  Received: {new Date(selectedContact.created_at).toLocaleString()}
                </p>
              </div>

              {/* Message */}
              <div>
                <h4 className="text-sm font-medium text-slate-300 mb-2">Message</h4>
                <p className="text-white bg-slate-900 rounded-lg p-4">{selectedContact.message}</p>
              </div>

              {/* Status Actions */}
              <div>
                <h4 className="text-sm font-medium text-slate-300 mb-2">Update Status</h4>
                <div className="flex gap-2">
                  <button
                    onClick={() => updateStatus(selectedContact.id, 'new')}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                      selectedContact.status === 'new'
                        ? 'bg-green-500 text-white'
                        : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                    }`}
                  >
                    New
                  </button>
                  <button
                    onClick={() => updateStatus(selectedContact.id, 'read')}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                      selectedContact.status === 'read'
                        ? 'bg-blue-500 text-white'
                        : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                    }`}
                  >
                    Read
                  </button>
                  <button
                    onClick={() => updateStatus(selectedContact.id, 'closed')}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                      selectedContact.status === 'closed'
                        ? 'bg-slate-500 text-white'
                        : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                    }`}
                  >
                    Closed
                  </button>
                </div>
              </div>

              {/* Comments */}
              <div>
                <h4 className="text-sm font-medium text-slate-300 mb-3">Internal Comments</h4>
                {selectedContact.comments?.length > 0 ? (
                  <div className="space-y-3 mb-4">
                    {selectedContact.comments.map((comment) => (
                      <div key={comment.id} className="bg-slate-900 rounded-lg p-3">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-sm font-medium text-white">{comment.user?.name}</span>
                          <span className="text-xs text-slate-500">
                            {new Date(comment.created_at).toLocaleString()}
                          </span>
                        </div>
                        <p className="text-slate-300 text-sm">{comment.comment}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-slate-500 text-sm mb-4">No comments yet</p>
                )}

                <div className="flex gap-2">
                  <input
                    type="text"
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Add a comment..."
                    className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-primary"
                    onKeyPress={(e) => e.key === 'Enter' && addComment()}
                  />
                  <button
                    onClick={addComment}
                    disabled={addingComment || !comment.trim()}
                    className="bg-primary text-white px-4 py-2 rounded-lg hover:opacity-90 disabled:opacity-50"
                  >
                    Add
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  )
}

export default AdminContacts
