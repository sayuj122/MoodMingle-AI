/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect } from "react";

import MoodCharacter from "./MoodCharacter";

interface PresenceProps {
  status: "idle" | "thinking" | "responding";
  mood?: string;
}

const moodConfigs: Record<string, { color: string; bg: string }> = {
  happy: { color: "bg-emerald-400", bg: "bg-emerald-50" },
  neutral: { color: "bg-amber-400", bg: "bg-amber-50" },
  worried: { color: "bg-orange-400", bg: "bg-orange-50" },
  sad: { color: "bg-blue-400", bg: "bg-blue-50" },
  stressed: { color: "bg-rose-400", bg: "bg-rose-50" },
  default: { color: "bg-stone-300", bg: "bg-stone-50" },
};

export default function Presence({ status, mood = "default" }: PresenceProps) {
  const config = moodConfigs[mood] || moodConfigs.default;

  return (
    <div className="flex flex-col items-center justify-center py-12 relative">
      {/* Soft Glow Background */}
      <AnimatePresence mode="wait">
        <motion.div
          key={mood}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 0.6, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          className={`absolute w-56 h-56 rounded-full blur-[80px] ${config.bg} z-0`}
        />
      </AnimatePresence>

      {/* Custom 3D Character */}
      <div className="relative z-10">
        <motion.div
          animate={
            status === "thinking"
              ? {
                  y: [0, -5, 0],
                }
              : {
                  y: [0, -12, 0],
                }
          }
          transition={{
            duration: status === "thinking" ? 1.5 : 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="relative"
        >
          <MoodCharacter 
            mood={mood} 
            isThinking={status === "thinking"} 
            isResponding={status === "responding"} 
          />
        </motion.div>

        {/* Dynamic Shadow below */}
        <motion.div
          animate={{
            scaleX: [1, 0.7, 1],
            opacity: [0.1, 0.03, 0.1],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="w-16 h-2 bg-stone-900 mx-auto mt-6 blur-md rounded-full"
        />
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        key={status}
        className="mt-12 text-sm font-medium text-stone-400 tracking-[0.3em] uppercase text-center"
      >
        {status === "thinking" ? "Listening..." : status === "responding" ? "Preparing guidance..." : "Presence"}
      </motion.p>
    </div>
  );
}
