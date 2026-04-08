// Quick setup checker for VocalFlow
const fs = require('fs');

console.log('\n🔍 VocalFlow Setup Checker\n');
console.log('='.repeat(50));

// Check Node.js version
console.log('\n📦 Node.js Version:');
console.log(`   ${process.version}`);
if (parseInt(process.version.slice(1)) < 14) {
    console.log('   ⚠️  Warning: Node.js 14+ recommended');
} else {
    console.log('   ✅ OK');
}

// Check config.json exists
console.log('\n📄 Config File:');
if (fs.existsSync('./config.json')) {
    console.log('   ✅ config.json found');
    
    try {
        const config = JSON.parse(fs.readFileSync('./config.json', 'utf8'));
        
        // Check Deepgram API key
        console.log('\n🔑 Deepgram API Key:');
        if (!config.deepgramApiKey || config.deepgramApiKey === 'YOUR_DEEPGRAM_API_KEY_HERE') {
            console.log('   ❌ NOT CONFIGURED');
            console.log('   📝 Please add your Deepgram API key in config.json');
            console.log('   🔗 Get it from: https://deepgram.com');
        } else {
            console.log('   ✅ Configured');
            console.log(`   📏 Length: ${config.deepgramApiKey.length} characters`);
        }
        
        // Check Groq API key
        console.log('\n🤖 Groq API Key:');
        if (!config.groqApiKey || config.groqApiKey === 'YOUR_GROQ_API_KEY_HERE') {
            console.log('   ❌ NOT CONFIGURED');
            console.log('   📝 Please add your Groq API key in config.json');
            console.log('   🔗 Get it from: https://console.groq.com');
        } else {
            console.log('   ✅ Configured');
            console.log(`   📏 Length: ${config.groqApiKey.length} characters`);
        }
        
        // Check port
        console.log('\n🌐 Server Port:');
        console.log(`   ${config.port || 3000}`);
        console.log('   ✅ OK');
        
    } catch (error) {
        console.log('   ❌ Error reading config.json');
        console.log(`   ${error.message}`);
    }
} else {
    console.log('   ❌ config.json not found!');
    console.log('   📝 Please create config.json file');
}

// Check package.json
console.log('\n📦 Package File:');
if (fs.existsSync('./package.json')) {
    console.log('   ✅ package.json found');
} else {
    console.log('   ❌ package.json not found!');
}

// Check node_modules
console.log('\n📚 Dependencies:');
if (fs.existsSync('./node_modules')) {
    console.log('   ✅ node_modules found');
    console.log('   ℹ️  Dependencies are installed');
} else {
    console.log('   ⚠️  node_modules not found');
    console.log('   📝 Run: npm install');
}

// Check public folder
console.log('\n🌐 Public Files:');
const publicFiles = ['public/index.html', 'public/style.css', 'public/app.js'];
let allPublicFilesExist = true;
publicFiles.forEach(file => {
    if (fs.existsSync(file)) {
        console.log(`   ✅ ${file}`);
    } else {
        console.log(`   ❌ ${file} missing!`);
        allPublicFilesExist = false;
    }
});

// Check server.js
console.log('\n🖥️  Server File:');
if (fs.existsSync('./server.js')) {
    console.log('   ✅ server.js found');
} else {
    console.log('   ❌ server.js not found!');
}

// Final summary
console.log('\n' + '='.repeat(50));
console.log('\n📋 Summary:\n');

try {
    const config = JSON.parse(fs.readFileSync('./config.json', 'utf8'));
    const deepgramConfigured = config.deepgramApiKey && config.deepgramApiKey !== 'YOUR_DEEPGRAM_API_KEY_HERE';
    const groqConfigured = config.groqApiKey && config.groqApiKey !== 'YOUR_GROQ_API_KEY_HERE';
    const depsInstalled = fs.existsSync('./node_modules');
    
    if (deepgramConfigured && groqConfigured && depsInstalled && allPublicFilesExist) {
        console.log('✅ Everything looks good! You can run the app.');
        console.log('\n🚀 To start:');
        console.log('   - Double-click start.bat');
        console.log('   - OR run: npm start');
        console.log('   - Then open: http://localhost:3000\n');
    } else {
        console.log('⚠️  Setup incomplete. Please fix the issues above.\n');
        
        if (!deepgramConfigured || !groqConfigured) {
            console.log('📝 Next steps:');
            console.log('   1. Get API keys (see HOW_TO_GET_API_KEYS.md)');
            console.log('   2. Edit config.json and add your keys');
            console.log('   3. Run this checker again: node check-setup.js\n');
        }
        
        if (!depsInstalled) {
            console.log('📦 Install dependencies:');
            console.log('   npm install\n');
        }
    }
} catch (error) {
    console.log('❌ Cannot read config.json');
    console.log('📝 Please create or fix config.json file\n');
}

console.log('='.repeat(50) + '\n');
