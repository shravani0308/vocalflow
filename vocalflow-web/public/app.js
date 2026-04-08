let ws = null;
let mediaRecorder = null;
let audioContext = null;
let isRecording = false;
let accumulatedTranscript = '';

// DOM Elements
const recordBtn = document.getElementById('recordBtn');
const status = document.getElementById('status');
const transcript = document.getElementById('transcript');
const copyBtn = document.getElementById('copyBtn');
const waveform = document.getElementById('waveform');

// Settings
const modelSelect = document.getElementById('model');
const languageSelect = document.getElementById('language');
const fixSpellingCheck = document.getElementById('fixSpelling');
const fixGrammarCheck = document.getElementById('fixGrammar');
const codeMixEnabledCheck = document.getElementById('codeMixEnabled');
const codeMixInput = document.getElementById('codeMix');
const targetLangEnabledCheck = document.getElementById('targetLangEnabled');
const targetLangInput = document.getElementById('targetLang');
const groqModelSelect = document.getElementById('groqModel');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    fetchBalances();
    setupEventListeners();
    createWaveform();
});

// Fetch balances
async function fetchBalances() {
    try {
        const deepgramRes = await fetch('/api/balance/deepgram');
        const deepgramData = await deepgramRes.json();
        
        const deepgramBalanceEl = document.getElementById('deepgram-balance');
        if (deepgramData.success) {
            deepgramBalanceEl.textContent = `$${deepgramData.balance.toFixed(2)}`;
            deepgramBalanceEl.style.color = '#fff';
        } else {
            deepgramBalanceEl.textContent = '⚠️ Not Configured';
            deepgramBalanceEl.style.color = '#ffeb3b';
            deepgramBalanceEl.title = deepgramData.error || 'Please configure API key in config.json';
        }

        const groqRes = await fetch('/api/balance/groq');
        const groqData = await groqRes.json();
        
        const groqBalanceEl = document.getElementById('groq-balance');
        if (groqData.success) {
            groqBalanceEl.textContent = groqData.balance;
            groqBalanceEl.style.color = '#fff';
        } else {
            groqBalanceEl.textContent = '⚠️ Not Configured';
            groqBalanceEl.style.color = '#ffeb3b';
            groqBalanceEl.title = groqData.error || 'Please configure API key in config.json';
        }
    } catch (error) {
        console.error('Error fetching balances:', error);
        document.getElementById('deepgram-balance').textContent = 'Error';
        document.getElementById('groq-balance').textContent = 'Error';
    }
}

// Setup event listeners
function setupEventListeners() {
    // Record button
    recordBtn.addEventListener('mousedown', startRecording);
    recordBtn.addEventListener('mouseup', stopRecording);
    recordBtn.addEventListener('mouseleave', () => {
        if (isRecording) stopRecording();
    });

    // Keyboard shortcut (Space key)
    document.addEventListener('keydown', (e) => {
        if (e.code === 'Space' && !isRecording && e.target.tagName !== 'INPUT') {
            e.preventDefault();
            startRecording();
        }
    });

    document.addEventListener('keyup', (e) => {
        if (e.code === 'Space' && isRecording) {
            e.preventDefault();
            stopRecording();
        }
    });

    // Copy button
    copyBtn.addEventListener('click', () => {
        navigator.clipboard.writeText(transcript.textContent);
        copyBtn.textContent = '✓ Copied!';
        setTimeout(() => {
            copyBtn.textContent = '📋 Copy to Clipboard';
        }, 2000);
    });

    // Code mix toggle
    codeMixEnabledCheck.addEventListener('change', (e) => {
        codeMixInput.disabled = !e.target.checked;
    });

    // Target language toggle
    targetLangEnabledCheck.addEventListener('change', (e) => {
        targetLangInput.disabled = !e.target.checked;
    });
}

// Create waveform bars
function createWaveform() {
    for (let i = 0; i < 20; i++) {
        const bar = document.createElement('div');
        bar.className = 'bar';
        bar.style.animationDelay = `${i * 0.05}s`;
        waveform.appendChild(bar);
    }
}

