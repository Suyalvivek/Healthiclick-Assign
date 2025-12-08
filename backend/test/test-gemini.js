import ai from "../config/gemini.js";
console.log("inside test")
async function test() {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: "Say hello world",
    });
    console.log("Gemini OK:", response.text);
  } catch (error) {
    console.error("Gemini FAIL:", error.message);  // e.g., "invalid key" or "model not found"
  }
}
test();