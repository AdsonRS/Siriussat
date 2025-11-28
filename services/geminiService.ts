import { GoogleGenAI, Type } from "@google/genai";
import { QuizQuestion } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const fetchQuizQuestions = async (): Promise<QuizQuestion[]> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: "Generate 5 challenging multiple-choice questions about Nanosatellites, CubeSats, Aerospace Engineering, and Orbital Mechanics suitable for university engineering students. Language: Portuguese.",
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              question: {
                type: Type.STRING,
                description: "The question text in Portuguese",
              },
              options: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "4 possible answer options",
              },
              correctAnswer: {
                type: Type.STRING,
                description: "The text of the correct option exactly as it appears in options",
              },
              explanation: {
                type: Type.STRING,
                description: "A short explanation of why the answer is correct",
              }
            },
            required: ["question", "options", "correctAnswer"],
          },
        },
      },
    });

    if (response.text) {
      return JSON.parse(response.text) as QuizQuestion[];
    }
    return [];
  } catch (error) {
    console.error("Error fetching quiz:", error);
    // Fallback questions in case of API error
    return [
      {
        question: "O que define a categoria de um 'CubeSat' padrão de 1U?",
        options: [
          "Um cubo de 10x10x10 cm com massa de até 1.33 kg",
          "Um cubo de 20x20x20 cm com massa de até 5 kg",
          "Uma esfera de 10cm de diâmetro",
          "Um satélite geoestacionário de pequeno porte"
        ],
        correctAnswer: "Um cubo de 10x10x10 cm com massa de até 1.33 kg",
        explanation: "O padrão CubeSat foi criado em 1999 e define 1U como um volume de 1 litro (10cm cúbicos)."
      },
      {
        question: "Qual é a principal vantagem dos nanosatélites em relação aos satélites tradicionais?",
        options: [
          "Maior capacidade de processamento",
          "Custo reduzido e menor tempo de desenvolvimento",
          "Vida útil ilimitada",
          "Capacidade de voar fora do sistema solar"
        ],
        correctAnswer: "Custo reduzido e menor tempo de desenvolvimento",
        explanation: "Devido ao uso de componentes COTS (Commercial Off-The-Shelf) e menor massa de lançamento."
      }
    ];
  }
};
