import React, { useEffect, useState, useCallback } from "react"
import axiosInstance from "../services/axiosInstance"
import ChatWindow from "../components/ChatWindow"
import { FiMessageSquare, FiBriefcase, FiSend, FiRefreshCw } from "react-icons/fi"

const ConversationItem = ({ c, isSelected, onClick, color }) => (
  <div
    onClick={onClick}
    className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all duration-150 ${
      isSelected
        ? "bg-green-50 border border-primary/20"
        : "hover:bg-gray-50 border border-transparent"
    }`}
  >
    <div
      className={`w-10 h-10 ${color} text-white flex items-center justify-center rounded-xl font-bold text-sm flex-shrink-0`}
    >
      {(c.receiverEmail || "U").charAt(0).toUpperCase()}
    </div>
    <div className="min-w-0 flex-1">
      {/* BUG FIX: ConversationResponse from backend has receiverEmail field.
          The old code showed c.email (which doesn't exist) falling back to c.receiverEmail.
          Backend ConversationResponse only has: jobId, receiverEmail, jobTitle, type.
          So always use c.receiverEmail as the display name. */}
      <p className="font-semibold text-gray-900 text-sm truncate">
        {c.receiverEmail || "Unknown"}
      </p>
      <p className="text-xs text-gray-400 truncate">{c.jobTitle}</p>
    </div>
    {isSelected && (
      <div className="w-2 h-2 rounded-full bg-primary ml-auto flex-shrink-0" />
    )}
  </div>
)

const Chat = () => {
  const [applied, setApplied] = useState([])
  const [myJobs, setMyJobs] = useState([])
  const [selectedChat, setSelectedChat] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const loadConversations = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await axiosInstance.get("/api/chat/conversations")
      const appliedJobs = []
      const myPostedJobs = []

      // Deduplicate by jobId+receiverEmail
      const uniqueMap = new Map()
      res.data.forEach((c) => {
        const key = `${c.jobId}-${c.receiverEmail}`
        if (!uniqueMap.has(key)) uniqueMap.set(key, c)
      })

      Array.from(uniqueMap.values()).forEach((c) => {
        if (c.type === "APPLIED_JOB") appliedJobs.push(c)
        else myPostedJobs.push(c)
      })

      setApplied(appliedJobs)
      setMyJobs(myPostedJobs)
    } catch (err) {
      console.error("Failed to load conversations:", err)
      setError("Could not load conversations. Please try again.")
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadConversations()
  }, [loadConversations])

  const totalConversations = applied.length + myJobs.length

  return (
    <div className="min-h-screen bg-[#f8faf9]">
      {/* Page header */}
      <div className="bg-white border-b border-gray-100 py-6 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Messages</h1>
            <p className="text-gray-500 text-sm mt-0.5">
              {loading
                ? "Loading conversations..."
                : `${totalConversations} conversation${totalConversations !== 1 ? "s" : ""}`}
            </p>
          </div>
          <button
            onClick={loadConversations}
            disabled={loading}
            className="flex items-center gap-2 px-3 py-2 text-sm text-gray-500 hover:text-gray-800 hover:bg-gray-100 rounded-xl transition disabled:opacity-40"
          >
            <FiRefreshCw size={14} className={loading ? "animate-spin" : ""} />
            Refresh
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex gap-5 h-[calc(100vh-200px)] min-h-[500px]">

          {/* Sidebar */}
          <div className="w-72 flex-shrink-0 flex flex-col gap-4 overflow-y-auto">

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 text-xs px-4 py-3 rounded-xl">
                {error}
              </div>
            )}

            {/* Applied Jobs */}
            <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-gray-100">
                <div className="w-6 h-6 rounded-lg bg-green-50 flex items-center justify-center">
                  <FiSend size={12} className="text-primary" />
                </div>
                <span className="text-sm font-semibold text-gray-800">Applied Jobs</span>
                {applied.length > 0 && (
                  <span className="ml-auto text-xs text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded-full">
                    {applied.length}
                  </span>
                )}
              </div>
              <div className="p-2 space-y-1">
                {loading ? (
                  <div className="space-y-2 p-1">
                    {[1, 2].map((i) => (
                      <div key={i} className="h-14 bg-gray-100 rounded-xl animate-pulse" />
                    ))}
                  </div>
                ) : applied.length === 0 ? (
                  <p className="text-xs text-gray-400 text-center py-4">
                    No conversations yet
                  </p>
                ) : (
                  applied.map((c, i) => (
                    <ConversationItem
                      key={`applied-${c.jobId}-${c.receiverEmail}`}
                      c={c}
                      isSelected={
                        selectedChat?.jobId === c.jobId &&
                        selectedChat?.receiverEmail === c.receiverEmail
                      }
                      onClick={() => setSelectedChat(c)}
                      color="bg-gradient-to-br from-primary to-green-700"
                    />
                  ))
                )}
              </div>
            </div>

            {/* My Posted Jobs */}
            <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-gray-100">
                <div className="w-6 h-6 rounded-lg bg-blue-50 flex items-center justify-center">
                  <FiBriefcase size={12} className="text-blue-500" />
                </div>
                <span className="text-sm font-semibold text-gray-800">My Posted Jobs</span>
                {myJobs.length > 0 && (
                  <span className="ml-auto text-xs text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded-full">
                    {myJobs.length}
                  </span>
                )}
              </div>
              <div className="p-2 space-y-1">
                {loading ? (
                  <div className="space-y-2 p-1">
                    {[1, 2].map((i) => (
                      <div key={i} className="h-14 bg-gray-100 rounded-xl animate-pulse" />
                    ))}
                  </div>
                ) : myJobs.length === 0 ? (
                  <p className="text-xs text-gray-400 text-center py-4">
                    No conversations yet
                  </p>
                ) : (
                  myJobs.map((c, i) => (
                    <ConversationItem
                      key={`myjob-${c.jobId}-${c.receiverEmail}`}
                      c={c}
                      isSelected={
                        selectedChat?.jobId === c.jobId &&
                        selectedChat?.receiverEmail === c.receiverEmail
                      }
                      onClick={() => setSelectedChat(c)}
                      color="bg-gradient-to-br from-blue-500 to-blue-700"
                    />
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Chat window */}
          <div className="flex-1 bg-white rounded-2xl border border-gray-100 overflow-hidden">
            {selectedChat ? (
              // BUG FIX: Pass key={jobId+receiverEmail} so React fully remounts
              // ChatWindow when switching conversations, preventing stale state.
              <ChatWindow
                key={`${selectedChat.jobId}-${selectedChat.receiverEmail}`}
                selectedChat={selectedChat}
              />
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-center px-6">
                <div className="w-16 h-16 rounded-2xl bg-gray-100 flex items-center justify-center mb-4">
                  <FiMessageSquare size={28} className="text-gray-300" />
                </div>
                <h3 className="font-bold text-gray-800 text-lg mb-2">
                  Select a conversation
                </h3>
                <p className="text-gray-400 text-sm max-w-xs">
                  Choose a conversation from the left to start messaging
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Chat
