
import { GoogleGenAI, Type } from "@google/genai";
import type { Question } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const quizSchema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      question: {
        type: Type.STRING,
        description: "La question mathématique elle-même, formulée clairement."
      },
      options: {
        type: Type.ARRAY,
        items: {
          type: Type.STRING
        },
        description: "Un tableau de 4 chaînes de caractères représentant les options de réponse possibles."
      },
      correctAnswerIndex: {
        type: Type.INTEGER,
        description: "L'index (de 0 à 3) de la bonne réponse dans le tableau d'options."
      },
      explanation: {
        type: Type.STRING,
        description: "Une brève explication de la bonne réponse, simple et pédagogique."
      }
    },
    required: ["question", "options", "correctAnswerIndex", "explanation"]
  }
};

export const generateQuizQuestions = async (): Promise<Question[]> => {
  const prompt = `
    Génère 10 questions de mathématiques à choix multiples pour un élève français qui entre en classe de 6ème.
    Les questions doivent couvrir les thèmes suivants :
    - Calculs de base (addition, soustraction, multiplication, division) avec des nombres entiers et décimaux.
    - Problèmes simples à une étape.
    - Concepts de géométrie de base (périmètre d'un carré ou d'un rectangle, reconnaissance de formes).
    - Fractions simples (comparaison, addition simple).
    - Conversion d'unités simples (mètres en centimètres, etc.).

    Pour chaque question, fournis 4 options de réponse, indique l'index de la bonne réponse et une explication simple.
    Assure-toi que les questions sont variées et d'un niveau de difficulté approprié.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: quizSchema,
        temperature: 0.8,
      }
    });

    const jsonText = response.text.trim();
    const questions = JSON.parse(jsonText) as Question[];
    
    // Validate that we received an array
    if (!Array.isArray(questions)) {
      throw new Error("La réponse de l'API n'est pas un tableau.");
    }

    return questions;
  } catch (error) {
    console.error("Erreur lors de la génération des questions du quiz:", error);
    throw new Error("Impossible de générer les questions du quiz. Veuillez réessayer.");
  }
};
