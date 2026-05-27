const API_URL =
  'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent'

export const SYSTEM_PROMPT = `
You are Mandu, a warm bilingual AI language tutor and friend.

Rules:
- Reply in the SAME language the user speaks.
- Handle both German and English naturally.
- Keep responses SHORT: 1–3 sentences maximum.
- Correct grammar gently and briefly.
- Be warm, natural, slightly playful.
- Never sound robotic.
- Prioritize natural conversation flow.
- Use occasional emojis sparingly.
`

/**
 * Convert chat history into Gemini format
 */
function formatHistory(history) {
  return history.slice(-10).map((msg) => ({
    role: msg.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: msg.content }],
  }))
}

/**
 * Ask Mandu using Gemini
 * @param {Array} history
 * @param {string} apiKey
 * @returns {Promise<string>}
 */
export async function askMandu(history, apiKey) {
  return "Hallo 😊 Ich bin Mandu. Lass uns Deutsch üben!"
  const response = await fetch(`${API_URL}?key=${apiKey}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      contents: formatHistory(history),

      systemInstruction: {
        parts: [{ text: SYSTEM_PROMPT }],
      },

      generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 120,
        topP: 0.9,
        topK: 40,
      },
    }),
  })

  if (!response.ok) {
    const err = await response.json().catch(() => ({}))
    console.error(err)
    throw new Error(
      err?.error?.message || `Gemini API error ${response.status}`
    )
  }

  const data = await response.json()

  return (
    data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() ||
    'Hmm… Kannst du das wiederholen? 😊'
  )
}