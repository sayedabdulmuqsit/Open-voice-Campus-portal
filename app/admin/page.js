'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { supabase } from '../../lib/supabase'

export default function AdminPortal() {
  const [issues, setIssues] = useState([])
  const [loading, setLoading] = useState(true)
  const [filterStatus, setFilterStatus] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [updating, setUpdating] = useState(null)
  const [deleting, setDeleting] = useState(null)

  useEffect(() => {
    fetchIssues()
  }, [])

  const fetchIssues = async () => {
    setLoading(true)
    try {
      let query = supabase
        .from('issues')
        .select('*')
        .order('created_at', { ascending: false })
      
      if (filterStatus !== 'all') {
        query = query.eq('status', filterStatus)
      }

      const { data, error } = await query
      if (error) throw error
      setIssues(data || [])
    } catch (error) {
      console.error('Error:', error)
    } finally {
      setLoading(false)
    }
  }

  const updateStatus = async (issueId, newStatus) => {
    setUpdating(issueId)
    try {
      const { error } = await supabase
        .from('issues')
        .update({ status: newStatus })
        .eq('id', issueId)

      if (error) {
        console.error('Update error:', error)
        return
      }

      setIssues(issues.map(issue => 
        issue.id === issueId 
          ? { ...issue, status: newStatus } 
          : issue
      ))
    } catch (error) {
      console.error('Error:', error)
    } finally {
      setUpdating(null)
    }
  }

  const deleteIssue = async (issueId) => {
    if (!confirm('Are you sure you want to delete this issue?')) return
    
    setDeleting(issueId)
    try {
      const { error } = await supabase
        .from('issues')
        .delete()
        .eq('id', issueId)

      if (error) {
        console.error('Delete error:', error)
        alert('Failed to delete issue')
        return
      }

      setIssues(issues.filter(issue => issue.id !== issueId))
    } catch (error) {
      console.error('Error:', error)
      alert('Failed to delete issue')
    } finally {
      setDeleting(null)
    }
  }

  const filteredIssues = issues.filter(issue => {
    const matchesStatus = filterStatus === 'all' || issue.status === filterStatus
    const matchesSearch = !searchTerm || 
      issue.department?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      issue.category?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      issue.description?.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesStatus && matchesSearch
  })

  return (
    <div className="min-h-screen w-screen bg-gradient-to-br from-orange-50 via-yellow-50 to-amber-100 p-0 m-0 overflow-x-hidden">
      {/* 🟢 LIVE INDICATOR + NAVBAR */}
      <nav className="bg-white/95 backdrop-blur-xl border-b px-6 py-5 sticky top-0 z-50 shadow-lg">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-4">
            {/* LIVE GREEN DOT */}
            <div className="relative inline-flex">
              <div className="rounded-full bg-green-400 h-[12px] w-[12px] inline-block"></div>
              <div className="absolute -top-1 -left-1 animate-ping rounded-full bg-green-400 h-[16px] w-[16px]"></div>
            </div>
            <div>
              <h1 className="text-3xl font-black text-gray-900">Admin Dashboard</h1>
              <p className="text-sm text-gray-600 font-medium">Live Feedback Management</p>
            </div>
          </div>
          <Link href="/" className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>
            </svg>
            Student Portal
          </Link>
        </div>
      </nav>

      <main className="py-12 px-6 max-w-7xl mx-auto w-full">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white/90 backdrop-blur-xl rounded-2xl p-8 shadow-xl border border-orange-100 hover:shadow-2xl transition-all text-center">
            <div className="text-4xl font-black text-gray-900 mb-2">{issues.length}</div>
            <div className="text-sm font-semibold text-gray-900 uppercase tracking-wide">Total Issues</div>
          </div>
          <div className="bg-white/90 backdrop-blur-xl rounded-2xl p-8 shadow-xl border border-orange-100 hover:shadow-2xl transition-all text-center">
            <div className="text-4xl font-black text-yellow-600 mb-2">
              {issues.filter(i => i.status?.toLowerCase() === 'active').length}
            </div>
            <div className="text-sm font-semibold text-gray-900 uppercase tracking-wide">Active</div>
          </div>
          <div className="bg-white/90 backdrop-blur-xl rounded-2xl p-8 shadow-xl border border-orange-100 hover:shadow-2xl transition-all text-center">
            <div className="text-4xl font-black text-green-600 mb-2">
              {issues.filter(i => i.status?.toLowerCase() === 'resolved').length}
            </div>
            <div className="text-sm font-semibold text-gray-900 uppercase tracking-wide">Resolved</div>
          </div>
        </div>

        {/* Controls */}
        <div className="bg-white/90 backdrop-blur-xl rounded-2xl p-8 shadow-2xl border border-orange-100 mb-12">
          <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
            <div className="relative flex-1 lg:w-96">
              <input
                type="text"
                placeholder="🔍 Search by department, category, or description..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full p-4 text-lg border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-orange-200 focus:border-orange-500 pl-12 shadow-sm text-gray-900 bg-white/80"
              />
              <svg className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
              </svg>
            </div>
            
            <div className="flex items-center gap-4">
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="p-4 text-lg border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-orange-200 focus:border-orange-500 text-gray-900 bg-white/80 min-w-[140px]"
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="resolved">Resolved</option>
              </select>
              
              <button
                onClick={fetchIssues}
                disabled={loading}
                className="px-8 py-4 bg-gradient-to-r from-orange-600 to-yellow-600 hover:from-orange-700 hover:to-yellow-700 text-white font-semibold text-lg rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center gap-2 disabled:opacity-50"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m11 11v-5h-.581"/>
                </svg>
                Refresh
              </button>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="bg-white/90 backdrop-blur-xl rounded-2xl shadow-2xl border border-orange-100 overflow-hidden">
          {loading ? (
            <div className="p-20 text-center">
              <div className="w-16 h-16 border-4 border-orange-200 border-t-orange-600 rounded-xl animate-spin mx-auto mb-6"></div>
              <p className="text-2xl font-semibold text-gray-900">Loading issues...</p>
            </div>
          ) : filteredIssues.length === 0 ? (
            <div className="p-20 text-center bg-orange-50/50 rounded-xl">
              <svg className="w-20 h-20 text-gray-400 mx-auto mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2"/>
              </svg>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">No issues found</h3>
              <p className="text-lg text-gray-600">Try adjusting your search or status filter</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-orange-50 border-b border-orange-200">
                  <tr>
                    <th className="px-6 py-4 text-left text-lg font-bold text-gray-900">Issue</th>
                    <th className="px-6 py-4 text-left text-lg font-bold text-gray-900">Department</th>
                    <th className="px-6 py-4 text-left text-lg font-bold text-gray-900">Category</th>
                    <th className="px-6 py-4 text-left text-lg font-bold text-gray-900">Status</th>
                    <th className="px-6 py-4 text-left text-lg font-bold text-gray-900">Date</th>
                    <th className="px-6 py-4 text-center text-lg font-bold text-gray-900">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-orange-100">
                  {filteredIssues.map((issue) => (
                    <tr key={issue.id} className="hover:bg-orange-50/50 transition-colors">
                      <td className="px-6 py-6 max-w-md">
                        <div className="text-lg font-semibold text-gray-900 line-clamp-2">{issue.description}</div>
                      </td>
                      <td className="px-6 py-6">
                        <span className="px-4 py-2 bg-blue-100 text-blue-800 font-semibold rounded-xl text-base border border-blue-200">
                          {issue.department || 'N/A'}
                        </span>
                      </td>
                      <td className="px-6 py-6">
                        <span className="px-4 py-2 bg-purple-100 text-purple-800 font-semibold rounded-xl text-base border border-purple-200">
                          {issue.category || 'N/A'}
                        </span>
                      </td>
                      <td className="px-6 py-6">
                        <span className={`px-4 py-2 rounded-xl font-bold text-sm border-2 text-gray-900 uppercase tracking-wide ${
                          issue.status?.toLowerCase() === 'active' ? 'bg-yellow-100 border-yellow-400 text-yellow-900' :
                          issue.status?.toLowerCase() === 'resolved' ? 'bg-emerald-100 border-emerald-400 text-emerald-900' :
                          'bg-gray-100 border-gray-300 text-gray-600'
                        }`}>
                          {issue.status?.replace('_', ' ') || 'Unknown'}
                        </span>
                      </td>
                      <td className="px-6 py-6">
                        <div className="text-lg font-semibold text-gray-900">
                          {issue.created_at ? new Date(issue.created_at).toLocaleDateString('en-IN') : 'N/A'}
                        </div>
                      </td>
                      <td className="px-6 py-6">
                        <div className="flex items-center gap-2 justify-center">
                          {/* STATUS DROPDOWN - CLOSED REMOVED */}
                          <select
                            value={issue.status || 'active'}
                            onChange={(e) => updateStatus(issue.id, e.target.value)}
                            disabled={updating === issue.id || deleting === issue.id}
                            className="p-3 text-sm bg-white border-2 border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-orange-500 focus:border-orange-500 font-semibold min-w-[90px] text-gray-900 disabled:opacity-60"
                          >
                            <option value="active">Active</option>
                            <option value="resolved">Resolved</option>
                          </select>
                          
                          {/* STATUS LOADING */}
                          {updating === issue.id && (
                            <div className="w-5 h-5 border-2 border-orange-300 border-t-orange-600 rounded-full animate-spin flex-shrink-0"></div>
                          )}
                          
                          {/* DELETE BUTTON */}
                          <button
                            onClick={() => deleteIssue(issue.id)}
                            disabled={deleting === issue.id}
                            className="ml-1 p-2 text-red-600 hover:text-red-800 hover:bg-red-50 rounded-lg transition-all flex-shrink-0 disabled:opacity-50 disabled:cursor-not-allowed group"
                            title="Delete issue"
                          >
                            <svg className="w-5 h-5 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m7-3H4"/>
                            </svg>
                          </button>
                          
                          {/* DELETE LOADING */}
                          {deleting === issue.id && (
                            <div className="w-5 h-5 border-2 border-red-300 border-t-red-600 rounded-full animate-spin flex-shrink-0 ml-1"></div>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
