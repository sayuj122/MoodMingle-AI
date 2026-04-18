/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";

interface MoodCharacterProps {
  mood: string;
  isThinking: boolean;
  isResponding: boolean;
}

export default function MoodCharacter({ mood, isThinking, isResponding }: MoodCharacterProps) {
  // Define face parts variants based on mood
  const getEyePath = (side: "left" | "right") => {
    const x = side === "left" ? 35 : 65;
    if (isThinking) return `M ${x - 5} 45 Q ${x} 42 ${x + 5} 45`; 
    if (mood === "happy") return `M ${x - 6} 46 Q ${x} 40 ${x + 6} 46`;
    if (mood === "sad") return `M ${x - 6} 44 Q ${x} 48 ${x + 6} 44`;
    if (mood === "stressed") return `M ${x - 5} 46 L ${x + 5} 46`;
    if (mood === "worried") return `M ${x - 6} 44 Q ${x} 46 ${x + 6} 44`;
    return ""; // For neutral dots
  };

  const getMouthPath = () => {
    if (isThinking) return "M 42 65 A 8 8 0 1 1 58 65 A 8 8 0 1 1 42 65"; // Circular O
    if (isResponding) return "M 35 60 Q 50 75 65 60";
    if (mood === "happy") return "M 35 60 Q 50 75 65 60";
    if (mood === "sad") return "M 38 72 Q 50 62 62 72";
    if (mood === "stressed") return "M 40 68 L 60 68";
    if (mood === "worried") return "M 40 70 Q 50 65 60 70";
    return "M 35 60 Q 50 75 65 60"; // Default smile
  };

  const getBodyColor = () => {
    if (isThinking) return "#f5f5f5";
    if (mood === "happy") return "#ECFDF5"; // Emerald tint
    if (mood === "sad") return "#EFF6FF"; // Blue tint
    if (mood === "stressed") return "#FFF1F2"; // Rose tint
    if (mood === "worried") return "#FFF7ED"; // Orange tint
    if (mood === "neutral") return "#FEFCE8"; // Yellow tint
    return "#ECFDF5"; // Default happy tint
  };

  const getAccentColor = () => {
    if (mood === "happy") return "#48BB78";
    if (mood === "sad") return "#4299E1";
    if (mood === "stressed") return "#F56565";
    if (mood === "worried") return "#ED8936";
    return "#48BB78"; // Default happy accent
  };

  return (
    <div className="relative w-32 h-32 flex items-center justify-center">
      <svg
        viewBox="0 0 100 100"
        className="w-full h-full drop-shadow-xl"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Soft 3D Body */}
        <defs>
          <radialGradient id="bodyGradient" cx="30%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#fff" />
            <stop offset="100%" stopColor={getBodyColor()} />
          </radialGradient>
          <filter id="softGlow">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        <motion.circle
          cx="50"
          cy="50"
          r="45"
          fill="url(#bodyGradient)"
          animate={{
            r: [45, 46, 45],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Face Group */}
        <motion.g
          animate={isThinking ? { x: [0, 2, -2, 0] } : {}}
          transition={{ duration: 2, repeat: Infinity }}
        >
          {/* Eyes */}
          {mood === "neutral" && !isThinking && !isResponding ? (
             <>
               <circle cx="38" cy="45" r="2.5" fill={getAccentColor()} />
               <circle cx="62" cy="45" r="2.5" fill={getAccentColor()} />
             </>
          ) : (
            <>
              <motion.path
                d={getEyePath("left")}
                stroke={getAccentColor()}
                strokeWidth="3"
                strokeLinecap="round"
                fill="none"
                initial={false}
                animate={{ d: getEyePath("left") }}
                transition={{ duration: 0.5, ease: "anticipate" }}
              />
              <motion.path
                d={getEyePath("right")}
                stroke={getAccentColor()}
                strokeWidth="3"
                strokeLinecap="round"
                fill="none"
                initial={false}
                animate={{ d: getEyePath("right") }}
                transition={{ duration: 0.5, ease: "anticipate" }}
              />
            </>
          )}
        </motion.g>

        {/* Mouth */}
        <motion.path
          d={getMouthPath()}
          stroke={getAccentColor()}
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
          initial={false}
          animate={{ d: getMouthPath() }}
          transition={{ duration: 0.5, ease: "anticipate" }}
        />
      </svg>
    </div>
  );
}
