import { GoogleGenAI, Type } from "@google/genai";
import { CardRecommendation, UserProfile } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

const RINGGITPLUS_CARDS = [
  "RHB Shell Visa Credit Card", "UOB ONE Card", "RHB Cash Back Visa Credit Card", 
  "Alliance Bank Visa Platinum", "Maybank 2 Gold Cards", "Alliance Bank Visa Virtual Credit Card",
  "HSBC Visa Signature Credit Card", "AmBank Cash Rebate Visa Platinum Card", "UOB Simple Card",
  "Alliance Bank Visa Signature", "Standard Chartered Simply Cash Credit Card",
  "Maybank Islamic Ikhwan Mastercard Gold Card-i", "Maybank Shopee Visa Platinum",
  "RHB Islamic Cash Back Credit Card-i", "Maybank 2 Platinum Cards",
  "Maybank Islamic myimpact Ikhwan Mastercard Platinum Credit Card-i",
  "AFFIN DUO Visa Cash Back", "RHB Shell Visa Credit Card-i", "Alliance Bank Visa Infinite",
  "Public Bank Quantum Visa", "Maybank Islamic Ikhwan American Express Platinum Card-i",
  "RHB Visa Signature", "UOB EVOL Card", "HSBC TravelOne Credit Card", "UOB World Card",
  "HSBC Live+ Credit Card", "Hong Leong Wise Credit Card", "CIMB e Credit Card",
  "CIMB Cash Rebate Platinum Credit Card", "Lazada UOB Card"
];

export async function getRecommendations(profile: UserProfile): Promise<CardRecommendation[]> {
  const prompt = `
    You are a Malaysian financial expert. Recommend the best 3 credit cards from RinggitPlus for the following user profile:
    - Category: ${profile.category}
    - Monthly Income: RM ${profile.monthlyIncome}
    - Spending Habits: ${profile.spendingHabits.join(", ")}
    - Primary Goal: ${profile.primaryGoal}

    Reference these popular Malaysian cards from RinggitPlus: ${RINGGITPLUS_CARDS.join(", ")}.
    
    Consider these target markets specifically:
    1. Fresh graduates: Look for cards with RM 2,000 - RM 3,000 minimum income (e.g., Maybank 2 Gold, Public Bank Quantum).
    2. Benefit seekers: Look for high cashback or rewards (e.g., UOB ONE, Hong Leong Wise, RHB Cash Back).
    3. Big spenders: Look for premium benefits, air miles, or 0% installment plans (e.g., HSBC Visa Signature, Alliance Bank Visa Infinite).

    Return the recommendations in JSON format. For the "whyThisCard" field, provide a detailed justification that specifically references how the card's features align with the user's selected spending habits (${profile.spendingHabits.join(", ")}).
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            cardName: { type: Type.STRING },
            bank: { type: Type.STRING },
            minimumIncome: { type: Type.NUMBER },
            keyBenefits: { type: Type.ARRAY, items: { type: Type.STRING } },
            annualFee: { type: Type.STRING },
            whyThisCard: { type: Type.STRING, description: "Detailed justification referencing the user's spending habits" },
            ringgitPlusUrl: { type: Type.STRING, description: "Construct a likely RinggitPlus URL based on the card name" },
            cardImageURL: { type: Type.STRING, description: "A placeholder image URL from picsum.photos using the bank name as seed, e.g. https://picsum.photos/seed/maybank/400/250" },
            cardBenefitsDescription: { type: Type.STRING, description: "A detailed paragraph describing the card's full benefit structure" }
          },
          required: ["cardName", "bank", "minimumIncome", "keyBenefits", "annualFee", "whyThisCard", "ringgitPlusUrl", "cardImageURL", "cardBenefitsDescription"]
        }
      }
    }
  });

  try {
    return JSON.parse(response.text || "[]");
  } catch (e) {
    console.error("Failed to parse Gemini response", e);
    return [];
  }
}

export async function getJargonExplanation(query: string): Promise<string> {
  const prompt = `
    You are a Malaysian financial expert. Explain the following credit card jargon term or question in simple, easy-to-understand language for a beginner:
    "${query}"
    
    Keep the explanation concise and relevant to the Malaysian context (e.g., mention Bank Negara regulations if applicable).
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
  });

  return response.text || "I'm sorry, I couldn't find an explanation for that term.";
}
