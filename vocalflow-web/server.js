const express = require('express');
const cors = require('cors');
const axios = require('axios');
const WebSocket = require('ws');
const fs = require('fs');
const path = require('path');

const app = express();

// Load config
let config = {};
try {
    config = JSON.parse(fs.readFileSync('./config.json', 'utf8'));
} catch (error) {
    console.error('❌ Error loading config.json:', error.message);
    process.exit(1);
}

const PORT = config.port || 3000;
const DEEPGRAM_API_KEY = config.deepgramApiKey;
const GROQ_API_KEY = config.groqApiKey;

// Validate API keys
console.log('\n🔍 Checking Configuration...\n');

if (!DEEPGRAM_API_KEY || DEEPGRAM_API_KEY === 'YOUR_DEEPGRAM_API_KEY_HERE') {
    console.error('❌ DEEPGRAM API KEY NOT CONFIGURED!');
    console.error('📝 Please edit config.json and add your Deepgram API key');
    console.error('🔗 Get your key from: https://deepgram.com\n');
} else {
    console.log('✅ Deepgram API Key: Configured');
}

if (!GROQ_API_KEY || GROQ_API_KEY === 'YOUR_GROQ_API_KEY_HERE') {
    console.error('❌ GROQ API KEY NOT CONFIGURED!');
    console.error('📝 Please edit config.json and add your Groq API key');
    console.error('🔗 Get your key from: https://console.groq.com\n');
} else {
    console.log('✅ Groq API Key: Configured');
}

if (!DEEPGRAM_API_KEY || DEEPGRAM_API_KEY === 'YOUR_DEEPGRAM_API_KEY_HERE' ||
    !GROQ_API_KEY || GROQ_API_KEY === 'YOUR_GROQ_API_KEY_HERE') {
    console.error('\n⚠️  WARNING: API keys not configured. The app will not work properly.');
    console.error('⚠️  Please configure your API keys in config.json before using the app.\n');
}

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Get Deepgram Balance
app.get('/api/balance/deepgram', async (req, res) => {
    if (!DEEPGRAM_API_KEY || DEEPGRAM_API_KEY === 'YOUR_DEEPGRAM_API_KEY_HERE') {
        return res.json({ 
            success: false, 
            balance: 0, 
            error: 'API key not configured. Please add your Deepgram API key in config.json' 
        });
    }

    try {
        const response = await axios.get('https://api.deepgram.com/v1/projects', {
            headers: {
                'Authorization': `Token ${DEEPGRAM_API_KEY}`
            }
        });

        if (response.data && response.data.projects && response.data.projects.length > 0) {
            const project = response.data.projects[0];
            const balance = project.balance || 0;
            res.json({ 
                success: true, 
                balance: balance,
                currency: 'USD'
            });
        } else {
            res.json({ success: true, balance: 0 });
        }
    } catch (error) {
        console.error('Deepgram balance error:', error.message);
        res.json({ 
            success: false, 
            balance: 0, 
            error: 'Invalid API key or network error. Please check your Deepgram API key in config.json' 
        });
    }
});

// Get Groq Balance (Note: Groq doesn't have public balance API, returning mock data)
app.get('/api/balance/groq', async (req, res) => {
    if (!GROQ_API_KEY || GROQ_API_KEY === 'YOUR_GROQ_API_KEY_HERE') {
        return res.json({ 
            success: false, 
            balance: 'Not Configured', 
            error: 'API key not configured. Please add your Groq API key in config.json' 
        });
    }

    try {
        // Groq doesn't have a public balance endpoint yet
        // This is a placeholder - you can check usage instead
        const response = await axios.get('https://api.groq.com/openai/v1/models', {
            headers: {
                'Authorization': `Bearer ${GROQ_API_KEY}`
            }
        });

        if (response.data) {
            res.json({ 
                success: true, 
                balance: 'Active ✓',
                note: 'Groq API is connected'
            });
        } else {
            res.json({ success: true, balance: 'Unknown' });
        }
    } catch (error) {
        console.error('Groq balance error:', error.message);
        res.json({ 
            success: false, 
            balance: 'Error', 
            error: 'Invalid API key or network error. Please check your Groq API key in config.json' 
        });
    }
});

// Get available models
app.get('/api/models/deepgram', async (req, res) => {
    try {
        const response = await axios.get('https://api.deepgram.com/v1/models', {
            headers: {
                'Authorization': `Token ${DEEPGRAM_API_KEY}`
            }
        });

        const models = response.data.stt || [];
        const streamingModels = models
            .filter(m => m.streaming && m.canonical_name)
            .map(m => ({
                name: m.canonical_name,
                displayName: m.name,
                languages: m.languages || []
            }));

        res.json({ success: true, models: streamingModels });
    } catch (error) {
        console.error('Models error:', error.message);
        res.json({ success: false, models: [] });
    }
});

