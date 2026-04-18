/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GoogleGenAI, Type } from "@google/genai";

let aiInstance: GoogleGenAI | null = null;

function getAI() {
  if (!aiInstance) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("GEMINI_API_KEY is missing. AI features will be unavailable.");
    }
    aiInstance = new GoogleGenAI({ apiKey: apiKey || 'dummy-key' });
  }
  return aiInstance;
}

export interface MoodResponse {
  understanding: string;
  insight: string;
  actions: string[];
  plan: {
    title: string;
    days: {
      day: number;
      task: string;
      intention: string;
    }[];
  };
}

export async function getEmotionalSupport(input: string): Promise<MoodResponse> {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: input,
    config: {
      systemInstruction: `
        You are Mood Mingle AI, a calm, empathetic emotional support presence for students. 
        Your goal is to help them recognize and process emotions without being clinical or judgmental.
        
        Respond with structured JSON that includes:
        1. understanding: A warm, empathetic acknowledgment of their feelings.
        2. insight: A gentle reflection on why they might be feeling this way (light reflection).
        3. actions: 2-3 very simple, micro-actions for immediate relief (e.g., "Take a 5-minute walk", "Drink a glass of water").
        4. plan: A progressive 3-day starter plan.
        
        Keep the tone reassuring, human, and soft.
      `,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          understanding: { type: Type.STRING },
          insight: { type: Type.STRING },
          actions: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          plan: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              days: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    day: { type: Type.NUMBER },
                    task: { type: Type.STRING },
                    intention: { type: Type.STRING }
                  },
                  required: ["day", "task", "intention"]
                }
              }
            },
            required: ["title", "days"]
          }
        },
        required: ["understanding", "insight", "actions", "plan"]
      }
    }
  });

  const text = response.text;
  if (!text) throw new Error("No response from AI");
  return JSON.parse(text) as MoodResponse;
}
