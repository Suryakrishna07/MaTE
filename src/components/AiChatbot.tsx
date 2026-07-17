import { useState, useEffect, useRef } from 'react';
import { Bot, User, Send, Sparkles, MessageSquare, Plus, Clock, CloudSun, CreditCard } from 'lucide-react';
import { Message, FoodItem } from '../types';
import { FOOD_ITEMS } from '../data';

interface AiChatbotProps {
  onAddFoodToCart: (item: FoodItem) => void;
  userBudget: number;
  userHostel: string;
  currentWeather: string;
  currentTimeOfDay: string;
}

export default function AiChatbot({
  onAddFoodToCart,
  userBudget,
  userHostel,
  currentWeather,
  currentTimeOfDay,
}: AiChatbotProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'init',
      text: "Hey! I am your campus AI food buddy, MaTE! 🎓 Ready to rescue you from boring hostel food or intense study slumps. What can I help you order today?",
      sender: 'bot',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      suggestions: [
        "Suggest study fuel under ₹50 ⚡",
        "Best spicy meals for this weather 🌶️",
        "Mess alternative suggestions 🍛",
        "What's trending at late-night? 🌙",
      ],
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMsg: Message = {
      id: Math.random().toString(),
      text: textToSend,
      sender: 'user',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      // Gather relevant client message history for context
      const chatHistory = messages.slice(-5).map((m) => ({
        sender: m.sender,
        text: m.text,
      }));

      const res = await fetch('/api/gemini/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: textToSend,
          history: chatHistory,
          weather: currentWeather,
          timeOfDay: currentTimeOfDay,
          budgetLimit: userBudget,
          hostelLocation: userHostel,
        }),
      });

      const data = await res.json();
      
      // Map matched food item IDs from response
      let recommended: FoodItem[] = [];
      if (data.matchedIds && Array.isArray(data.matchedIds)) {
        recommended = FOOD_ITEMS.filter((item) => data.matchedIds.includes(item.id));
      }

      const botMsg: Message = {
        id: Math.random().toString(),
        text: data.reply || "I am processing. Let me call the back kitchen...",
        sender: 'bot',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        recommendedFoods: recommended,
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (e) {
      console.error(e);
      // Fallback message
      const botMsg: Message = {
        id: Math.random().toString(),
        text: "Oops, local network lag! Let me suggest a hot plate of Masala Maggi (₹39) or a Spicy Chicken Burger (₹99) from Campus Bistro to power up your brain!",
        sender: 'bot',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        recommendedFoods: FOOD_ITEMS.filter((f) => ['food-103', 'food-102'].includes(f.id)),
      };
      setMessages((prev) => [...prev, botMsg]);
    } finally {
      setLoading(false);
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    handleSendMessage(suggestion);
  };

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl overflow-hidden shadow-xl flex flex-col h-[520px] relative">
      {/* Header Info Panel */}
      <div className="bg-gradient-to-r from-amber-500 to-rose-500 text-white p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-white/20 flex items-center justify-center animate-pulse-slow">
            <Bot className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="font-display font-extrabold text-sm tracking-tight flex items-center gap-1.5">
              MaTE Campus AI Assistant
              <span className="h-1.5 w-1.5 rounded-full bg-green-400"></span>
            </h3>
            <span className="text-[10px] text-white/85 font-mono block">
              Powered by Gemini 3.5 Flash
            </span>
          </div>
        </div>

        {/* User Context Badge Pill */}
        <div className="hidden sm:flex flex-col items-end text-[10px] font-mono text-white/90">
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3" /> {currentTimeOfDay.toUpperCase()}
          </span>
          <span className="flex items-center gap-1">
            <CloudSun className="w-3 h-3" /> {currentWeather}
          </span>
          <span className="flex items-center gap-1">
            <CreditCard className="w-3 h-3" /> Limit: ₹{userBudget}
          </span>
        </div>
      </div>

      {/* Messages Container Area */}
      <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-slate-50 dark:bg-slate-950/40">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex gap-2 max-w-[85%] ${
              msg.sender === 'user' ? 'ml-auto flex-row-reverse' : ''
            }`}
          >
            {/* Avatar representation */}
            <div
              className={`h-7 w-7 rounded-full flex items-center justify-center text-xs shrink-0 ${
                msg.sender === 'user'
                  ? 'bg-amber-100 text-amber-600 dark:bg-amber-950/30'
                  : 'bg-rose-100 text-rose-500 dark:bg-rose-950/30'
              }`}
            >
              {msg.sender === 'user' ? <User className="w-3.5 h-3.5" /> : <Bot className="w-3.5 h-3.5" />}
            </div>

            <div className="space-y-2">
              {/* Message text bubble */}
              <div
                className={`p-3 rounded-2xl text-xs sm:text-sm shadow-sm leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-amber-500 text-black rounded-tr-none font-medium'
                    : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 rounded-tl-none border border-slate-100 dark:border-slate-800/80'
                }`}
              >
                {msg.text.split('\n').map((line, i) => (
                  <p key={i} className="mb-1 last:mb-0">
                    {line}
                  </p>
                ))}
              </div>

              {/* Recommended food item cards injected directly in bubble */}
              {msg.recommendedFoods && msg.recommendedFoods.length > 0 && (
                <div className="grid grid-cols-1 gap-2 mt-2">
                  <div className="text-[10px] text-slate-400 font-mono tracking-wider">AI RECOMMENDATIONS</div>
                  {msg.recommendedFoods.map((food) => (
                    <div
                      key={food.id}
                      className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200/60 dark:border-slate-700/60 p-2.5 flex items-center gap-3 shadow-md hover:border-amber-400 transition-all duration-300"
                    >
                      <img
                        src={food.image}
                        alt={food.name}
                        referrerPolicy="no-referrer"
                        className="w-12 h-12 rounded-lg object-cover"
                      />
                      <div className="flex-1 min-w-0">
                        <span className="text-[10px] font-bold text-amber-600 font-mono block">
                          {food.restaurantName}
                        </span>
                        <h4 className="text-xs font-bold text-slate-900 dark:text-white truncate">
                          {food.name}
                        </h4>
                        <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                          ₹{food.price}
                        </span>
                      </div>
                      <button
                        onClick={() => onAddFoodToCart(food)}
                        className="p-1.5 bg-amber-500 hover:bg-amber-600 text-black rounded-lg transition-colors shadow"
                        title="Add to cart"
                      >
                        <Plus className="w-4 h-4 stroke-[3]" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {/* Suggestions chips */}
              {msg.suggestions && msg.suggestions.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {msg.suggestions.map((suggestion, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSuggestionClick(suggestion)}
                      className="px-2.5 py-1.5 bg-white hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-750 text-slate-600 dark:text-slate-300 rounded-full text-[11px] font-medium border border-slate-200 dark:border-slate-700 shadow-sm transition-all text-left"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              )}

              {/* Time display */}
              <span className="text-[9px] text-slate-400 block px-1">{msg.timestamp}</span>
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex gap-2 max-w-[80%]">
            <div className="h-7 w-7 rounded-full bg-rose-100 dark:bg-rose-950/20 text-rose-500 flex items-center justify-center shrink-0">
              <Bot className="w-3.5 h-3.5 animate-bounce" />
            </div>
            <div className="bg-white dark:bg-slate-800 p-3 rounded-2xl rounded-tl-none border border-slate-100 dark:border-slate-800/80 shadow-sm">
              <div className="flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-slate-400 animate-bounce [animation-delay:-0.3s]"></span>
                <span className="h-1.5 w-1.5 rounded-full bg-slate-400 animate-bounce [animation-delay:-0.15s]"></span>
                <span className="h-1.5 w-1.5 rounded-full bg-slate-400 animate-bounce"></span>
              </div>
            </div>
          </div>
        )}

        <div ref={scrollRef} />
      </div>

      {/* Input Form Panel */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSendMessage(input);
        }}
        className="p-3 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask me to suggest burgers under ₹100, late-night tea, etc."
          className="flex-1 px-3.5 py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-white rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-amber-500"
        />
        <button
          type="submit"
          className="p-2.5 bg-amber-500 text-black hover:bg-amber-600 font-bold rounded-xl transition-all shadow hover:shadow-amber-500/20"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}
