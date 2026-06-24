export default async function handler(req, res) {
  // Hanya izinkan request POST dari ChatBox
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { messages, system } = req.body;

  try {
    // Di sinilah server kita menelepon Anthropic dengan aman
    const anthropicRes = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY, // Kunci rahasia ambil dari Vercel
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-3-haiku-20240307', // Gunakan model Claude yang kamu inginkan
        max_tokens: 1000,
        system: system,
        messages: messages
      })
    });

    const data = await anthropicRes.json();
    
    // Kembalikan jawaban ke ChatBox
    res.status(200).json(data);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}