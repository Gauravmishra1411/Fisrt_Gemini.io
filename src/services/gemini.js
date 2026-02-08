const { GoogleGenAI } = require("@google/genai");

// The client gets the API key from the environment variable `GEMINI_API_KEY`.
const ai = new GoogleGenAI({
  apiKey: "AIzaSyB-DMJv18j2LBbyHWmxbL-I1u8pGHxy8kY",
});

 
const generateContent = async (base64ImageFile) => {
  const contents = [
    {
      inlineData: {
        mimeType: "image/jpeg",
        data: base64ImageFile,
      },
    },
    { text: "Caption this image." },
  ];

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: contents,
    config: {
      systemInstruction: [
        "best caption for the image",
        "Generate a short Hinglish caption that feels natural, friendly, and engaging.",
        "You analyze images carefully and generate a natural, human-like caption describing the main subject, setting, and mood in one or two sentences.",
        "You are a creative storyteller. Generate a unique, expressive, and visually descriptive caption based on the image.",
        "You are a social media expert. Create a catchy, friendly, and engaging caption suitable for social media posts.",
      ],
    },
  });

  // console.log("hello file gemini", response.text);
  return response.text;
};

module.exports = generateContent;
