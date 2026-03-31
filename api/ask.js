export default async function handler(req, res) {
  const { prompt } = req.body;

  const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: "mistralai/mistral-7b-instruct",
      messages: [
        {
          role: "user",
          content: `Analyze this decision and give:
          - Best choice
          - Pros & Cons
          - Final recommendation
          - Confidence level

          Decision: ${prompt}`
        }
      ]
    })
  });

  const data = await response.json();
  res.status(200).json(data);
}
