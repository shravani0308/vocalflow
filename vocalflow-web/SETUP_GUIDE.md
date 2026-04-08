# 🚀 VocalFlow Setup Guide (Windows)

## Step-by-Step Installation

### 1️⃣ Install Node.js

1. Download Node.js from: https://nodejs.org/
2. Choose "LTS" version (recommended)
3. Run the installer
4. Click "Next" through all steps
5. Verify installation:
   ```bash
   node --version
   npm --version
   ```

### 2️⃣ Get API Keys

#### Deepgram API Key
1. Go to: https://deepgram.com
2. Sign up for free account
3. Go to Dashboard → API Keys
4. Create new API key
5. Copy the key

#### Groq API Key
1. Go to: https://console.groq.com
2. Sign up for account
3. Go to API Keys section
4. Create new API key
5. Copy the key

### 3️⃣ Configure the Application

1. Open `config.json` in Notepad
2. Replace `YOUR_DEEPGRAM_API_KEY_HERE` with your actual Deepgram key
3. Replace `YOUR_GROQ_API_KEY_HERE` with your actual Groq key
4. Save the file

Example:
```json
{
  "deepgramApiKey": "abc123xyz789...",
  "groqApiKey": "gsk_xyz123...",
  "port": 3000
}
```

### 4️⃣ Install Dependencies

**Option A: Using start.bat (Easiest)**
- Double-click `start.bat`
- It will automatically install dependencies and start the server

**Option B: Manual**
```bash
npm install
```

### 5️⃣ Run the Application

**Option A: Using start.bat**
- Double-click `start.bat`

**Option B: Manual**
```bash
npm start
```

### 6️⃣ Open in Browser

1. Open your web browser (Chrome recommended)
2. Go to: `http://localhost:3000`
3. Allow microphone access when prompted

## ✅ Testing

1. Click "Hold to Record" button
2. Speak: "Hello, this is a test"
3. Release the button
4. You should see the transcription appear

## 🎯 Features to Test

- ✅ Balance display (top cards)
- ✅ Voice recording (hold button or Space key)
- ✅ Real-time transcription
- ✅ Copy to clipboard
- ✅ Text processing (enable options in settings)

## 🐛 Common Issues

### Issue: "npm is not recognized"
**Solution**: Restart your computer after installing Node.js

### Issue: "Cannot find module"
**Solution**: Run `npm install` again

### Issue: "Microphone not working"
**Solution**: 
- Check browser permissions
- Use Chrome or Edge browser
- Allow microphone access

### Issue: "Balance shows Error"
**Solution**: 
- Check API keys in config.json
- Ensure keys are valid
- Check internet connection

### Issue: "Port 3000 already in use"
**Solution**: 
- Change port in config.json to 3001
- Or close other applications using port 3000

## 📱 Browser Compatibility

✅ **Recommended**: Google Chrome, Microsoft Edge
⚠️ **Works**: Firefox, Opera
❌ **Not Supported**: Internet Explorer

## 🔒 Security Tips

- Never share your API keys
- Don't commit config.json to GitHub
- Keep your keys secure

## 📦 Creating ZIP for Submission

1. Delete `node_modules` folder (if exists)
2. Ensure config.json has placeholder keys
3. Zip the entire folder
4. Submit the ZIP file

## 🎓 Assignment Checklist

- ✅ Windows compatible
- ✅ Web-based application
- ✅ Deepgram balance display
- ✅ Groq balance display
- ✅ Config file for API keys
- ✅ Proper file organization
- ✅ README included
- ✅ No node_modules in ZIP
- ✅ Easy to test

## 📞 Need Help?

Check the console (F12 in browser) for error messages.

---

**Good luck with your assignment! 🎉**
