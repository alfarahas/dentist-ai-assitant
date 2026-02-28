// backend/test-openrouter.js
const axios = require('axios');
require('dotenv').config();

async function testOpenRouter() {
    const apiKey = process.env.OPENROUTER_API_KEY;
    
    if (!apiKey) {
        console.error('❌ No API key found in .env file');
        return;
    }

    console.log('🔍 Testing OpenRouter API with key:', apiKey.substring(0, 10) + '...');
    
    try {
        const response = await axios.post(
            'https://openrouter.ai/api/v1/chat/completions',
            {
                model: 'openrouter/free',
                messages: [
                    { role: 'user', content: 'Say "API is working!" if you receive this.' }
                ],
                max_tokens: 50
            },
            {
                headers: {
                    'Authorization': `Bearer ${apiKey}`,
                    'Content-Type': 'application/json',
                    'HTTP-Referer': 'http://localhost:3000',
                    'X-Title': 'DentalCare AI Test'
                }
            }
        );
        
        console.log('✅ SUCCESS! API is working!');
        console.log('Response:', response.data.choices[0].message.content);
        return true;
    } catch (error) {
        console.error('❌ FAILED! Error details:');
        if (error.response) {
            console.error('Status:', error.response.status);
            console.error('Data:', error.response.data);
        } else {
            console.error(error.message);
        }
        return false;
    }
}

testOpenRouter();