// Process text with Groq
app.post('/api/process-text', async (req, res) => {
    try {
        const { text, options } = req.body;
        
        if (!options || (!options.fixSpelling && !options.fixGrammar && !options.codeMix && !options.targetLanguage)) {
            return res.json({ success: true, text: text });
        }

        let prompt = `Process this text: "${text}"\n\nInstructions:\n`;
        
        if (options.fixSpelling) prompt += '- Fix spelling errors\n';
        if (options.fixGrammar) prompt += '- Fix grammar errors\n';
        if (options.codeMix) prompt += `- Handle code-mixed text with ${options.codeMix}\n`;
        if (options.targetLanguage) prompt += `- Translate to ${options.targetLanguage}\n`;
        
        prompt += '\nReturn ONLY the processed text, nothing else.';

        const response = await axios.post(
            'https://api.groq.com/openai/v1/chat/completions',
            {
                model: options.model || 'llama-3.3-70b-versatile',
                messages: [
                    { role: 'system', content: 'You are a helpful assistant that processes text.' },
                    { role: 'user', content: prompt }
                ],
                temperature: 0.3
            },
            {
                headers: {
                    'Authorization': `Bearer ${GROQ_API_KEY}`,
                    'Content-Type': 'application/json'
                }
            }
        );

        const processedText = response.data.choices[0].message.content.trim();
        res.json({ success: true, text: processedText });
    } catch (error) {
        console.error('Process text error:', error.message);
        res.json({ success: false, text: req.body.text });
    }
});

// WebSocket server for Deepgram streaming
const server = app.listen(PORT, () => {
    console.log(`\n🎤 VocalFlow Server Running!`);
    console.log(`📡 Server: http://localhost:${PORT}`);
    console.log(`🔑 Deepgram API: ${DEEPGRAM_API_KEY ? '✓ Configured' : '✗ Missing'}`);
    console.log(`🤖 Groq API: ${GROQ_API_KEY ? '✓ Configured' : '✗ Missing'}`);
    console.log(`\n👉 Open http://localhost:${PORT} in your browser\n`);
});

const wss = new WebSocket.Server({ server });

wss.on('connection', (clientWs) => {
    console.log('Client connected');
    let deepgramWs = null;
    let accumulatedTranscript = '';

    clientWs.on('message', async (message) => {
        try {
            const data = JSON.parse(message);

            if (data.type === 'start') {
                accumulatedTranscript = '';
                const { model, language } = data;
                
                const deepgramUrl = `wss://api.deepgram.com/v1/listen?` +
                    `encoding=linear16&sample_rate=16000&channels=1` +
                    `&model=${model}&language=${language}` +
                    `&punctuate=true&interim_results=true`;

                deepgramWs = new WebSocket(deepgramUrl, {
                    headers: {
                        'Authorization': `Token ${DEEPGRAM_API_KEY}`
                    }
                });

                deepgramWs.on('open', () => {
                    console.log('Deepgram connected');
                    clientWs.send(JSON.stringify({ type: 'ready' }));
                });

                deepgramWs.on('message', (data) => {
                    const response = JSON.parse(data);
                    const transcript = response.channel?.alternatives?.[0]?.transcript || '';

                    if (response.is_final && transcript) {
                        if (accumulatedTranscript) accumulatedTranscript += ' ';
                        accumulatedTranscript += transcript;
                    }

                    clientWs.send(JSON.stringify({
                        type: 'transcript',
                        text: transcript,
                        isFinal: response.is_final,
                        accumulated: accumulatedTranscript
                    }));

                    if (response.is_final && response.speech_final) {
                        clientWs.send(JSON.stringify({
                            type: 'final',
                            text: accumulatedTranscript
                        }));
                    }
                });

                deepgramWs.on('error', (error) => {
                    console.error('Deepgram error:', error);
                    clientWs.send(JSON.stringify({ type: 'error', message: error.message }));
                });

            } else if (data.type === 'audio' && deepgramWs) {
                const audioBuffer = Buffer.from(data.audio, 'base64');
                if (deepgramWs.readyState === WebSocket.OPEN) {
                    deepgramWs.send(audioBuffer);
                }

            } else if (data.type === 'stop' && deepgramWs) {
                if (deepgramWs.readyState === WebSocket.OPEN) {
                    deepgramWs.send(Buffer.alloc(0)); // Send empty frame
                    setTimeout(() => {
                        deepgramWs.close();
                        clientWs.send(JSON.stringify({
                            type: 'final',
                            text: accumulatedTranscript
                        }));
                    }, 1000);
                }
            }
        } catch (error) {
            console.error('WebSocket message error:', error);
        }
    });

    clientWs.on('close', () => {
        console.log('Client disconnected');
        if (deepgramWs) {
            deepgramWs.close();
        }
    });
});
