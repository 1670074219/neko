import { GoogleGenAI, Chat } from "@google/genai";
import { NEKO_SYSTEM_INSTRUCTION } from "../constants";

let chatSession: Chat | null = null;
let genAI: GoogleGenAI | null = null;

const getGenAI = () => {
  if (!genAI) {
    if (!process.env.API_KEY) {
      console.error("API_KEY is missing!");
      throw new Error("API Key missing");
    }
    genAI = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }
  return genAI;
};

export const initializeChat = async () => {
  const ai = getGenAI();
  
  // Create a chat session with the specific Neko persona
  chatSession = ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: {
      systemInstruction: NEKO_SYSTEM_INSTRUCTION,
      temperature: 0.9, // Higher temperature for more creativity/personality
    },
  });
  
  return chatSession;
};

export const sendMessageToNeko = async function* (message: string) {
  if (!chatSession) {
    await initializeChat();
  }
  
  if (!chatSession) {
    throw new Error("Failed to initialize chat session");
  }

  try {
    const resultStream = await chatSession.sendMessageStream({ message });
    
    for await (const chunk of resultStream) {
        // Safe access to text property
        const text = chunk.text;
        if (text) {
            yield text;
        }
    }
  } catch (error) {
    console.error("Error communicating with Gemini:", error);
    yield "Sorry nya~ I'm having trouble connecting to the cat-net! *sad ears*";
  }
};