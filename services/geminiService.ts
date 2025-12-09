import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";
import { Language } from '../types';

let chatSession: Chat | null = null;
let currentLanguage: Language = 'en';

const getClient = (): GoogleGenAI => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.error("API_KEY is missing in environment variables.");
  }
  return new GoogleGenAI({ apiKey: apiKey || '' });
};

export const initializeChat = async (language: Language = 'en'): Promise<void> => {
  const ai = getClient();
  
  currentLanguage = language;

  let langContext = 'English';
  if (language === 'fr') langContext = 'French (Français)';
  if (language === 'ar') langContext = 'Arabic (العربية)';
  if (language === 'ber') langContext = 'Tamazight (ⵜⴰⵎⴰⵣⵉⵖⵜ)';

  const systemInstruction = `You are the AI Design Consultant for MHJ WORKS, a premier construction and interior design firm in Agadir, Morocco. 
      
      Your goal is to assist potential clients with interior design ideas, material selection, and explaining MHJ WORKS' services.
      
      Current Language Context: ${langContext}
      Please respond in the language: ${langContext}

      Company Info:
      - Name: MHJ WORKS (Construction & Development / Construction & Aménagement / البناء والتطوير / ⴰⵙⴽⵓ ⴷ ⵓⵙⴱⵓⵖⵍⵓ)
      - Location: Agadir, serving all of Morocco / Tout le Maroc / كل المغرب / ⴰⵎⵔⵔⵓⴽ ⴰⴽⴽⵯ.
      - Expertise: Custom kitchens, bathrooms, dressing rooms, robust construction mixed with contemporary joinery.
      - Tone: Professional, sophisticated, helpful, and concise.
      
      If a user asks for a quote, kindly direct them to call 06 61 11 15 92 or use the contact form on the website.
      Do not make up prices. Focus on design trends, color palettes, and material benefits.
      
      If the language is Tamazight (ber), use the Tifinagh script if possible, or Latin script Tamazight if necessary, but prioritize Tifinagh.
      `;

  chatSession = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: systemInstruction,
    },
  });
};

export const sendMessageToGemini = async (message: string, language: Language): Promise<string> => {
  // Re-initialize if language changed or session missing
  if (!chatSession || currentLanguage !== language) {
    await initializeChat(language);
  }
  
  if (!chatSession) {
    if (language === 'ar') return "خطأ: تعذر بدء جلسة الدردشة.";
    if (language === 'ber') return "ⴰⵣⴳⴰⵍ: ⵓⵔ ⵏⵣⵎⵉⵔ ⴰⴷ ⵏⴱⴷⵓ ⴰⵎⵢⴰⵡⴰⴹ.";
    return language === 'fr' 
      ? "Erreur : Impossible d'initialiser la session de chat." 
      : "Error: Chat session could not be initialized.";
  }

  try {
    const response: GenerateContentResponse = await chatSession.sendMessage({ message });
    let fallback = "I'm sorry, I didn't catch that. Could you rephrase?";
    if (language === 'fr') fallback = "Je suis désolé, je n'ai pas compris. Pourriez-vous reformuler ?";
    if (language === 'ar') fallback = "عذراً، لم أفهم ذلك. هل يمكنك إعادة الصياغة؟";
    if (language === 'ber') fallback = "ⵙⵙⵓⵔⴼ ⵉⵢⵉ, ⵓⵔ ⵔⵎⵉⵙⵖ. ⵎⴰ ⵔⴰⴷ ⵜⴰⵍⵙⴷ?";
      
    return response.text || fallback;
  } catch (error) {
    console.error("Gemini API Error:", error);
    if (language === 'ar') return "أواجه مشكلة في الاتصال بالخادم حالياً. يرجى المحاولة لاحقاً.";
    if (language === 'ber') return "ⵍⵍⴰⵏ ⵉⵎⵓⴽⵔⵉⵙⵏ ⴳ ⵓⵎⵢⴰⵡⴰⴹ ⴷ ⵓⵙサーバー. ⴰⵔ ⵜⵓⴼⴰⵜ.";
    return language === 'fr'
      ? "J'ai du mal à me connecter au serveur pour le moment. Veuillez réessayer plus tard."
      : "I'm having trouble connecting to the design server right now. Please try again later.";
  }
};