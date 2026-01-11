
import { GoogleGenAI } from "@google/genai";
import { Transaction } from "../types";

export const getFinancialAdvice = async (transactions: Transaction[]): Promise<string> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
    
    // Group transactions to keep prompt size manageable
    const summary = transactions.slice(-20).map(t => 
      `${t.date}: ${t.type} ${t.amount} (${t.category}) - ${t.note}`
    ).join('\n');

    const prompt = `
      Act as a professional financial advisor. Here is a list of my recent transactions:
      ${summary}
      
      Based on these, provide 2-3 brief, helpful, and motivating sentences about my spending habits or how to save more.
      Keep it short and conversational. No bullet points.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        thinkingConfig: { thinkingBudget: 0 }
      }
    });

    return response.text || "Keep tracking your expenses to see detailed insights!";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Track your spending to get personalized financial tips from AI.";
  }
};
