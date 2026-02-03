'use client'


import Link from 'next/link'
import { useState } from 'react'
import { supabase } from '../lib/supabase'


export default function StudentPortal() {
  const [formData, setFormData] = useState({
    department: '',
    category: '',
    description: ''
  })
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)


  const departments = [
    'Computer Science', 'Computer Science (AIML)', 'Computer Science (IOT)',
    'Electronics And Telecommunication', 'Mechanical', 'Civil', 'Electrical'
  ]
 
  const categories = [
    'WiFi', 'Canteen', 'Classroom', 'Lab Equipment', 'Library', 'Parking',
    'Hostel', 'Toilets', 'Electricity', 'Water', 'Scholarship'
  ]


  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')
   
    try {
      const { error } = await supabase.from('issues').insert([{
        ...formData,
        status: 'active'
      }])
     
      if (error) {
        setMessage('❌ ' + error.message)
      } else {
        setMessage('✅ Feedback submitted successfully!')
        setFormData({ department: '', category: '', description: '' })
        setSubmitted(true)
        setTimeout(() => setSubmitted(false), 3000)
      }
    } catch (error) {
      setMessage('❌ Failed to submit feedback. Please try again.')
    } finally {
      setLoading(false)
    }
  }


  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 relative overflow-hidden">
      {/* Animated Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_25%,rgba(139,92,246,0.15)20px,transparent_20px),radial-gradient(circle_at_75%_75%,rgba(236,72,153,0.15)20px,transparent_20px)] bg-[length:100px_100px]"></div>
      </div>


      {/* Enhanced NAVBAR */}
      <nav className="bg-white/98 backdrop-blur-xl border-b border-amber-100/60 px-6 py-5 sticky top-0 z-50 shadow-lg">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          {/* Logo & Brand */}
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-gradient-to-br from-amber-500 via-orange-500 to-red-500 rounded-2xl shadow-xl flex items-center justify-center p-3 hover:scale-105 transition-all duration-300">
              <svg className="w-8 h-8 text-white drop-shadow-lg" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
              </svg>
            </div>
            <div>
              <h1 className="text-3xl font-black bg-gradient-to-r from-gray-900 via-amber-900 to-orange-800 bg-clip-text text-transparent tracking-tight">
                OpenVoice
              </h1>
              <p className="text-xs text-gray-500 font-medium tracking-wider uppercase">Student Portal</p>
            </div>
          </div>


          {/* Navigation Links */}
          <div className="flex items-center gap-2">
            <Link
              href="/admin"
              className="group relative px-8 py-4 bg-gradient-to-r from-slate-900 to-slate-800 text-white font-semibold rounded-2xl shadow-2xl hover:shadow-3xl hover:-translate-y-1 border-2 border-transparent hover:border-slate-700/50 transition-all duration-500 text-lg flex items-center gap-3 overflow-hidden"
            >
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
              <span>Admin Panel</span>
              <div className="absolute inset-0 bg-gradient-to-r from-slate-700 to-slate-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -skew-x-3"></div>
            </Link>
          </div>
        </div>
      </nav>


      {/* Hero Section */}
      <main className="relative z-10 py-24 px-6 max-w-6xl mx-auto">
        <div className="text-center mb-24">
          <div className="inline-flex items-center gap-3 bg-white/80 px-8 py-4 rounded-3xl shadow-2xl backdrop-blur-sm mb-8">
            <div className="w-3 h-3 bg-green-400 rounded-full animate-ping"></div>
            <span className="text-sm font-medium text-emerald-700">Live feedback system - Real-time updates</span>
          </div>
         
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-black bg-gradient-to-r from-gray-900 via-amber-900 to-orange-900 bg-clip-text text-transparent mb-8 drop-shadow-2xl leading-tight">
            Campus Feedback
          </h1>
          <p className="text-xl md:text-2xl lg:text-3xl text-gray-700 font-light max-w-3xl mx-auto leading-relaxed mb-12">
            Submit anonymous feedback about campus facilities.
            <span className="font-semibold text-amber-800">Your voice matters.</span>
          </p>
        </div>


        {/* Professional Form Card */}
        <div className="bg-white/95 backdrop-blur-2xl rounded-3xl p-16 shadow-3xl border border-amber-100/50 hover:shadow-4xl transition-all duration-700 max-w-4xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
           
            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-10">
              {/* DEPARTMENT - PERFECTLY VISIBLE BLACK TEXT */}
              <div className="group">
                <label className="block text-2xl font-bold text-gray-900 mb-6 tracking-tight">🏛️ Department</label>
                <div className="relative">
                  <select
                    value={formData.department}
                    onChange={(e) => setFormData({...formData, department: e.target.value})}
                    className="w-full p-8 text-2xl text-gray-900 bg-white border-4 border-amber-200/50 rounded-3xl shadow-2xl focus:ring-8 focus:ring-amber-300/30 focus:border-amber-400 hover:border-amber-300 hover:shadow-3xl transition-all duration-500 appearance-none cursor-pointer h-24 pr-12"
                    style={{
                      color: '#111827', /* PURE BLACK */
                      backgroundColor: '#ffffff' /* PURE WHITE */
                    }}
                    required
                  >
                    <option value="" style={{ color: '#6b7280' }}>Choose your department</option>
                    {departments.map(dept => (
                      <option key={dept} value={dept} style={{
                        color: '#111827',
                        backgroundColor: '#ffffff',
                        fontSize: '1.25rem',
                        padding: '1rem'
                      }}>
                        {dept}
                      </option>
                    ))}
                  </select>
                  {/* Custom Arrow */}
                  <div className="absolute right-6 top-1/2 transform -translate-y-1/2 pointer-events-none">
                    <svg className="w-8 h-8 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
              </div>


              {/* CATEGORY - PERFECTLY VISIBLE BLACK TEXT */}
              <div className="group">
                <label className="block text-2xl font-bold text-gray-900 mb-6 tracking-tight">🏷️ Category</label>
                <div className="relative">
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({...formData, category: e.target.value})}
                    className="w-full p-8 text-2xl text-gray-900 bg-white border-4 border-amber-200/50 rounded-3xl shadow-2xl focus:ring-8 focus:ring-amber-300/30 focus:border-amber-400 hover:border-amber-300 hover:shadow-3xl transition-all duration-500 appearance-none cursor-pointer h-24 pr-12"
                    style={{
                      color: '#111827', /* PURE BLACK */
                      backgroundColor: '#ffffff' /* PURE WHITE */
                    }}
                    required
                  >
                    <option value="" style={{ color: '#6b7280' }}>Select category</option>
                    {categories.map(cat => (
                      <option key={cat} value={cat} style={{
                        color: '#111827',
                        backgroundColor: '#ffffff',
                        fontSize: '1.25rem',
                        padding: '1rem'
                      }}>
                        {cat}
                      </option>
                    ))}
                  </select>
                  {/* Custom Arrow */}
                  <div className="absolute right-6 top-1/2 transform -translate-y-1/2 pointer-events-none">
                    <svg className="w-8 h-8 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
              </div>


              {/* DESCRIPTION - PERFECTLY VISIBLE BLACK TEXT */}
              <div className="lg:col-span-2n">
                <label className="block text-2xl font-bold text-gray-900 mb-6 tracking-tight">📝 Description</label>
                <textarea
                  rows={8}
                  placeholder="Describe your issue or suggestion in detail. Be specific about location, time, and what needs improvement..."
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  className="w-full p-8 text-2xl text-gray-900 bg-white border-4 border-amber-200/50 rounded-3xl shadow-2xl focus:ring-8 focus:ring-amber-300/30 focus:border-amber-400 hover:border-amber-300 hover:shadow-3xl transition-all duration-500 resize-vertical font-light tracking-wide leading-relaxed"
                  style={{
                    color: '#111827', /* PURE BLACK */
                    backgroundColor: '#ffffff' /* PURE WHITE */
                  }}
                  required
                />
              </div>


              {/* Submit Button */}
              <div className="lg:col-span-2 pt-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="group relative w-full h-24 bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600 hover:from-indigo-700 hover:via-purple-700 hover:to-blue-700 active:from-indigo-800 active:via-purple-800 active:to-blue-800 disabled:from-gray-400 disabled:to-gray-500 text-white text-2xl font-black rounded-3xl shadow-3xl hover:shadow-4xl focus:outline-none focus:ring-8 focus:ring-indigo-400/40 transition-all duration-700 disabled:cursor-not-allowed overflow-hidden transform hover:-translate-y-2 active:scale-[0.98]"
                >
                  <span className="relative z-10 flex items-center justify-center h-full gap-4">
                    {loading ? (
                      <>
                        <div className="w-10 h-10 border-4 border-white/20 border-t-white rounded-2xl animate-spin"></div>
                        <span>Submitting Feedback...</span>
                      </>
                    ) : (
                      <>
                        <svg className="w-10 h-10 opacity-90" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                        </svg>
                        <span>Submit Feedback</span>
                      </>
                    )}
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-indigo-400 via-purple-400 to-blue-400 opacity-0 group-hover:opacity-80 transition-opacity duration-700 blur-xl scale-110 -z-10"></div>
                </button>
              </div>
            </form>


            {/* Success/Error Message */}
            {message && (
              <div className={`lg:col-span-2 p-12 rounded-3xl shadow-2xl border-8 border-opacity-50 backdrop-blur-xl transition-all duration-500 transform ${
                message.includes('✅')
                  ? 'bg-gradient-to-r from-emerald-100 to-teal-100 border-emerald-400 bg-emerald-50 shadow-emerald-200 animate-pulse'
                  : 'bg-gradient-to-r from-red-100 to-rose-100 border-red-400 bg-red-50 shadow-red-200'
              }`}>
                <div className="flex items-start gap-4">
                  {message.includes('✅') ? (
                    <div className="w-16 h-16 bg-emerald-400 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-xl">
                      <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                    </div>
                  ) : (
                    <div className="w-16 h-16 bg-red-400 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-xl">
                      <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                  )}
                  <div className="text-2xl font-bold text-gray-900 leading-relaxed">
                    {message}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>


        {/* Stats Footer */}
        <div className="mt-32 text-center">
          <p className="text-lg text-gray-600 font-medium">
            🔒 Anonymous • ⚡ Real-time • 📱 Mobile-friendly
          </p>
        </div>
      </main>
    </div>
  )
}