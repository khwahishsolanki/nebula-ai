"use client";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Sparkles, RotateCcw, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { AI_CHAT_MESSAGES, MOCK_USER } from "@/lib/mock-data";
import type { ChatMessage } from "@/types";

const MOCK_RESPONSES: Record<string, string> = {
  default: "The celestial patterns around your query are fascinating. Let me consult the planetary ephemeris... {sign} energy is particularly heightened right now, suggesting a time of {theme}. The stars encourage you to trust your intuition on this matter.",
  love: "Venus, the planet of love and beauty, whispers profound insights about your heart's journey. For a {sign}, relationships are {desc}. The current Venus transit suggests {advice}.",
  career: "Saturn, master of ambition and discipline, holds the key to your professional destiny. Your natal chart reveals exceptional gifts in {area}. The upcoming Jupiter transit in your 10th house signals significant career opportunities on the horizon.",
  chart: "Your natal chart is a cosmic symphony of planetary energies. With {asc} rising, you present yourself to the world with {quality}. Your {sun} Sun illuminates your core identity while your {moon} Moon governs your emotional landscape.",
  mercury: "Mercury, messenger of the cosmos, governs your mind and communication style. Right now, Mercury's position amplifies your mental acuity — this is an excellent time for contracts, negotiations, and important conversations.",
};

const QUICK_PROMPTS = [
  "What does my birth chart reveal?",
  "How is Venus affecting my love life?",
  "When is my next lucky period?",
  "What are my karmic lessons?",
  "Explain Mercury retrograde's impact",
];

function generateResponse(msg: string): string {
  const lower = msg.toLowerCase();
  if (lower.includes("love") || lower.includes("relationship") || lower.includes("partner")) {
    return `Venus, the planet of love, is whispering secrets about your ${MOCK_USER.sign} heart right now. For a ${MOCK_USER.sign}, relationships thrive when you lead with authentic passion and allow vulnerability. The current Venus transit through your 7th house suggests a meaningful connection is either deepening or approaching. Trust the fire within you — your magnetic {quality} draws exactly the soul you need. Open your heart to the cosmic invitation. ✨`;
  }
  if (lower.includes("career") || lower.includes("job") || lower.includes("work")) {
    return `Saturn and Jupiter are conspiring magnificently in your career sector. As a ${MOCK_USER.sign}, your natural leadership and creative vision are your greatest professional assets. The upcoming Jupiter transit in your 10th house — the house of career and public recognition — signals a powerful expansion phase beginning within the next lunar cycle. This is the moment to step boldly into your full professional potential. The cosmos fully support your ambitions. 🌟`;
  }
  if (lower.includes("chart") || lower.includes("natal") || lower.includes("birth")) {
    return `Your natal chart is a breathtaking cosmic blueprint unique to the exact moment you drew your first breath. With your ${MOCK_USER.sign} Sun illuminating your 5th house of creativity and joy, you were born to shine and express. Your Cancer Moon in the 4th house adds extraordinary emotional depth and intuitive wisdom. The Aries Ascendant gives you an unmistakable boldness — the world sees you as a pioneer. Every planet in your chart tells part of your soul's magnificent story. Which planetary placement would you like to explore more deeply? 🔮`;
  }
  if (lower.includes("mercury") || lower.includes("retrograde")) {
    return `Ah, the cosmic trickster! Mercury retrograde is often misunderstood — rather than a time of chaos, it's an invitation for deep reflection and revision. For ${MOCK_USER.sign}, this period illuminates anything left unfinished or unspoken. Old connections resurface for karmic completion, and projects benefit from a thoughtful second look. Mercury rules communication, technology, and travel — so backup your devices, read the fine print twice, and embrace the contemplative energy. The cosmos are giving you permission to slow down and reconsider. 💫`;
  }
  if (lower.includes("lucky") || lower.includes("fortune") || lower.includes("timing")) {
    return `The cosmic tides of fortune are shifting in your favor, dear ${MOCK_USER.sign}! Jupiter, the great benefic, is approaching a harmonious trine to your natal Sun within the next 40 days — this represents one of the most auspicious windows of your year. Your power hours this week: early mornings and the hours just after sunset. Your lucky days: Tuesday and Sunday. Most importantly, the universe rewards bold, decisive action from you right now. What dream have you been hesitating to pursue? This is your cosmic green light. ⭐`;
  }
  return `The stars hold profound wisdom about your inquiry, dear cosmic traveler. As a ${MOCK_USER.sign}, you are gifted with unique celestial gifts that make you naturally suited to navigate this exact question. The current planetary alignments — particularly the dance between Jupiter and Saturn — are creating an extraordinary window of opportunity and growth. Your intuition is your most powerful compass right now. What specific aspect of this cosmic journey would you like to explore more deeply? The universe has much to reveal. ✨🌙`;
}

