const { GoogleGenAI } = require("@google/genai");
const ai = new GoogleGenAI({});
const Chatgpt_Generator = async (chat_History) => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: chat_History,
  });
  console.log("gemini-chat_History=>",response.text);
  return response.text;
};
module.exports = { Chatgpt_Generator };
// echo "# Fisrt_Gemini.io" >> README.md
// git init
// git add README.md
// git commit -m "first commit"
// git branch -M main
// git remote add origin https://github.com/Gauravmishra1411/Fisrt_Gemini.io.git
// git push -u origin main