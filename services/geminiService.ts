
import { GoogleGenAI, Type, Modality } from "@google/genai";
import { GuessResult } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const animalNameGenerationModel = 'gemini-2.5-flash';
const imageGenerationModel = 'gemini-2.5-flash-image';
const verificationModel = 'gemini-2.5-flash';

// List of animals to ensure variety and avoid obscure ones
const ANIMAL_LIST = [
  "Lion", "Tiger", "Elephant", "Giraffe", "Zebra", "Kangaroo", "Panda", "Koala", "Gorilla", "Monkey",
  "Hippo", "Rhino", "Crocodile", "Snake", "Lizard", "Turtle", "Frog", "Fish", "Shark", "Dolphin", "Whale",
  "Eagle", "Owl", "Penguin", "Parrot", "Peacock", "Fox", "Wolf", "Bear", "Deer", "Red Panda", "Sloth",
  "Meerkat", "Hedgehog", "Squirrel", "Octopus", "Jellyfish", "Starfish", "Crab", "Butterfly", "Bee"
];

export async function generateAnimal(): Promise<{ animalName: string; imageBase64: string; }> {
  try {
    // 1. Get a random animal name from our curated list
    const randomAnimal = ANIMAL_LIST[Math.floor(Math.random() * ANIMAL_LIST.length)];
    
    // 2. Generate an image for that animal
    const imagePrompt = `A stunning, artistic, close-up photograph of a ${randomAnimal}. Focus on its unique features, like eyes or texture. No text on the image. Make the image slightly challenging to guess.`;
    
    const imageResponse = await ai.models.generateContent({
      model: imageGenerationModel,
      contents: {
        parts: [{ text: imagePrompt }],
      },
      config: {
          responseModalities: [Modality.IMAGE],
      },
    });

    const firstPart = imageResponse.candidates?.[0]?.content?.parts[0];
    if (firstPart && firstPart.inlineData) {
      const imageBase64 = firstPart.inlineData.data;
      return { animalName: randomAnimal, imageBase64 };
    } else {
      throw new Error("No image data received from API");
    }

  } catch (error) {
    console.error("Error in generateAnimal:", error);
    throw new Error("Failed to generate animal from Gemini API.");
  }
}


export async function verifyGuessAndGetFact(userGuess: string, correctAnimal: string): Promise<GuessResult> {
  try {
    const prompt = `The correct animal is a "${correctAnimal}". The user guessed "${userGuess}". 
Are these the same animal or a very close synonym (e.g., puma/mountain lion)? 
Respond with only one word: "YES" or "NO".
Then, on a new line, provide one fascinating, single-sentence fun fact about the ${correctAnimal}.`;

    const response = await ai.models.generateContent({
        model: verificationModel,
        contents: prompt
    });

    const text = response.text.trim();
    const lines = text.split('\n');
    
    const isCorrect = lines[0].toUpperCase().trim() === 'YES';
    const fact = lines.length > 1 ? lines.slice(1).join(' ').trim() : `The ${correctAnimal} is a fascinating creature!`;

    return { isCorrect, fact };

  } catch (error) {
    console.error("Error in verifyGuessAndGetFact:", error);
    throw new Error("Failed to verify guess with Gemini API.");
  }
}
