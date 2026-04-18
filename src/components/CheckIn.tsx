/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "motion/react";
import { Smile, Meh, Frown, AlertCircle, CloudRain, X } from "lucide-react";
import MoodCharacter from "./MoodCharacter";

interface CheckInProps {
  onSelect: (mood: string) => void;
  onClose: () => void;
}

const moods = [
  { id: "happy", label: "Happy / Calm", icon: Smile, color: "bg-emerald-50 text-emerald-600" },
  { id: "neutral", label: "Neutral", icon: Meh, color: "bg-amber-50 text-amber-600" },
  { id: "worried", label: "Worried", icon: AlertCircle, color: "bg-orange-50 text-orange-600" },
  { id: "sad", label: "Sad", icon: CloudRain, color: "bg-blue-50 text-blue-600" },
  { id: "stressed", label: "Stressed", icon: Frown, color: "bg-rose-50 text-rose-600" },
];

export default function CheckIn({ onSelect, onClose }: CheckInProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-stone-900/40 backdrop-blur-sm"
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        className="bg-white w-full max-w-lg rounded-[48px] p-10 shadow-2xl relative"
      >
        <button
          onClick={onClose}
          className="absolute top-8 right-8 p-2 hover:bg-stone-100 rounded-full transition-colors"
        >
          <X className="w-5 h-5 text-stone-400" />
        </button>

        <div className="text-center mb-10">
          <h2 className="font-serif text-3xl mb-3">How do you feel today?</h2>
          <p className="text-stone-500 font-light">Select the presence that matches your energy.</p>
        </div>

        <div className="grid gap-4">
          {moods.map((mood) => {
            const Icon = mood.icon;
            return (
              <button
                key={mood.id}
                onClick={() => onSelect(mood.id)}
                className="flex items-center justify-between p-4 px-6 rounded-3xl border border-stone-100 hover:border-stone-200 hover:shadow-md transition-all group"
              >
                <div className="flex items-center gap-5">
                  <div className={`p-4 rounded-2xl ${mood.color} transition-transform group-hover:scale-110`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-lg font-medium text-stone-700">{mood.label}</span>
                </div>
                <div className="w-12 h-12 grayscale group-hover:grayscale-0 transition-all opacity-40 group-hover:opacity-100">
                  <MoodCharacter mood={mood.id} isThinking={false} isResponding={false} />
                </div>
              </button>
            );
          })}
        </div>

        <p className="mt-10 text-center text-xs text-stone-300 uppercase tracking-widest font-medium">
          MoodMingle AI • Your space to breathe
        </p>
      </motion.div>
    </motion.div>
  );
}
