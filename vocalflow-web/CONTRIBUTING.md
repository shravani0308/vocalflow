# Contributing to VocalFlow

## Assignment Project

This is an assignment project for Windows voice-to-text application.

## Original Repository

Based on: https://github.com/Vocallabsai/vocalflow

## Features Added

1. ✅ Deepgram balance display
2. ✅ Groq balance display  
3. ✅ Web-based interface (works on Windows)
4. ✅ Config file for API keys
5. ✅ Real-time transcription
6. ✅ Text processing with Groq

## Technology Stack

- **Backend**: Node.js + Express
- **Frontend**: Vanilla JavaScript
- **APIs**: Deepgram (transcription), Groq (text processing)
- **WebSocket**: Real-time audio streaming

## Setup for Development

1. Clone the repository
2. Run `npm install`
3. Configure `config.json` with your API keys
4. Run `npm start`
5. Open `http://localhost:3000`

## Code Structure

```
vocalflow-web/
├── server.js          # Main server with API endpoints
├── public/
│   ├── index.html     # UI
│   ├── style.css      # Styling
│   └── app.js         # Client-side logic
└── config.json        # Configuration
```

## License

MIT
