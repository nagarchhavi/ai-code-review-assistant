import dotenv from "dotenv";
dotenv.config();

import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

export const reviewCode = async (code, language) => {
  try {
    const prompt = `
You are an expert software engineer.

Review the following ${language} code.

Please provide your response in the following format:

## Bugs
- List any bugs or logical errors.

## Performance Improvements
- Suggest performance optimizations.

## Best Practices
- Mention coding standards and best practices.

## Security Issues
- Mention any security concerns (if applicable).

## Improved Code
- Provide a cleaner and optimized version of the code.

Code:
${code}
`;

    const response = await ai.models.generateContent({
      model: "gemini-flash-latest",
      contents: prompt,
    });

    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    throw error;
  }
};
