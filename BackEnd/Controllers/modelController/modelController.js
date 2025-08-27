import ollama from "ollama";
import axios from "axios";

export const reqModel = async (req, res) => {
  const { query } = req.body;
  try {
    const response = await ollama.chat({
      model: "mistral:latest",
      messages: [{ role: "user", content: query }],
    });
    // const data = await response.json()
    return res.status(200).json({ reply: response });
  } catch (error) {
    console.log("error: ", error);
    return res.status(500).json({ error: "Internal server error. " });
  }
};