export default function ChatPage() {
  const [messages, setMessages] = useState<ChatMessage[]>(AI_CHAT_MESSAGES as ChatMessage[]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, thinking]);

  const sendMessage = async (text?: string) => {
    const content = text || input.trim();
    if (!content || thinking) return;
    setInput("");
    setMessages(prev => [...prev, { role: "user", content, timestamp: new Date() }]);
    setThinking(true);
    await new Promise(r => setTimeout(r, 1500 + Math.random() * 1000));
    const response = generateResponse(content);
    setMessages(prev => [...prev, { role: "assistant", content: response, timestamp: new Date() }]);
    setThinking(false);
  };

  const resetChat = () => setMessages(AI_CHAT_MESSAGES as ChatMessage[]);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 h-[calc(100vh-64px-96px)] md:h-[calc(100vh-64px)] flex flex-col">
      {/* Header */}
      <motion.div className="flex items-center justify-between mb-4 flex-shrink-0" initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <div>
          <Badge variant="cosmic" className="mb-1">AI Astrologer</Badge>
          <h1 className="font-display text-3xl text-white">
            Ask <span className="gradient-text italic">Nebula</span>
          </h1>
        </div>
        <Button variant="glass" size="sm" onClick={resetChat} className="gap-2">
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </Button>
      </motion.div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto space-y-4 pr-2 min-h-0">
        <AnimatePresence initial={false}>
          {messages.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex gap-3 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
            >
              {msg.role === "assistant" && (
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-purple-700 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Sparkles className="w-4 h-4 text-white" />
                </div>
              )}
              <div className={`max-w-[80%] ${msg.role === "user" ? "order-first" : ""}`}>
                <div className={`rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                  msg.role === "user"
                    ? "bg-gradient-to-br from-violet-600 to-purple-700 text-white rounded-tr-sm"
                    : "glass border border-white/8 text-white/80 rounded-tl-sm"
                }`}>
                  {msg.content}
                </div>
                {msg.timestamp && (
                  <div className={`text-xs text-white/20 mt-1 ${msg.role === "user" ? "text-right" : "text-left"}`}>
                    {msg.timestamp.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })}
                  </div>
                )}
              </div>
              {msg.role === "user" && (
                <Avatar className="w-8 h-8 flex-shrink-0 mt-0.5">
                  <AvatarFallback className="text-xs">{MOCK_USER.avatar}</AvatarFallback>
                </Avatar>
              )}
            </motion.div>
          ))}
        </AnimatePresence>

        {thinking && (
          <motion.div className="flex gap-3" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-purple-700 flex items-center justify-center flex-shrink-0">
              <Sparkles className="w-4 h-4 text-white animate-pulse" />
            </div>
            <div className="glass border border-white/8 rounded-2xl rounded-tl-sm px-4 py-3">
              <div className="flex gap-1 items-center h-5">
                {[0, 1, 2].map(i => (
                  <motion.div
                    key={i}
                    className="w-1.5 h-1.5 rounded-full bg-purple-400"
                    animate={{ y: [0, -6, 0] }}
                    transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        )}
        <div ref={endRef} />
      </div>

      {/* Quick prompts */}
      <div className="flex gap-2 overflow-x-auto py-3 flex-shrink-0 scrollbar-hide">
        {QUICK_PROMPTS.map(p => (
          <button
            key={p}
            onClick={() => sendMessage(p)}
            className="glass text-white/50 hover:text-white text-xs px-3 py-1.5 rounded-full border border-white/8 hover:border-white/20 whitespace-nowrap transition-all flex-shrink-0"
          >
            {p}
          </button>
        ))}
      </div>

      {/* Input */}
      <div className="flex gap-3 flex-shrink-0">
        <div className="flex-1 relative">
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === "Enter" && !e.shiftKey && sendMessage()}
            placeholder="Ask the stars anything..."
            className="w-full h-12 rounded-xl border border-white/10 bg-white/5 px-4 text-sm text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all"
          />
        </div>
        <Button
          variant="cosmic" size="icon"
          className="h-12 w-12 rounded-xl"
          onClick={() => sendMessage()}
          disabled={!input.trim() || thinking}
        >
          <Send className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
