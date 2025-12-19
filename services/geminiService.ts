import { GoogleGenAI } from "@google/genai";
import { SYSTEM_INSTRUCTION } from "../constants";

let client: GoogleGenAI | null = null;

const getClient = () => {
  if (!client) {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
      console.error("API_KEY is missing from environment variables");
      throw new Error("API Key is missing");
    }
    client = new GoogleGenAI({ apiKey });
  }
  return client;
};

export const sendMessageToTutor = async (
  history: { role: 'user' | 'model'; text: string }[],
  newMessage: string
): Promise<string> => {
  try {
    const ai = getClient();
    
    // Construct the prompt with history context
    // We are simulating a chat session by providing context in the prompt or using the chat API
    // For simplicity and robustness with the requested SDK usage, we will use the chat API.
    
    const chat = ai.chats.create({
        model: 'gemini-3-flash-preview',
        config: {
            systemInstruction: SYSTEM_INSTRUCTION,
        },
        history: history.map(msg => ({
            role: msg.role,
            parts: [{ text: msg.text }]
        }))
    });

    const result = await chat.sendMessage({
        message: newMessage
    });

    return result.text || "I'm pondering that thought...";
  } catch (error) {
    console.error("Error communicating with Gemini:", error);
    return "I seem to have lost my connection to the Platonic realm (API Error). Please check your API key.";
  }
};