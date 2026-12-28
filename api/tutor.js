export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed." });
  }

  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    return res.status(503).json({ error: "The AI tutor is not configured yet. Add GROQ_API_KEY in Vercel Environment Variables." });
  }

  const { prompt, json = false, subject = "ACCA" } = req.body || {};
  if (typeof prompt !== "string" || !prompt.trim()) {
    return res.status(400).json({ error: "Please enter a question or lesson request." });
  }
  if (prompt.length > 12000) {
    return res.status(413).json({ error: "That request is too long. Please shorten it and try again." });
  }

  try {
    const upstream = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: process.env.GROQ_MODEL || "llama-3.3-70b-versatile",
        messages: [
          {
            role: "system",
            content: `You are Aashna Gupta's careful ACCA ${subject} tutor. Teach accurately and clearly, explain calculations step by step, distinguish assumptions from facts, and never invent ACCA syllabus requirements. Use readable Markdown. For question-bank requests, return valid JSON only when JSON output is requested.`
          },
          { role: "user", content: prompt.trim() }
        ],
        temperature: 0.35,
        max_completion_tokens: json ? 5000 : 4500,
        ...(json ? { response_format: { type: "json_object" } } : {})
      })
    });

    const data = await upstream.json().catch(() => ({}));
    if (!upstream.ok) {
      console.error("Groq API error:", upstream.status, data?.error?.message || "Unknown error");
      return res.status(upstream.status === 429 ? 429 : 502).json({
        error: upstream.status === 429
          ? "The AI tutor is temporarily rate-limited. Please wait a moment and try again."
          : "The AI tutor service returned an error. Please try again shortly."
      });
    }

    const content = data?.choices?.[0]?.message?.content;
    if (typeof content !== "string" || !content.trim()) {
      return res.status(502).json({ error: "The AI tutor returned an empty response. Please try again." });
    }
    return res.status(200).json({ content });
  } catch (error) {
    console.error("Tutor route failed:", error);
    return res.status(500).json({ error: "Unable to reach the AI tutor. Check your connection and try again." });
  }
}
