/**
 * Speaks text using the browser Web Speech Synthesis API.
 * Picks the best available voice for the given language.
 */

function pickVoice(lang) {
  const voices = window.speechSynthesis.getVoices()
  const prefix = lang === 'DE' ? 'de' : 'en'

  return (
    voices.find(v => v.lang.startsWith(prefix) && /natural|neural|premium/i.test(v.name)) ||
    voices.find(v => v.lang.startsWith(prefix) && !/google/i.test(v.name)) ||
    voices.find(v => v.lang.startsWith(prefix)) ||
    null
  )
}

function stripEmoji(text) {
  return text
    .replace(/[\u{1F300}-\u{1FFFF}]/gu, '')
    .replace(/[🌿🎤🔊✨]/g, '')
    .trim()
}

/**
 * @param {string}   text       - Text to speak
 * @param {string}   lang       - 'DE' or 'EN'
 * @param {Function} onStart    - Called when speech begins
 * @param {Function} onEnd      - Called when speech ends
 */
export function speak(text, lang, onStart, onEnd) {
  window.speechSynthesis.cancel()

  const utt = new SpeechSynthesisUtterance(stripEmoji(text))
  utt.lang  = lang === 'DE' ? 'de-DE' : 'en-US'
  utt.rate  = 0.88
  utt.pitch = 1.06

  const voice = pickVoice(lang)
  if (voice) utt.voice = voice

  utt.onstart = onStart
  utt.onend   = onEnd
  utt.onerror = onEnd // treat error as end

  window.speechSynthesis.speak(utt)
}

export function stopSpeaking() {
  window.speechSynthesis.cancel()
}

/** Call once on app load to pre-load browser voices */
export function loadVoices() {
  return new Promise((resolve) => {
    const voices = window.speechSynthesis.getVoices()
    if (voices.length) return resolve(voices)
    window.speechSynthesis.addEventListener('voiceschanged', () => {
      resolve(window.speechSynthesis.getVoices())
    }, { once: true })
  })
}
