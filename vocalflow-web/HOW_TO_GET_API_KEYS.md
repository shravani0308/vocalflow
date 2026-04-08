# 🔑 How to Get API Keys

## ⚠️ IMPORTANT: You MUST configure API keys before using the app!

The error `401 Unauthorized` means your API keys are not configured or invalid.

---

## 1️⃣ Get Deepgram API Key (FREE)

### Step 1: Sign Up
1. Go to: **https://deepgram.com**
2. Click "Sign Up" or "Get Started"
3. Create a free account (no credit card required)

### Step 2: Get API Key
1. After login, go to **Dashboard**
2. Click on **API Keys** in the left sidebar
3. Click **Create a New API Key**
4. Give it a name (e.g., "VocalFlow")
5. Click **Create Key**
6. **COPY THE KEY** - It looks like: `abc123def456...`

### Step 3: Add to config.json
1. Open `config.json` in Notepad
2. Replace `YOUR_DEEPGRAM_API_KEY_HERE` with your actual key
3. Save the file

Example:
```json
{
  "deepgramApiKey": "abc123def456ghi789jkl012mno345pqr678stu901vwx234yz",
  "groqApiKey": "YOUR_GROQ_API_KEY_HERE"
}
```

---

## 2️⃣ Get Groq API Key (FREE)

### Step 1: Sign Up
1. Go to: **https://console.groq.com**
2. Click "Sign Up" or "Get Started"
3. Create a free account

### Step 2: Get API Key
1. After login, go to **API Keys** section
2. Click **Create API Key**
3. Give it a name (e.g., "VocalFlow")
4. Click **Create**
5. **COPY THE KEY** - It looks like: `gsk_abc123...`

### Step 3: Add to config.json
1. Open `config.json` in Notepad
2. Replace `YOUR_GROQ_API_KEY_HERE` with your actual key
3. Save the file

Example:
```json
{
  "deepgramApiKey": "abc123def456ghi789jkl012mno345pqr678stu901vwx234yz",
  "groqApiKey": "gsk_abc123def456ghi789jkl012mno345pqr678"
}
```

---

## 3️⃣ Final config.json Example

Your `config.json` should look like this (with YOUR actual keys):

```json
{
  "deepgramApiKey": "abc123def456ghi789jkl012mno345pqr678stu901vwx234yz",
  "groqApiKey": "gsk_abc123def456ghi789jkl012mno345pqr678",
  "port": 3000,
  "settings": {
    "defaultModel": "nova-3-general",
    "defaultLanguage": "en-US"
  }
}
```

---

## 4️⃣ Restart the Server

After adding your API keys:

1. **Stop the server** (Press Ctrl+C in the terminal)
2. **Start again** by double-clicking `start.bat`
3. **Refresh your browser** at http://localhost:3000

---

## ✅ Verify It's Working

After restarting:

1. Open http://localhost:3000
2. Check the top cards:
   - **Deepgram Balance** should show a dollar amount (e.g., $10.00)
   - **Groq Status** should show "Active ✓"
3. If you still see "⚠️ Not Configured", your keys are invalid

---

## 🐛 Troubleshooting

### Still getting 401 error?

**Check these:**
- ✅ Did you copy the ENTIRE API key? (They're very long)
- ✅ No extra spaces before or after the key?
- ✅ Did you save config.json after editing?
- ✅ Did you restart the server after saving?
- ✅ Are the keys inside quotes? `"your-key-here"`

### Keys not working?

**Deepgram:**
- Make sure you're using the API key, not the project ID
- Check if your account is active
- Try creating a new API key

**Groq:**
- Make sure the key starts with `gsk_`
- Check if your account is verified
- Try creating a new API key

---

## 💰 Free Tier Limits

### Deepgram
- **Free Credits**: $200 for new accounts
- **Usage**: ~45 hours of audio transcription
- **Expires**: After 90 days

### Groq
- **Free Tier**: Available
- **Rate Limits**: Generous for testing
- **No Credit Card**: Required for signup

---

## 🔒 Security Tips

- ❌ **Never share your API keys publicly**
- ❌ **Don't commit config.json with real keys to GitHub**
- ✅ **Keep your keys secure**
- ✅ **Regenerate keys if compromised**

---

## 📞 Need More Help?

1. Check the server console for error messages
2. Verify your keys are correct on the provider websites
3. Try creating new API keys
4. Make sure you have internet connection

---

**Once configured, you're ready to use VocalFlow! 🎉**
