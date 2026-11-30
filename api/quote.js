export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  const fields = ["name", "email", "phone", "location", "property", "solution", "length", "timing", "message"];
  const values = Object.fromEntries(fields.map((key) => [key, String(req.body?.[key] || "").trim().slice(0, 2000)]));
  if (!values.name || !values.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) return res.status(400).json({ error: "Name and a valid email are required." });
  if (!process.env.RESEND_API_KEY || !process.env.ARC_EMAIL_FROM) return res.status(503).json({ error: "Email delivery is not configured yet." });
  const body = fields.map((key) => `${key.toUpperCase()}: ${values[key] || "Not provided"}`).join("\n");
  try {
    const upstream = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { "Authorization": `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.ARC_EMAIL_FROM,
        to: [process.env.ARC_QUOTE_TO || "Riaan@arcfencing.co.za"],
        reply_to: values.email,
        subject: `Website quote request — ${values.name}`,
        text: body
      })
    });
    const result = await upstream.json();
    if (!upstream.ok) return res.status(502).json({ error: "Could not deliver the enquiry." });
    return res.status(200).json({ sent: true, id: result.id });
  } catch {
    return res.status(500).json({ error: "Email delivery error." });
  }
}