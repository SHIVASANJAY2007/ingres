import { useState } from 'react';
import { Bot, Send, Mic, Cpu } from 'lucide-react';
import { motion } from 'framer-motion';

// Change 'webhook-test' to 'webhook' for production
const N8N_WEBHOOK_URL =
  import.meta.env.VITE_N8N_URL || 'http://localhost:5678/webhook/ingres-chat';

const sendMessageToIngres = async (userText: string): Promise<string> => {
  try {
    const response = await fetch(N8N_WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chatInput: userText }), // Matches your n8n expression
    });

    if (!response.ok) throw new Error("Data Core unreachable.");

    const data = await response.json();
    console.log("Response from n8n:", data);

    // n8n AI Agents can return either an array of objects or a plain object.
    // When using an AI Agent node, the text comes back as: [{ output: "..." }]
    if (Array.isArray(data) && data.length > 0) {
      return data[0].output ?? data[0].text ?? data[0].message ?? "No response from server.";
    } else {
      return data.output ?? data.text ?? data.message ?? "No response from server.";
    }
  } catch (error) {
    console.error("INGRES Connection Error:", error);
    return "The Data Core is currently offline. Please try again later.";
  }
};
// ─────────────────────────────────────────────────────────────────────────────

export const AIAssistant = () => {
  const [query, setQuery] = useState('');
  const [messages, setMessages] = useState<{role: 'user' | 'ai', content: string}[]>([
    { role: 'ai', content: 'Welcome to the command center. I have access to 50 years of hydrological data. How can I assist you today?' }
  ]);
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = async () => {
    if (!query.trim()) return;

    const userText = query;
    setMessages(prev => [...prev, { role: 'user', content: userText }]);
    setQuery('');
    setIsLoading(true);

    const aiReply = await sendMessageToIngres(userText);
    setMessages(prev => [...prev, { role: 'ai', content: aiReply }]);
    setIsLoading(false);
  };

  return (
    <div id="ai-assistant" className="relative py-40 overflow-hidden bg-black">
      {/* Animated Background Mesh */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-full blur-[150px] animate-pulse" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4">
        <div className="text-center mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-white/5 border border-white/10 text-blue-300 text-sm font-medium uppercase tracking-widest mb-8 backdrop-blur-md"
          >
            <Cpu size={14} className="text-blue-400" />
            Neural Engine 2.0
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight"
          >
            Talk to the <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400">
              Data Core
            </span>
          </motion.h2>
        </div>

        {/* Futuristic Chat Interface */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative max-w-3xl mx-auto"
        >
          {/* Glowing Border */}
          <div className="absolute -inset-[1px] bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-3xl opacity-50 blur-sm" />
          
          <div className="relative bg-slate-950/90 backdrop-blur-2xl rounded-3xl overflow-hidden shadow-2xl">
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/5 bg-white/5">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-2 h-2 absolute top-0 right-0 bg-green-500 rounded-full animate-ping" />
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center">
                    <Bot size={20} className="text-white" />
                  </div>
                </div>
                <div>
                  <div className="text-white font-medium text-sm">INGRES AI</div>
                  <div className="text-slate-500 text-xs">System Online</div>
                </div>
              </div>
              <div className="flex gap-2">
                <div className="w-2 h-2 rounded-full bg-red-500/20" />
                <div className="w-2 h-2 rounded-full bg-yellow-500/20" />
                <div className="w-2 h-2 rounded-full bg-green-500/20" />
              </div>
            </div>

            {/* Chat Area */}
            <div className="h-80 p-6 flex flex-col relative">
              <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-5 pointer-events-none" />
              
              <div className="flex-1 overflow-y-auto flex flex-col space-y-4 pr-2">
                {messages.map((msg, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, x: msg.role === 'ai' ? -20 : 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3 }}
                    className={`flex gap-4 max-w-[85%] ${msg.role === 'user' ? 'ml-auto flex-row-reverse' : ''}`}
                  >
                    <div className={`p-4 rounded-2xl text-sm leading-relaxed backdrop-blur-sm ${
                      msg.role === 'ai' 
                        ? 'rounded-tl-none bg-white/5 border border-white/10 text-slate-300' 
                        : 'rounded-tr-none bg-blue-600 text-white shadow-[0_0_20px_-5px_rgba(37,99,235,0.5)]'
                    }`}>
                      <p>{msg.content}</p>
                    </div>
                  </motion.div>
                ))}
                
                {isLoading && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex gap-4 max-w-[85%]"
                  >
                    <div className="p-4 rounded-2xl rounded-tl-none bg-white/5 border border-white/10 text-slate-300 text-sm leading-relaxed backdrop-blur-sm flex gap-2">
                      <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" />
                      <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce [animation-delay:0.2s]" />
                      <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce [animation-delay:0.4s]" />
                    </div>
                  </motion.div>
                )}
              </div>
            </div>

            {/* Input */}
            <div className="p-4 bg-black/20 border-t border-white/5">
              <div className="relative group">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl opacity-0 group-focus-within:opacity-100 transition duration-500 blur opacity-20" />
                <div className="relative flex items-center bg-slate-900 rounded-xl overflow-hidden border border-white/10">
                  <input 
                    id="chat-input"
                    type="text" 
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    placeholder="Ask anything..." 
                    disabled={isLoading}
                    className="w-full bg-transparent py-4 pl-6 pr-24 text-white placeholder-slate-600 focus:outline-none disabled:opacity-50"
                  />
                  <div className="absolute right-2 flex items-center gap-2">
                    <button className="p-2 text-slate-500 hover:text-white transition-colors">
                      <Mic size={18} />
                    </button>
                    <button 
                      onClick={handleSend}
                      disabled={isLoading}
                      className="p-2 bg-white text-black rounded-lg hover:scale-105 transition-transform disabled:opacity-50 disabled:hover:scale-100"
                    >
                      <Send size={18} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
