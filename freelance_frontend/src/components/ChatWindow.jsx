import React, { useEffect, useState, useRef, useCallback } from "react";
import websocketService from "../services/websocketService";
import axiosInstance from "../services/axiosInstance";
import { FiSend, FiMessageSquare, FiWifi, FiWifiOff } from "react-icons/fi";
import { useAuth } from "../context/AuthContext";

const ChatWindow = ({ selectedChat }) => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [connected, setConnected] = useState(false);
  const [loadingHistory, setLoadingHistory] = useState(false);
  const bottomRef = useRef();

  const { user, loading: authLoading } = useAuth(); // <-- consume loading
  const userEmailRef = useRef(user?.email);

  useEffect(() => {
    userEmailRef.current = user?.email;
  }, [user]);

  const normalizeMessage = useCallback((m) => {
    const senderEmail =
      m.senderEmail ||
      (m.sender && typeof m.sender === "object" ? m.sender.email : null) ||
      (typeof m.sender === "string" ? m.sender : null) ||
      "";

    const receiverEmail =
      m.receiverEmail ||
      (m.receiver && typeof m.receiver === "object" ? m.receiver.email : null) ||
      (typeof m.receiver === "string" ? m.receiver : null) ||
      "";

    return { ...m, senderEmail, receiverEmail };
  }, []);

  const loadHistory = useCallback(async () => {
    if (!selectedChat) return;
    setLoadingHistory(true);
    try {
      const res = await axiosInstance.get(`/api/chat/job/${selectedChat.jobId}`);
      const allMessages = (res.data || []).map(normalizeMessage);

      const myEmail = userEmailRef.current;
      const filtered = allMessages.filter((m) => {
        const participants = [m.senderEmail, m.receiverEmail];
        return (
          participants.includes(myEmail) &&
          participants.includes(selectedChat.receiverEmail)
        );
      });

      setMessages(filtered);
    } catch (err) {
      console.error("Failed to load chat history:", err);
    } finally {
      setLoadingHistory(false);
    }
  }, [selectedChat, normalizeMessage]);

  useEffect(() => {
    // Don't connect until auth is ready and user is known
    if (authLoading || !selectedChat || !user?.email) return;

    setMessages([]);
    loadHistory();

    const handleIncoming = (msg) => {
      const myEmail = userEmailRef.current;
      const normalized = normalizeMessage(msg);

      const isRelevant =
        (normalized.senderEmail === myEmail &&
          normalized.receiverEmail === selectedChat.receiverEmail) ||
        (normalized.senderEmail === selectedChat.receiverEmail &&
          normalized.receiverEmail === myEmail);

      if (!isRelevant) return;

      setMessages((prev) => {
        if (normalized.id && prev.some((m) => m.id === normalized.id)) return prev;

        const withoutOptimistic = prev.filter(
          (m) =>
            !(
              m._optimistic &&
              m.content === normalized.content &&
              m.senderEmail === myEmail
            )
        );
        return [...withoutOptimistic, normalized];
      });
    };

    websocketService.connect(handleIncoming, setConnected);


    return () => {
    };
  }, [selectedChat, authLoading, user?.email]); // <-- depend on auth state

  useEffect(() => {
    return () => {
      websocketService.disconnect();
    };
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = () => {
    if (!input.trim()) return;

    const myEmail = userEmailRef.current;

    if (!myEmail) {
      console.error("❌ No user email found — cannot send");
      return;
    }

    if (!websocketService.isConnected()) {
      console.error("❌ WebSocket not connected");
      return;
    }

    const msg = {
      senderEmail: myEmail,
      receiverEmail: selectedChat.receiverEmail,
      jobId: selectedChat.jobId,
      content: input,
    };

    const sent = websocketService.sendMessage(msg);

    if (sent) {
      setMessages((prev) => [
        ...prev,
        {
          content: input,
          senderEmail: myEmail,
          receiverEmail: selectedChat.receiverEmail,
          _optimistic: true,
        },
      ]);
      setInput("");
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  if (!selectedChat) return null;

  // Wait for auth to finish restoring from localStorage
  if (authLoading) {
    return (
      <div className="flex flex-col h-full bg-white rounded-2xl items-center justify-center text-gray-400 text-sm gap-2">
        <div className="w-5 h-5 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
        <span>Loading session...</span>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-white rounded-2xl overflow-hidden">

      {/* Header */}
      <div className="flex items-center gap-3 px-5 py-4 border-b border-gray-100 bg-white flex-shrink-0">
        <div className="w-9 h-9 bg-gradient-to-br from-primary to-green-700 rounded-xl flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
          {(selectedChat.receiverEmail || "U").charAt(0).toUpperCase()}
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-bold text-gray-900 text-sm leading-tight truncate">
            {selectedChat.receiverEmail}
          </p>
          {selectedChat.jobTitle && (
            <p className="text-xs text-gray-400 truncate">{selectedChat.jobTitle}</p>
          )}
        </div>
        <div className="flex items-center gap-1.5 flex-shrink-0">
          {connected ? (
            <>
              <FiWifi size={13} className="text-emerald-500" />
              <span className="text-xs text-emerald-600 font-medium">Live</span>
            </>
          ) : (
            <>
              <FiWifiOff size={13} className="text-amber-500" />
              <span className="text-xs text-amber-600 font-medium">Connecting...</span>
            </>
          )}
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-5 space-y-3 bg-slate-50">
        {loadingHistory && (
          <div className="flex justify-center py-4">
            <div className="w-5 h-5 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
          </div>
        )}

        {!loadingHistory && messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-center py-10">
            <div className="w-12 h-12 bg-white border border-gray-200 rounded-2xl flex items-center justify-center mb-3">
              <FiMessageSquare className="text-gray-300" size={20} />
            </div>
            <p className="text-gray-400 text-sm">No messages yet. Start the conversation!</p>
          </div>
        )}

        {messages.map((m, i) => {
          const isMe = m.senderEmail === userEmailRef.current;
          return (
            <div key={m.id || i} className={`flex ${isMe ? "justify-end" : "justify-start"}`}>
              {!isMe && (
                <div className="w-7 h-7 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center text-white text-xs font-bold mr-2 flex-shrink-0 mt-0.5">
                  {m.senderEmail?.[0]?.toUpperCase()}
                </div>
              )}
              <div
                className={`px-4 py-2.5 rounded-2xl max-w-xs lg:max-w-sm text-sm leading-relaxed break-words ${
                  isMe
                    ? "bg-primary text-white rounded-br-sm"
                    : "bg-white text-gray-900 border border-gray-200 rounded-bl-sm shadow-sm"
                } ${m._optimistic ? "opacity-60" : ""}`}
              >
                {m.content}
              </div>
            </div>
          );
        })}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="px-4 py-3 bg-white border-t border-gray-100 flex gap-2 items-center flex-shrink-0">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          className="flex-1 bg-gray-50 border-2 border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-primary focus:bg-white transition-all"
          placeholder="Type a message... (Enter to send)"
        />
        <button
          onClick={sendMessage}
          disabled={!input.trim()}
          className="w-10 h-10 bg-primary hover:bg-green-700 disabled:opacity-40 disabled:cursor-not-allowed text-white rounded-xl flex items-center justify-center transition flex-shrink-0"
        >
          <FiSend size={16} />
        </button>
      </div>

    </div>
  );
};

export default ChatWindow;