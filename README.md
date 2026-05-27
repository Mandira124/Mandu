# 🌿 Mandu — Bilingual AI Voice Tutor

A warm, low-latency voice app for practicing **German and English** through natural conversation.

---

## Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Set up your API key
```bash
cp .env.example .env
```
Open `.env` and replace `sk-ant-your-key-here` with your key from [console.anthropic.com](https://console.anthropic.com).

### 3. Run the app
```bash
npm run dev
```

Open **http://localhost:3000** in **Chrome or Edge** (Firefox does not support the Web Speech API).

### 4. Allow microphone access
When the page loads, click the 🎤 mic button — your browser will ask for permission. Click **Allow**.

---

## How it works

| Layer | Technology |
|---|---|
| Speech-to-text | Browser Web Speech API (`SpeechRecognition`) |
| AI | Anthropic Claude (`claude-sonnet-4`) |
| Text-to-speech | Browser Speech Synthesis API |
| Language detection | German token frequency heuristic |

---

## Usage

- **Tap mic** → speak in English or German (or mix both)
- Mandu replies in the same language
- If you make a grammar mistake, Mandu gently corrects it and keeps the conversation going
- **Tap mic again** to stop recording early
- **Tap during speech** to skip Mandu's response

---

## Project Structure

```
mandu/
├── src/
│   ├── App.jsx                  # Main layout, assembles all components
│   ├── main.jsx                 # React entry point
│   ├── hooks/
│   │   └── useMandu.js          # Core logic: STT → AI → TTS pipeline
│   ├── services/
│   │   ├── claudeApi.js         # Anthropic API calls
│   │   ├── speechRecognition.js # Web Speech API wrapper
│   │   └── speechSynthesis.js   # TTS wrapper with voice selection
│   ├── components/
│   │   ├── MessageBubble.jsx    # Chat bubble (user + AI)
│   │   ├── MicButton.jsx        # Animated mic button
│   │   ├── WaveformBars.jsx     # Animated audio bars
│   │   ├── ThinkingDots.jsx     # AI thinking indicator
│   │   └── LangBadge.jsx        # EN/DE language indicator
│   ├── utils/
│   │   └── detectLang.js        # German/English detection
│   └── styles/
│       └── globals.css          # Animations + resets
├── .env.example
├── index.html
├── vite.config.js
└── package.json
```

---

## Customisation

**Change the AI personality** → edit `SYSTEM_PROMPT` in `src/services/claudeApi.js`

**Adjust response length** → change `max_tokens` in `claudeApi.js` (default: 140)

**Change history depth** → change `.slice(-10)` in `useMandu.js` (default: last 10 turns)

**Add more languages** → extend `detectLang.js` and add voices in `speechSynthesis.js`

---

## Browser Support

| Browser | Voice Input | TTS |
|---|---|---|
| Chrome | ✅ | ✅ |
| Edge | ✅ | ✅ |
| Safari | ⚠️ Partial | ✅ |
| Firefox | ❌ | ✅ |

For full voice support, use **Chrome** or **Edge**.
