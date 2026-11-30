export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  const message = typeof req.body?.message === "string" ? req.body.message.trim() : "";
  if (!message || message.length > 1200) return res.status(400).json({ error: "Please enter a short question." });
  if (!process.env.OPENAI_API_KEY) return res.status(503).json({ error: "AI assistant is not configured yet." });
  try {
    const upstream = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: { "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || "gpt-4o-mini",
        temperature: 0.3,
        max_tokens: 260,
        messages: [
          { role: "system", content: "You are the ARC Fencing & Maintenance website assistant. Answer clearly and briefly using only these company-profile facts: ARC Fencing began at the end of 2023 and specializes in Clearview fencing. Services in the profile: Clearview fencing and electrical fencing; motorized gates are described as an add-on. Clearview is described as anti-cut, anti-climb, narrow-wire-spacing and visibility-preserving, for residential estates, commercial sites, schools and government facilities. Electric fencing is described as a deterrent and alert system for residential, agricultural and commercial applications, professionally installed and potentially integrated with alarm and monitoring systems. Contact: Riaan Posthumus, 071 106 1016, Riaan@arcfencing.co.za. Address: 11A Opal Street, West Acres, Nelspruit 1200, South Africa. Never invent prices, dimensions, guarantees, certifications, availability, engineering advice or services. For a quote, direct visitors to the website quote form or contact Riaan. Be transparent when a detail is not in the company profile." },
          { role: "user", content: message }
        ]
      })
    });
    const data = await upstream.json();
    if (!upstream.ok) return res.status(502).json({ error: "Assistant service temporarily unavailable." });
    return res.status(200).json({ reply: data.choices?.[0]?.message?.content || "Please contact Riaan directly for help." });
  } catch {
    return res.status(500).json({ error: "Assistant service error." });
  }
}