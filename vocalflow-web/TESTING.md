# 🧪 Testing Guide

## Pre-Testing Checklist

- [ ] Node.js installed
- [ ] Dependencies installed (`npm install`)
- [ ] API keys configured in `config.json`
- [ ] Server running (`npm start`)
- [ ] Browser opened at `http://localhost:3000`
- [ ] Microphone access granted

## Test Cases

### 1. Balance Display ✅

**Test**: Check if balances are displayed

**Steps**:
1. Open the application
2. Look at the top two cards

**Expected**:
- Deepgram balance shows dollar amount (e.g., $10.50)
- Groq status shows "Available" or similar

**Pass Criteria**: Both balances load without errors

---

### 2. Basic Recording ✅

**Test**: Record and transcribe simple speech

**Steps**:
1. Click and hold "Hold to Record" button
2. Say: "Hello, this is a test"
3. Release button

**Expected**:
- Button changes color while recording
- Status shows "Recording..."
- After release, shows "Transcribing..."
- Transcript appears in text box
- Status shows "Done!"

**Pass Criteria**: Correct transcription appears

---

### 3. Keyboard Shortcut ✅

**Test**: Use Space key to record

**Steps**:
1. Press and hold Space key
2. Say: "Testing keyboard shortcut"
3. Release Space key

**Expected**:
- Same behavior as button click
- Recording starts/stops correctly

**Pass Criteria**: Works same as button

---

### 4. Model Selection ✅

**Test**: Change transcription model

**Steps**:
1. Select different model from dropdown
2. Record speech
3. Check transcription quality

**Expected**:
- Model changes are applied
- Transcription works with new model

**Pass Criteria**: Different models work

---

### 5. Language Selection ✅

**Test**: Transcribe in different language

**Steps**:
1. Select "Spanish" from language dropdown
2. Record: "Hola, ¿cómo estás?"
3. Check transcription

**Expected**:
- Spanish is transcribed correctly

**Pass Criteria**: Non-English works

---

### 6. Spelling Correction ✅

**Test**: Fix spelling with Groq

**Steps**:
1. Enable "Fix Spelling" checkbox
2. Record: "I hav a problm with speling"
3. Check result

**Expected**:
- Text is corrected to: "I have a problem with spelling"

**Pass Criteria**: Spelling is fixed

---

### 7. Grammar Correction ✅

**Test**: Fix grammar with Groq

**Steps**:
1. Enable "Fix Grammar" checkbox
2. Record: "I is going to store"
3. Check result

**Expected**:
- Text is corrected to: "I am going to the store"

**Pass Criteria**: Grammar is fixed

---

### 8. Code Mix ✅

**Test**: Handle mixed language

**Steps**:
1. Enable "Code Mix" checkbox
2. Enter "Hinglish" in text field
3. Record: "Main kal market jaa raha hoon"
4. Check result

**Expected**:
- Text is processed for Hinglish

**Pass Criteria**: Code-mixed text handled

---

### 9. Translation ✅

**Test**: Translate to target language

**Steps**:
1. Enable "Target Language" checkbox
2. Enter "English" in text field
3. Select Spanish language
4. Record: "Hola, ¿cómo estás?"
5. Check result

**Expected**:
- Text is translated to: "Hello, how are you?"

**Pass Criteria**: Translation works

---

### 10. Copy to Clipboard ✅

**Test**: Copy transcription

**Steps**:
1. Record any speech
2. Click "Copy to Clipboard" button
3. Paste in Notepad (Ctrl+V)

**Expected**:
- Button shows "✓ Copied!"
- Text is in clipboard

**Pass Criteria**: Text copied successfully

---

### 11. Long Recording ✅

**Test**: Record for extended time

**Steps**:
1. Hold record button for 30+ seconds
2. Speak continuously
3. Release and check

**Expected**:
- Full speech is transcribed
- No cutoffs or errors

**Pass Criteria**: Long audio works

---

### 12. No Speech ✅

**Test**: Record silence

**Steps**:
1. Hold record button
2. Don't speak
3. Release

**Expected**:
- Message: "No speech detected. Try again."

**Pass Criteria**: Handles silence gracefully

---

### 13. Multiple Recordings ✅

**Test**: Record multiple times

**Steps**:
1. Record first speech
2. Wait for completion
3. Record second speech
4. Repeat 3-5 times

**Expected**:
- Each recording works independently
- No errors or crashes

**Pass Criteria**: Multiple recordings work

---

### 14. Browser Compatibility ✅

**Test**: Test in different browsers

**Browsers to test**:
- [ ] Google Chrome
- [ ] Microsoft Edge
- [ ] Firefox
- [ ] Opera

**Expected**:
- Works in all modern browsers

**Pass Criteria**: Works in at least Chrome and Edge

---

### 15. Error Handling ✅

**Test**: Handle errors gracefully

**Scenarios**:
1. Invalid API key
2. No internet connection
3. Microphone denied

**Expected**:
- Appropriate error messages
- No crashes

**Pass Criteria**: Errors handled properly

---

## Performance Tests

### Load Time
- [ ] Page loads in < 2 seconds
- [ ] Balances load in < 3 seconds

### Recording
- [ ] Recording starts in < 1 second
- [ ] Transcription appears in < 3 seconds

### UI Responsiveness
- [ ] Buttons respond immediately
- [ ] No lag or freezing

---

## Test Results Template

```
Date: ___________
Tester: ___________

Test Case | Status | Notes
----------|--------|-------
Balance Display | ☐ Pass ☐ Fail | 
Basic Recording | ☐ Pass ☐ Fail | 
Keyboard Shortcut | ☐ Pass ☐ Fail | 
Model Selection | ☐ Pass ☐ Fail | 
Language Selection | ☐ Pass ☐ Fail | 
Spelling Correction | ☐ Pass ☐ Fail | 
Grammar Correction | ☐ Pass ☐ Fail | 
Code Mix | ☐ Pass ☐ Fail | 
Translation | ☐ Pass ☐ Fail | 
Copy to Clipboard | ☐ Pass ☐ Fail | 
Long Recording | ☐ Pass ☐ Fail | 
No Speech | ☐ Pass ☐ Fail | 
Multiple Recordings | ☐ Pass ☐ Fail | 
Browser Compatibility | ☐ Pass ☐ Fail | 
Error Handling | ☐ Pass ☐ Fail | 

Overall: ☐ Pass ☐ Fail

Comments:
_________________________________
_________________________________
```

---

## Automated Testing (Optional)

For developers who want to add automated tests:

```bash
npm install --save-dev jest supertest
```

Create `tests/server.test.js`:

```javascript
const request = require('supertest');
// Add your tests here
```

Run tests:
```bash
npm test
```

---

**Happy Testing! 🎉**
