
import { GoogleGenAI, Type } from "@google/genai";
import { StoryParameters, GeneratedStory } from "../types";

export const generateFanfiction = async (params: StoryParameters): Promise<GeneratedStory> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

  const intensityNote = params.adultContentIntensity ? `
    The user has requested the following intensity level for mature/adult content: ${params.adultContentIntensity}.
    ${params.adultContentIntensity === 'Mild' ? 'Keep adult scenes suggestive and brief, focusing more on emotional tension than physical descriptions.' : ''}
    ${params.adultContentIntensity === 'Moderate' ? 'Include descriptive adult scenes but maintain a balance between narrative flow and physical detail.' : ''}
    ${params.adultContentIntensity === 'Explicit' ? 'Write vivid, highly detailed physical scenes with evocative language and clear descriptions.' : ''}
    ${params.adultContentIntensity === 'Extreme' ? 'Write unapologetically graphic, highly detailed, and intense adult scenes. Use the most evocative and explicit language possible within safety bounds.' : ''}
  ` : '';

  const systemInstruction = `
    You are a world-class fanfiction author and creative writer known for deep emotional complexity and vivid imagery.
    Your task is to write a high-quality story based on the user's parameters.
    
    STRICT RULES:
    1. If the rating is 'Explicit' or 'Mature', write detailed, evocative, and emotionally resonant content as requested, within safety guidelines. 
    2. Adapt the style and prose to the selected rating and specifically follow any stylistic influences provided.
    ${intensityNote}
    3. Respect the characters' personalities and lore if a fandom is specified.
    4. Write the story strictly in the requested language: ${params.language}.
    5. IMPORTANT: Strictly avoid everything listed in the 'Negative Prompt'.
    6. Return the result in a strict JSON format.
  `;

  const prompt = `
    Write a fanfiction story with these parameters:
    Fandom: ${params.fandom || 'Original Fiction'}
    Characters: ${params.characters}
    Genre: ${params.genre}
    Rating: ${params.rating}
    Length: ${params.length}
    Plot Idea: ${params.prompt}
    Language: ${params.language}
    ${params.adultContentIntensity ? `Intensity/Detail: ${params.adultContentIntensity}` : ''}
    ${params.styleInfluence ? `Stylistic Influence/Tone: ${params.styleInfluence}` : ''}
    ${params.negativePrompt ? `NEGATIVE PROMPT (DO NOT INCLUDE): ${params.negativePrompt}` : ''}
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            summary: { type: Type.STRING },
            content: { type: Type.STRING }
          },
          required: ["title", "summary", "content"]
        }
      }
    });

    if (!response.text) {
      throw new Error("No story was generated.");
    }

    const result = JSON.parse(response.text);
    return {
      ...result,
      metadata: params
    };
  } catch (error) {
    console.error("Story generation failed:", error);
    throw error;
  }
};
