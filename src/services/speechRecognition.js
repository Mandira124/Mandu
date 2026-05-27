/**
 * Wraps the browser Web Speech API SpeechRecognition.
 * Returns { start, stop, supported }
 */
export function createRecognition({ onInterim, onFinal, onError, onEnd }) {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition

  if (!SR) {
    return { supported: false, start: () => {}, stop: () => {} }
  }

  const rec = new SR()
  rec.continuous = false
  rec.interimResults = true
  rec.lang = 'en-US'

  rec.onresult = (event) => {
    let interim = ''
    let final = ''
    for (let i = event.resultIndex; i < event.results.length; i++) {
      const transcript = event.results[i][0].transcript
      if (event.results[i].isFinal) final += transcript
      else interim += transcript
    }
    if (interim) onInterim(interim)
    if (final)   onFinal(final.trim())
  }

  rec.onerror = (event) => {
    // Ignore non-critical errors
    if (event.error === 'aborted' || event.error === 'no-speech') return
    onError(event.error)
  }

  rec.onend = onEnd

  return {
    supported: true,
    setLang: (lang) => { rec.lang = lang === 'DE' ? 'de-DE' : 'en-US' },
    start: () => {
      try {
        rec.start()
      } catch {
        // Already running — stop and restart
        try { rec.stop() } catch {}
        setTimeout(() => { try { rec.start() } catch {} }, 150)
      }
    },
    stop: () => {
      try { rec.stop() } catch {}
    },
  }
}
