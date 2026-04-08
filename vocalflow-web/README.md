# 🎤 VocalFlow for Windows - Voice to Text Transcription

A web-based voice-to-text application for Windows, cloned from [VocalFlow macOS](https://github.com/Vocallabsai/vocalflow).

## 🎯 Assignment Features

✅ **Windows Compatible** - Web-based, works on any Windows PC  
✅ **Deepgram Balance Display** - Shows your account balance in real-time  
✅ **Groq Balance Display** - Shows API status and connectivity  
✅ **Config File** - Hardcoded API keys in `config.json`  
✅ **Organized Structure** - Clean, professional file organization  
✅ **Easy Testing** - Just double-click `start.bat` to run  
✅ **Complete Documentation** - Multiple guides included  

## 🌟 Core Features

- **Real-time Voice Transcription** using Deepgram API
- **AI Text Processing** with Groq (spelling, grammar, translation)
- **Balance Display** for both Deepgram and Groq accounts
- **Multi-Language Support** (English, Spanish, French, German, Hindi, etc.)
- **Code-Mix Support** (e.g., Hinglish, Spanglish)
- **Keyboard Shortcut** - Press and hold Space to record
- **Copy to Clipboard** - One-click copy functionality
- **Modern UI** - Beautiful, responsive design

## 📋 Prerequisites

- **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
- **Deepgram API Key** - [Get free key](https://deepgram.com)
- **Groq API Key** - [Get free key](https://console.groq.com)

## ⚡ Quick Start (Windows)

### ⚠️ IMPORTANT: Configure API Keys First!

Before running the app, you MUST add your API keys to `config.json`:

1. **Get API Keys** (FREE):
   - Deepgram: https://deepgram.com (Sign up → Dashboard → API Keys)
   - Groq: https://console.groq.com (Sign up → API Keys)
   - **See `HOW_TO_GET_API_KEYS.md` for detailed instructions**

2. **Edit `config.json`**:
   ```json
   {
     "deepgramApiKey": "paste-your-deepgram-key-here",
     "groqApiKey": "paste-your-groq-key-here"
   }
   ```

3. **Save the file**

### Method 1: Using start.bat (Easiest)

1. **Double-click `start.bat`** - It will install dependencies and start the server
2. **Browser opens automatically** at `http://localhost:3000`
3. **Allow microphone access** when prompted
4. **Check balances** - Top cards should show your account balances
5. **Click "Hold to Record"** and start speaking!

### Method 2: Manual Installation

```bash
# Install dependencies
npm install

# Start the server
npm start

# Open browser
http://localhost:3000
```

## 🎯 How to Use

1. **Check Balances** - View your Deepgram and Groq balances at the top
2. **Configure Settings** - Select model, language, and processing options
3. **Record Audio**:
   - Click and hold "Hold to Record" button, OR
   - Press and hold **Space** key
4. **Speak clearly** into your microphone
5. **Release** to stop recording
6. **View Transcript** - Your text appears in the transcript box
7. **Copy** - Click "Copy to Clipboard" to copy the text

## 📁 Project Structure

```
vocalflow-web/
├── server.js              # Node.js backend server
├── config.json            # API keys configuration ⚙️
├── package.json           # Dependencies
├── start.bat              # Windows launcher 🚀
├── README.md              # This file
├── SETUP_GUIDE.md         # Detailed setup instructions
├── TESTING.md             # Testing guide
├── quick-start.md         # 5-minute quick start
├── ASSIGNMENT_SUMMARY.md  # Assignment details
├── public/
│   ├── index.html         # Main UI
│   ├── style.css          # Styling
│   └── app.js             # Frontend JavaScript
└── .gitignore             # Git ignore rules
```

## 🔧 API Endpoints

- `GET /api/balance/deepgram` - Get Deepgram account balance
- `GET /api/balance/groq` - Get Groq API status
- `GET /api/models/deepgram` - Get available Deepgram models
- `POST /api/process-text` - Process text with Groq
- `WebSocket /` - Real-time audio streaming

## 🐛 Troubleshooting

### Error: "⚠️ Not Configured" or "401 Unauthorized"

**This means your API keys are not configured!**

**Solution:**
1. Read `HOW_TO_GET_API_KEYS.md` for detailed instructions
2. Get free API keys from Deepgram and Groq
3. Edit `config.json` and paste your keys
4. Restart the server
5. Run `npm run check` to verify setup

### Microphone not working
- Check browser permissions
- Ensure HTTPS or localhost
- Try Chrome or Edge browser

### No transcription
- Verify Deepgram API key in config.json
- Check console for errors
- Ensure internet connection
- Run `npm run check` to verify setup

### Balance not showing
- Verify API keys are correct and complete
- Check API key permissions on provider websites
- Restart the server
- Check server console for error messages

### Port 3000 already in use
- Change port in config.json to 3001 or another port
- Or close other applications using port 3000

### npm command not found
- Install Node.js from https://nodejs.org
- Restart your computer
- Try again

## 🔐 Security

- Never commit `config.json` with real API keys to public repositories
- Use environment variables for production
- Keep API keys secure

## 📦 Building for Production

For production deployment:

1. Use environment variables instead of config.json
2. Enable HTTPS
3. Add rate limiting
4. Implement user authentication

## 🤝 Support

For issues or questions:
- Check the console for error messages
- Verify API keys are valid
- Ensure all dependencies are installed

## 📄 License

MIT License

---

**Made with ❤️ for VocalFlow Assignment**
