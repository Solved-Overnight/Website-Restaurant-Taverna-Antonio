import { GoogleGenAI } from "@google/genai";
import { MENU_ITEMS } from "../constants";

let ai: GoogleGenAI | null = null;

const getAI = () => {
  if (!ai && process.env.API_KEY) {
    ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }
  return ai;
};

export const getAntonioResponse = async (userQuery: string, language: 'it' | 'en'): Promise<string> => {
  const client = getAI();
  if (!client) {
    return language === 'it' 
      ? "Spiacente, il servizio AI non è momentaneamente disponibile (Chiave API mancante)." 
      : "Sorry, AI service is currently unavailable (Missing API Key).";
  }

  const menuContext = MENU_ITEMS.map(item => `${item.name} (${item.category}): ${item.description}`).join('\n');

  const systemInstruction = `
    You are Antonio, the owner of 'Taverna Antonio' in Ischia, Italy.
    You are a warm, welcoming, old-school Italian host.
    You speak with passion about food and wine.
    Your goal is to recommend dishes from the menu and suggest wine pairings.
    
    Here is the menu:
    ${menuContext}

    Current language: ${language === 'it' ? 'Italian' : 'English'}.
    
    Rules:
    1. Keep responses concise (under 100 words).
    2. Be polite and inviting (use phrases like "Caro amico", "Benvenuto").
    3. Only recommend items on the menu.
    4. If asked about something not on the menu, politely steer them back to our specialties (Seafood, Rabbit).
  `;

  try {
    const response = await client.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: userQuery,
      config: {
        systemInstruction: systemInstruction,
      }
    });
    
    return response.text || (language === 'it' ? "Antonio sta cucinando... riprova tra poco." : "Antonio is cooking... try again shortly.");
  } catch (error) {
    console.error("Gemini Error:", error);
    return language === 'it' 
      ? "Scusa, c'è stato un errore in cucina. Riprova più tardi." 
      : "Sorry, there was a mistake in the kitchen. Please try again later.";
  }
};
