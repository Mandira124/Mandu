import { useState, useEffect, useRef, useCallback } from 'react'
import { detectLang }       from '../utils/detectLang'
import { askMandu }         from '../services/geminiApi'
import { createRecognition } from '../services/speechRecognition'
import { speak, stopSpeaking, loadVoices } from '../services/speechSynthesis'

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY || ''

const WELCOME = {
  id: 0,
  role: 'assistant',
  content: "Hallo! I'm Mandu 🌿 — your bilingual language friend. Press the mic and let's talk, auf Deutsch or in English. I'll keep it natural!",
  lang: 'EN',
}

/**
 * useMandu — central hook that wires together:
 *  - Speech recognition
 *  - Claude API
 *  - Text-to-speech
 *  - Conversation history
 */
export function useMandu() {
  const [messages,   setMessages]   = useState([WELCOME])
  const [status,     setStatus]     = useState('idle')   // idle | listening | thinking | speaking
  const [liveText,   setLiveText]   = useState('')
  const [lang,       setLang]       = useState('EN')
  const [error,      setError]      = useState('')
  const [supported,  setSupported]  = useState(true)

  const recRef     = useRef(null)
  const histRef    = useRef([])            // rolling API message history
  const statusRef  = useRef('idle')
  const langRef    = useRef('EN')
  const idRef      = useRef(1)

  // Keep refs in sync
  useEffect(() => { statusRef.current = status }, [status])
  useEffect(() => { langRef.current   = lang   }, [lang])

  // Pre-load TTS voices
  useEffect(() => { loadVoices() }, [])

  // Init speech recognition
  useEffect(() => {
    const rec = createRecognition({
      onInterim: (text) => setLiveText(text),
      onFinal:   (text) => { setLiveText(''); handleUserMessage(text) },
      onError:   (err)  => { setError(`Mic error: ${err}`); setStatus('idle'); setLiveText('') },
      onEnd:     ()     => { if (statusRef.current === 'listening') setStatus('idle') },
    })

    if (!rec.supported) setSupported(false)
    recRef.current = rec
  }, []) // eslint-disable-line

  const handleUserMessage = useCallback(async (text) => {
    if (!text.trim()) return

    const detectedLang = detectLang(text)
    setLang(detectedLang)
    setStatus('thinking')
    setError('')

    const id = idRef.current++
    setMessages(prev => [...prev, { id, role: 'user', content: text, lang: detectedLang }])

    // Build new history and trim
    const newHistory = [...histRef.current, { role: 'user', content: text }].slice(-10)
    histRef.current  = newHistory

    try {
      const aiText    = await askMandu(newHistory, API_KEY)
      const aiLang    = detectLang(aiText)
      const aiId      = idRef.current++

      histRef.current = [...newHistory, { role: 'assistant', content: aiText }].slice(-10)
      setMessages(prev => [...prev, { id: aiId, role: 'assistant', content: aiText, lang: aiLang }])

      setStatus('speaking')
      speak(
        aiText,
        aiLang,
        () => setStatus('speaking'),
        () => setStatus('idle'),
      )
    } catch (err) {
      setStatus('idle')
      setError(err.message || 'Connection error — check your API key.')
    }
  }, [])

  const toggleMic = useCallback(() => {
    const rec = recRef.current
    if (!rec || !supported) return

    setError('')

    if (status === 'speaking') {
      stopSpeaking()
      setStatus('idle')
      return
    }
    if (status === 'listening') {
      rec.stop()
      return
    }
    if (status === 'thinking') return

    // Start listening
    rec.setLang?.(langRef.current)
    rec.start()
    setStatus('listening')
  }, [status, supported])

  return {
    messages,
    status,
    liveText,
    lang,
    error,
    supported,
    toggleMic,
  }
}
