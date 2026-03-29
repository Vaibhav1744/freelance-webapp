import React from 'react'
import { FiUpload } from 'react-icons/fi'

const Submissions = () => (
  <div className="min-h-screen bg-[#f8faf9]">
    <div className="bg-white border-b border-gray-100 py-10 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-display font-bold text-gray-900 mb-1">Submissions</h1>
        <p className="text-gray-500 text-sm">Review your submitted work</p>
      </div>
    </div>
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="text-center py-20 bg-white rounded-2xl border border-gray-100">
        <div className="w-14 h-14 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <FiUpload size={24} className="text-gray-400" />
        </div>
        <h3 className="text-xl font-display font-bold text-gray-800 mb-2">No submissions yet</h3>
        <p className="text-gray-400 text-sm">Your work submissions will appear here</p>
      </div>
    </div>
  </div>
)

export default Submissions
