import React from 'react'
import Navbar from '../components/Navbar'
import { Toaster } from 'react-hot-toast'

const MainLayout = ({ children }) => {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#f8faf9]">
        {children}
      </main>
      <footer className="bg-white border-t border-gray-100 py-8 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center space-x-2">
              <div className="w-7 h-7 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white text-xs font-bold">F</span>
              </div>
              <span className="font-display font-bold text-gray-800">FreelanceHub</span>
            </div>
            <p className="text-sm text-gray-400">© {new Date().getFullYear()} FreelanceHub. Connect, Work, Grow.</p>
            <div className="flex space-x-6">
              {['About', 'Privacy', 'Terms'].map(link => (
                <a key={link} href="#" className="text-sm text-gray-400 hover:text-primary transition-colors">{link}</a>
              ))}
            </div>
          </div>
        </div>
      </footer>
      <Toaster
        position="top-right"
        toastOptions={{
          style: { fontFamily: 'DM Sans, sans-serif', fontSize: '14px', borderRadius: '10px', border: '1px solid #e5e7eb' },
          success: { iconTheme: { primary: '#00B14F', secondary: 'white' } },
        }}
      />
    </>
  )
}

export default MainLayout
