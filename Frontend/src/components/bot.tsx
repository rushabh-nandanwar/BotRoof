import { useState, useRef, useEffect } from "react"
import axios from "axios"

interface Message {
  text: string;
  sender: "user" | "bot";
}

const Bot = () => {

  const [message, setMessage] = useState<Message[]>([])
  const [input, setInput] = useState("")
  const [loader, setLoader] = useState(false)

  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [message, loader])

  const handleSendMessage = async () => {
    if (!input.trim()) return;
    setLoader(true)
    try {
      const response = await axios.post("http://localhost:4001/api/v1/chatbot/message", {
        text: input,
      })
      if (response.status === 200) {
        setMessage([...message, { text: response.data.userMessage, sender: "user" }, { text: response.data.botMessage, sender: "bot" }]);
        setInput("");
      }
    } catch (error) {
      console.error("Error sending message:", error);
    } finally {
      setLoader(false);
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleSendMessage();
    }
  }

  return (
    <div className="flex flex-col h-screen bg-[#0a0a0a] text-white font-sans">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 border-b border-zinc-800 bg-[#0a0a0a] sticky top-0 z-10">
        <h1 className="text-xl font-bold tracking-tight">BotRoof</h1>
        <div className="relative group">
          <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center cursor-pointer hover:bg-zinc-700 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
          </div>

          {/* Profile Hover Card */}
          <div className="absolute right-0 mt-2 w-64 bg-[#141414]/90 backdrop-blur-xl border border-zinc-800 rounded-2xl p-4 shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 transform origin-top-right group-hover:translate-y-0 translate-y-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-green-500/10 flex items-center justify-center text-green-500">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
              </div>
              <div>
                <h3 className="font-semibold text-zinc-100">Guest User</h3>
                <p className="text-xs text-zinc-500">Beta Tester</p>
              </div>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between py-1 border-b border-zinc-800/50">
                <span className="text-zinc-500">Status</span>
                <span className="text-green-500 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
                  Active
                </span>
              </div>
              <div className="flex justify-between py-1 border-b border-zinc-800/50">
                <span className="text-zinc-500">Join Date</span>
                <span className="text-zinc-300">Feb 2026</span>
              </div>
            </div>
            <button className="w-full mt-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-100 rounded-xl text-xs font-medium transition-colors">
              View Profile
            </button>
          </div>
        </div>
      </header>

      {/* Chat Area */}
      <main className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
        {message.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center space-y-2 opacity-80">
            <p className="text-lg font-medium">👋 Hi, I'm <span className="text-green-500 font-semibold">BotRoof
              </span>.</p>
          </div>
        ) : (
          <div className="max-w-3xl mx-auto space-y-6">
            {message.map((msg, index) => (
              <div
                key={index}
                className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] md:max-w-[70%] p-4 rounded-2xl ${msg.sender === "user"
                    ? "bg-zinc-800 text-zinc-100 rounded-tr-none"
                    : "bg-[#141414] border border-zinc-800 text-zinc-300 rounded-tl-none"
                    }`}
                >
                  <p className="leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                </div>
              </div>
            ))}
            {loader && (
              <div className="flex justify-start">
                <div className="bg-[#141414] border border-zinc-800 p-4 rounded-2xl rounded-tl-none">
                  <div className="flex space-x-1">
                    <div className="w-1.5 h-1.5 bg-zinc-500 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                    <div className="w-1.5 h-1.5 bg-zinc-500 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                    <div className="w-1.5 h-1.5 bg-zinc-500 rounded-full animate-bounce"></div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        <div ref={bottomRef} />
      </main>

      {/* Footer / Input */}
      <footer className="p-4 md:p-6 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a] to-transparent">
        <div className="max-w-4xl mx-auto relative group">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder="Ask BotSpoof..."
            className="w-full bg-[#141414] border border-zinc-800 rounded-2xl py-4 px-6 pr-24 focus:outline-none focus:ring-1 focus:ring-green-500/50 focus:border-green-500/50 transition-all placeholder:text-zinc-600"
          />
          <button
            onClick={handleSendMessage}
            disabled={!input.trim() || loader}
            className="absolute right-2 top-2 bottom-2 px-6 bg-green-600 hover:bg-green-500 disabled:bg-zinc-800 disabled:text-zinc-600 text-white font-semibold rounded-xl transition-all active:scale-95"
          >
            Send
          </button>
        </div>
      </footer>
    </div>
  )
}


export default Bot