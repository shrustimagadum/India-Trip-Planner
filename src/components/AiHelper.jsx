import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const AiHelper = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "Hello! I am your Aetheria AI Helper. Ask me anything about destinations, budget planning, weather, packing lists, or hotels in India! ✈️",
    },
  ]);
  const [inputText, setInputText] = useState("");
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, loading]);

  const parseMarkdown = (text) => {
    // Basic markdown formatting helper for bold and bullets
    const lines = text.split("\n");
    return lines.map((line, idx) => {
      let formatted = line;
      // Bold formatting **text** -> <strong>text</strong>
      formatted = formatted.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
      // Bullet points - item or * item -> • item
      if (formatted.startsWith("- ") || formatted.startsWith("* ")) {
        return (
          <li key={idx} className="ml-4 list-disc text-gray-300 my-1" dangerouslySetInnerHTML={{ __html: formatted.substring(2) }} />
        );
      }
      return (
        <p key={idx} className="text-gray-300 my-1.5 min-h-[1rem]" dangerouslySetInnerHTML={{ __html: formatted }} />
      );
    });
  };

  const handleSend = async (e) => {
    e.preventDefault();
    if (!inputText.trim() || loading) return;

    const userMessage = { role: "user", content: inputText };
    setMessages((prev) => [...prev, userMessage]);
    setInputText("");
    setLoading(true);

    try {
      const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${import.meta.env.VITE_GROQ_API_KEY}`,
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          messages: [
            {
              role: "system",
              content: "You are Aetheria AI, a helpful, premium travel assistant helper for tourists visiting India. You can suggest itineraries, budget breakdowns, weather advice, packing lists, hotels, and general travel tips for cities in India. Keep answers concise, beautiful, formatted with bullet points where appropriate, and highly engaging.",
            },
            ...messages.map((m) => ({ role: m.role, content: m.content })),
            userMessage,
          ],
        }),
      });

      const data = await response.json();
      if (data.choices && data.choices[0]) {
        const reply = data.choices[0].message.content;
        setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
      } else {
        setMessages((prev) => [
          ...prev,
          { role: "assistant", content: "Sorry, I encountered an issue. Please try again." },
        ]);
      }
    } catch (err) {
      console.error("AI Assistant Error:", err);
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "Failed to connect to AI server. Please check your internet connection." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className="w-[360px] md:w-[400px] h-[500px] rounded-[32px] bg-[#0f1013]/95 border border-white/10 backdrop-blur-2xl shadow-2xl flex flex-col overflow-hidden mb-4"
          >
            {/* Chat Header */}
            <div className="p-5 bg-gradient-to-r from-purple-900/60 to-cyan-900/60 border-b border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-purple-500 to-cyan-400 flex items-center justify-center text-xl shadow-inner">
                    🤖
                  </div>
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border border-[#0f1013] rounded-full"></span>
                </div>
                <div>
                  <h3 className="font-bold text-sm bg-gradient-to-r from-purple-300 to-cyan-200 bg-clip-text text-transparent">
                    Aetheria AI Helper
                  </h3>
                  <p className="text-[10px] text-gray-400">Online & Ready to Help</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-gray-400 hover:text-white transition duration-200"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Messages Pane */}
            <div className="flex-1 p-5 overflow-y-auto space-y-4 scrollbar-thin scrollbar-thumb-purple-900/40 scrollbar-track-transparent">
              {messages.map((msg, index) => (
                <div
                  key={index}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[80%] rounded-[24px] p-4 text-sm shadow-md leading-relaxed ${
                      msg.role === "user"
                        ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-br-none"
                        : "bg-white/5 border border-white/5 text-gray-200 rounded-bl-none"
                    }`}
                  >
                    {msg.role === "user" ? (
                      <p>{msg.content}</p>
                    ) : (
                      <div className="space-y-1">{parseMarkdown(msg.content)}</div>
                    )}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="bg-white/5 border border-white/5 text-gray-200 rounded-[24px] rounded-bl-none p-4 flex items-center space-x-1.5 shadow-md">
                    <span className="w-2 h-2 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></span>
                    <span className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></span>
                    <span className="w-2 h-2 bg-purple-300 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></span>
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Input Form */}
            <form onSubmit={handleSend} className="p-4 bg-[#141518]/50 border-t border-white/5 flex gap-2">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Ask me about Goa, packing lists..."
                className="flex-1 h-12 px-4 rounded-xl bg-white/5 border border-white/10 text-white text-sm outline-none focus:border-purple-500/50 transition duration-200 placeholder-gray-500"
              />
              <button
                type="submit"
                disabled={loading || !inputText.trim()}
                className="h-12 w-12 rounded-xl bg-purple-600 hover:bg-purple-700 disabled:bg-purple-600/30 flex items-center justify-center transition duration-200 text-white shadow-lg active:scale-95"
              >
                <svg className="w-5 h-5 transform rotate-90" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="w-14 h-14 rounded-full bg-gradient-to-tr from-purple-600 via-indigo-600 to-cyan-500 flex items-center justify-center shadow-[0_0_20px_rgba(124,58,237,0.5)] hover:shadow-[0_0_30px_rgba(124,58,237,0.8)] border border-white/10 text-2xl text-white transition duration-300 relative"
      >
        <span className="animate-pulse">🤖</span>
        <span className="absolute -top-1 -right-1 flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-cyan-500"></span>
        </span>
      </motion.button>
    </div>
  );
};

export default AiHelper;
