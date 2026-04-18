/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Send, RefreshCw, Moon, Sparkles, Sprout, Heart, User } from "lucide-react";
import Presence from "./components/Presence";
import CheckIn from "./components/CheckIn";
import { getEmotionalSupport, MoodResponse } from "./lib/gemini";

export default function App() {
  const [input, setInput] = useState("");
  const [status, setStatus] = useState<"idle" | "thinking" | "responding">("idle");
  const [response, setResponse] = useState<MoodResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isCheckInOpen, setIsCheckInOpen] = useState(false);
  const [currentMood, setCurrentMood] = useState("happy");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!input.trim() || status !== "idle") return;

    setStatus("thinking");
    setError(null);
    try {
      const data = await getEmotionalSupport(input);
      setStatus("responding");
      // Small delay to feel more "human"
      await new Promise((resolve) => setTimeout(resolve, 800));
      setResponse(data);
      setStatus("idle");
    } catch (err) {
      console.error(err);
      setError("I'm sorry, I'm having trouble connecting right now. Please try again in a moment.");
      setStatus("idle");
    }
  };

  const handleReset = () => {
    setResponse(null);
    setInput("");
    setError(null);
  };

  return (
    <div className="min-h-screen bg-[#fdfcf9] selection:bg-stone-200 text-stone-800 font-sans">
      {/* Decorative Background Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-orange-50 rounded-full blur-[120px] opacity-50" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-50 rounded-full blur-[120px] opacity-50" />
      </div>

      <nav className="relative z-10 px-6 py-6 flex justify-between items-center max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-stone-100 rounded-xl">
            <Sprout className="w-5 h-5 text-stone-600" />
          </div>
          <span className="font-serif font-medium text-xl tracking-tight">Mood Mingle AI</span>
        </div>
        <button
          onClick={() => setIsCheckInOpen(true)}
          className="flex items-center gap-2 px-5 py-2.5 bg-white border border-stone-100 rounded-2xl text-stone-600 hover:border-stone-200 hover:shadow-sm transition-all text-sm font-medium"
        >
          <User className="w-4 h-4" />
          <span>Daily Check-in</span>
        </button>
      </nav>

      <main className="relative z-10 max-w-2xl mx-auto px-6 pt-12 pb-24">
        <Presence status={status} mood={currentMood} />

        <AnimatePresence mode="wait">
          {!response ? (
            <motion.div
              key="input-form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="mt-8"
            >
              <div className="text-center mb-10">
                <h1 className="font-serif text-4xl md:text-5xl font-medium mb-4 leading-tight">
                  What’s on your mind?
                </h1>
                <p className="text-stone-500 font-light text-lg">
                  Share a thought, a feeling, or just a breath.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="relative group">
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="I've been feeling a bit overwhelmed with exams lately..."
                  className="w-full min-h-[160px] p-8 text-xl bg-white border border-stone-100 rounded-[32px] shadow-sm focus:shadow-xl focus:border-stone-200 outline-none transition-all duration-500 resize-none font-light leading-relaxed"
                  disabled={status !== "idle"}
                />
                <button
                  type="submit"
                  disabled={!input.trim() || status !== "idle"}
                  className="absolute bottom-6 right-6 p-4 bg-stone-900 text-white rounded-2xl hover:bg-stone-800 disabled:bg-stone-200 disabled:cursor-not-allowed transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0"
                >
                  <Send className={`w-5 h-5 ${status !== "idle" ? "animate-pulse" : ""}`} />
                </button>
              </form>

              {error && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="mt-6 text-center text-red-500 text-sm font-medium"
                >
                  {error}
                </motion.p>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="response-view"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="space-y-12 mt-8"
            >
              <section className="bg-white/50 p-8 rounded-[40px] border border-stone-100 shadow-sm">
                <div className="flex items-center gap-3 mb-4 text-stone-400">
                  <Heart className="w-4 h-4" />
                  <span className="text-xs uppercase tracking-widest font-medium">Understanding</span>
                </div>
                <p className="text-2xl font-serif text-stone-800 leading-snug">
                  {response.understanding}
                </p>
              </section>

              <section className="px-4">
                <div className="flex items-center gap-3 mb-4 text-stone-400">
                  <Moon className="w-4 h-4" />
                  <span className="text-xs uppercase tracking-widest font-medium">Reflection</span>
                </div>
                <p className="text-lg text-stone-600 font-light leading-relaxed italic border-l-2 border-stone-100 pl-6">
                  "{response.insight}"
                </p>
              </section>

              <section>
                <div className="flex items-center gap-3 mb-6 text-stone-400">
                  <Sprout className="w-4 h-4" />
                  <span className="text-xs uppercase tracking-widest font-medium">Micro-Steps</span>
                </div>
                <div className="grid gap-3">
                  {response.actions.map((action, i) => (
                    <motion.div
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 + i * 0.1 }}
                      key={i}
                      className="flex items-center gap-4 p-5 bg-stone-50 border border-stone-100 rounded-3xl group hover:border-stone-200 transition-colors"
                    >
                      <div className="w-2 h-2 rounded-full bg-stone-300 group-hover:bg-stone-400 transition-colors" />
                      <span className="text-stone-700">{action}</span>
                    </motion.div>
                  ))}
                </div>
              </section>

              <section className="bg-stone-900 text-stone-100 p-8 md:p-10 rounded-[48px] shadow-2xl overflow-hidden relative">
                <div className="absolute top-[-20%] right-[-10%] w-[60%] h-[60%] bg-stone-800 rounded-full blur-[80px] opacity-50" />
                
                <div className="relative z-10">
                  <h3 className="font-serif text-3xl mb-8">{response.plan.title}</h3>
                  <div className="space-y-8">
                    {response.plan.days.map((day, i) => (
                      <div key={i} className="flex gap-6 items-start">
                        <div className="text-stone-500 font-mono text-xs pt-1.5 min-w-[40px]">0{day.day}</div>
                        <div>
                          <p className="text-xl mb-1 font-medium">{day.task}</p>
                          <p className="text-sm text-stone-400 font-light">{day.intention}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              <div className="flex justify-center pt-8">
                <button
                  onClick={handleReset}
                  className="flex items-center gap-2 px-8 py-4 bg-transparent border border-stone-200 text-stone-500 rounded-full hover:bg-stone-50 hover:text-stone-800 transition-all active:scale-95"
                >
                  <RefreshCw className="w-4 h-4" />
                  <span>Start fresh</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="relative z-10 text-center pb-12 px-6">
        <p className="text-stone-300 text-xs tracking-wider uppercase font-medium">
          Mood Mingle AI • A gentle space for students
        </p>
      </footer>

      <AnimatePresence>
        {isCheckInOpen && (
          <CheckIn
            onSelect={(mood) => {
              setCurrentMood(mood);
              setIsCheckInOpen(false);
            }}
            onClose={() => setIsCheckInOpen(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