// Start recording
async function startRecording() {
    if (isRecording) return;

    try {
        isRecording = true;
        accumulatedTranscript = '';
        transcript.textContent = 'Listening...';
        status.textContent = '🔴 Recording...';
        status.classList.add('recording');
        recordBtn.classList.add('recording');
        recordBtn.querySelector('.btn-text').textContent = 'Recording...';
        waveform.classList.add('active');
        copyBtn.disabled = true;

        // Get microphone access
        const stream = await navigator.mediaDevices.getUserMedia({ 
            audio: {
                channelCount: 1,
                sampleRate: 16000
            } 
        });

        // Setup audio context
        audioContext = new (window.AudioContext || window.webkitAudioContext)({ sampleRate: 16000 });
        const source = audioContext.createMediaStreamSource(stream);
        const processor = audioContext.createScriptProcessor(4096, 1, 1);

        source.connect(processor);
        processor.connect(audioContext.destination);

        // Connect to WebSocket
        ws = new WebSocket(`ws://${window.location.host}`);

        ws.onopen = () => {
            console.log('WebSocket connected');
            ws.send(JSON.stringify({
                type: 'start',
                model: modelSelect.value,
                language: languageSelect.value
            }));
        };

        ws.onmessage = (event) => {
            const data = JSON.parse(event.data);
            
            if (data.type === 'transcript') {
                if (data.isFinal && data.text) {
                    accumulatedTranscript = data.accumulated;
                    transcript.textContent = accumulatedTranscript || 'Listening...';
                }
            } else if (data.type === 'final') {
                accumulatedTranscript = data.text;
            }
        };

        ws.onerror = (error) => {
            console.error('WebSocket error:', error);
            stopRecording();
        };

        // Process audio
        processor.onaudioprocess = (e) => {
            if (!isRecording || !ws || ws.readyState !== WebSocket.OPEN) return;

            const inputData = e.inputBuffer.getChannelData(0);
            const pcm16 = convertFloat32ToInt16(inputData);
            const base64Audio = arrayBufferToBase64(pcm16.buffer);

            ws.send(JSON.stringify({
                type: 'audio',
                audio: base64Audio
            }));
        };

        // Store for cleanup
        window.audioStream = stream;
        window.audioProcessor = processor;

    } catch (error) {
        console.error('Error starting recording:', error);
        alert('Error accessing microphone. Please allow microphone access.');
        resetUI();
    }
}

// Stop recording
async function stopRecording() {
    if (!isRecording) return;

    isRecording = false;
    status.textContent = '⏳ Transcribing...';
    status.classList.remove('recording');
    recordBtn.classList.remove('recording');
    recordBtn.querySelector('.btn-text').textContent = 'Hold to Record';
    waveform.classList.remove('active');

    // Stop audio
    if (window.audioProcessor) {
        window.audioProcessor.disconnect();
        window.audioProcessor = null;
    }

    if (window.audioStream) {
        window.audioStream.getTracks().forEach(track => track.stop());
        window.audioStream = null;
    }

    if (audioContext) {
        audioContext.close();
        audioContext = null;
    }

    // Close WebSocket
    if (ws && ws.readyState === WebSocket.OPEN) {
        ws.send(JSON.stringify({ type: 'stop' }));
        
        // Wait for final transcript
        setTimeout(async () => {
            if (accumulatedTranscript) {
                // Process with Groq if needed
                const needsProcessing = fixSpellingCheck.checked || 
                                       fixGrammarCheck.checked || 
                                       (codeMixEnabledCheck.checked && codeMixInput.value) ||
                                       (targetLangEnabledCheck.checked && targetLangInput.value);

                if (needsProcessing) {
                    status.textContent = '🤖 Processing...';
                    const processedText = await processText(accumulatedTranscript);
                    transcript.textContent = processedText;
                } else {
                    transcript.textContent = accumulatedTranscript;
                }

                copyBtn.disabled = false;
                status.textContent = '✓ Done!';
            } else {
                transcript.textContent = 'No speech detected. Try again.';
                status.textContent = 'Ready';
            }

            ws.close();
            ws = null;

            setTimeout(() => {
                status.textContent = 'Ready';
            }, 2000);
        }, 1500);
    } else {
        resetUI();
    }
}

// Process text with Groq
async function processText(text) {
    try {
        const options = {
            model: groqModelSelect.value,
            fixSpelling: fixSpellingCheck.checked,
            fixGrammar: fixGrammarCheck.checked,
            codeMix: codeMixEnabledCheck.checked ? codeMixInput.value : null,
            targetLanguage: targetLangEnabledCheck.checked ? targetLangInput.value : null
        };

        const response = await fetch('/api/process-text', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ text, options })
        });

        const data = await response.json();
        return data.success ? data.text : text;
    } catch (error) {
        console.error('Error processing text:', error);
        return text;
    }
}

// Helper functions
function convertFloat32ToInt16(float32Array) {
    const int16Array = new Int16Array(float32Array.length);
    for (let i = 0; i < float32Array.length; i++) {
        const s = Math.max(-1, Math.min(1, float32Array[i]));
        int16Array[i] = s < 0 ? s * 0x8000 : s * 0x7FFF;
    }
    return int16Array;
}

function arrayBufferToBase64(buffer) {
    let binary = '';
    const bytes = new Uint8Array(buffer);
    for (let i = 0; i < bytes.byteLength; i++) {
        binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary);
}

function resetUI() {
    isRecording = false;
    status.textContent = 'Ready';
    status.classList.remove('recording');
    recordBtn.classList.remove('recording');
    recordBtn.querySelector('.btn-text').textContent = 'Hold to Record';
    waveform.classList.remove('active');
}
