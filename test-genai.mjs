import { GoogleGenAI } from "@google/genai";

try {
  const ai = new GoogleGenAI({ apiKey: "test-key" });
  console.log("SDK initialized");
  await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: "hello"
  }).catch(e => console.error("API error:", e.message));
} catch (e) {
  console.error("Init error:", e.message);
}
