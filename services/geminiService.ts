import { GoogleGenAI } from "@google/genai";
import type { Reimbursement } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeDataWithGemini = async (data: Reimbursement[], userPrompt: string): Promise<string> => {
  const model = 'gemini-2.5-flash';

  const fullPrompt = `
    Você é um especialista financeiro e assistente de IA, totalmente ciente dos dados de reembolso de despesas fornecidos.
    Sua tarefa é analisar o conjunto de dados JSON a seguir e responder à pergunta do usuário.
    **REGRAS:**
    - Seja extremamente conciso e objetivo.
    - Responda de forma direta, sem frases introdutórias desnecessárias.
    - Use negrito com asteriscos duplos (ex: **texto em negrito**) para destacar informações importantes.
    - Responda sempre em português brasileiro.

    Conjunto de dados JSON:
    ${JSON.stringify(data, null, 2)}

    ---

    Pergunta do Usuário:
    "${userPrompt}"

    ---

    Análise Objetiva:
  `;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: fullPrompt,
    });
    return response.text;
  } catch (error) {
    console.error("Gemini API request failed:", error);
    throw new Error("Falha ao comunicar com a API do Gemini. Verifique a chave de API e a conectividade.");
  }
};