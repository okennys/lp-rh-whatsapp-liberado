import { GoogleGenAI } from "@google/genai";

async function generateIdentityImages() {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  
  const frontResponse = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        {
          text: 'A clean, professional illustration of the front side of a generic Brazilian identity card (RG). It should have a green border, a placeholder for a portrait photo on the left, and placeholders for name and filiation on the right. Official document style, but generic and illustrative.',
        },
      ],
    },
  });

  const backResponse = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        {
          text: 'A clean, professional illustration of the back side of a generic Brazilian identity card (RG). It should have a green border, placeholders for registration numbers (RG, CPF), dates, and a signature area. Official document style, but generic and illustrative.',
        },
      ],
    },
  });

  let frontImg = "";
  let backImg = "";

  for (const part of frontResponse.candidates[0].content.parts) {
    if (part.inlineData) {
      frontImg = `data:image/png;base64,${part.inlineData.data}`;
    }
  }

  for (const part of backResponse.candidates[0].content.parts) {
    if (part.inlineData) {
      backImg = `data:image/png;base64,${part.inlineData.data}`;
    }
  }

  console.log("FRONT_IMAGE_START");
  console.log(frontImg);
  console.log("FRONT_IMAGE_END");
  console.log("BACK_IMAGE_START");
  console.log(backImg);
  console.log("BACK_IMAGE_END");
}

generateIdentityImages();
