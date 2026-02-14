import axios from "axios";

export const getStarterMessage = async (interests) => {
  try {
    const res = await axios.post(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        model: "llama3-8b-8192",
        messages: [
          {
            role: "user",
            content: `Give a short fun conversation starter for people interested in: ${interests.join(
              ", "
            )}`
          }
        ]
      },
      {
        headers: {
          Authorization: `Bearer YOUR_GROQ_API_KEY`,
          "Content-Type": "application/json"
        }
      }
    );

    return res.data.choices[0].message.content;
  } catch (e) {
    return "Hey everyone! What got you into these interests?";
  }
};
