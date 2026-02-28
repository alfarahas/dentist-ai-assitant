// backend/routes/chat.js - UPDATED WITH CURRENT GEMINI MODELS (Feb 2026)
const express = require('express');
const router = express.Router();
const axios = require('axios');
const DentalInfo = require('../models/DentalInfo');

// Google Gemini Configuration - USING CURRENT MODELS
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
// Using Gemini 3 Flash Preview - the latest fast model
const GEMINI_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent';

// In-memory cache
const cache = new Map();

// Pattern responses for common questions (always works)
const getPatternResponse = (message) => {
  const lowerMsg = message.toLowerCase();
  
  if (lowerMsg.includes('hello') || lowerMsg.includes('hi') || lowerMsg.includes('hey')) {
    return "Hello! 😊 I'm your dental assistant. How can I help you today?";
  }
  
  if (lowerMsg.includes('how are you')) {
    return "I'm doing well, thank you for asking! 😊 How can I help with your dental needs today?";
  }
  
  if (lowerMsg.includes('i love you')) {
    return "Aww, thank you! 😊 I'm here to help with all your dental questions. What can I assist you with today?";
  }
  
  // ... rest of pattern responses (keep all your existing ones)
  
  return null;
};

// Format message for Gemini API
const formatForGemini = (message, systemPrompt) => {
  return {
    contents: [
      {
        role: "user",
        parts: [
          {
            text: `${systemPrompt}\n\nUser question: ${message}`
          }
        ]
      }
    ],
    generationConfig: {
      temperature: 0.7,
      maxOutputTokens: 500,
      topP: 0.8,
      topK: 40
    },
    safetySettings: [
      {
        category: "HARM_CATEGORY_HARASSMENT",
        threshold: "BLOCK_MEDIUM_AND_ABOVE"
      },
      {
        category: "HARM_CATEGORY_HATE_SPEECH",
        threshold: "BLOCK_MEDIUM_AND_ABOVE"
      },
      {
        category: "HARM_CATEGORY_SEXUALLY_EXPLICIT",
        threshold: "BLOCK_MEDIUM_AND_ABOVE"
      },
      {
        category: "HARM_CATEGORY_DANGEROUS_CONTENT",
        threshold: "BLOCK_MEDIUM_AND_ABOVE"
      }
    ]
  };
};

// MAIN CHAT ENDPOINT
router.post('/message', async (req, res) => {
  try {
    const { message, userId = 'guest' } = req.body;
    
    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    console.log(`📨 Message: "${message}"`);

    // Check cache first
    const cacheKey = message.toLowerCase().trim();
    if (cache.has(cacheKey)) {
      const cached = cache.get(cacheKey);
      if (Date.now() - cached.timestamp < 3600000) {
        console.log('✅ Returning cached response');
        return res.json({
          response: cached.response,
          fromCache: true
        });
      }
    }

    // Try pattern matching first
    const patternResponse = getPatternResponse(message);
    if (patternResponse) {
      console.log('✅ Using pattern response');
      cache.set(cacheKey, { response: patternResponse, timestamp: Date.now() });
      return res.json({ response: patternResponse, fromPattern: true });
    }

    // Try Gemini with current models
    if (GEMINI_API_KEY) {
      // Array of current working models to try in order
      const modelsToTry = [
        'gemini-3-flash-preview',  // Latest fast model
        'gemini-3-pro-preview',     // Latest pro model  
        'gemini-2.5-flash',         // Stable fallback
        'gemini-2.5-pro'            // Advanced fallback
      ];
      
      for (const model of modelsToTry) {
        try {
          console.log(`🤖 Trying Gemini model: ${model}`);
          
          const modelUrl = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;
          
          const systemPrompt = `You are a professional dental assistant for "DentalCare AI". Provide helpful, accurate information about dental procedures, oral hygiene, appointments, insurance, and emergencies. Be friendly and use emojis occasionally. Give detailed but concise answers (3-5 sentences). Always recommend consulting a real dentist for specific medical advice.`;
          
          const requestBody = {
            contents: [
              {
                role: "user",
                parts: [{ text: `${systemPrompt}\n\nUser: ${message}` }]
              }
            ],
            generationConfig: {
              temperature: 0.7,
              maxOutputTokens: 500
            }
          };
          
          const response = await axios.post(
            `${modelUrl}?key=${GEMINI_API_KEY}`,
            requestBody,
            {
              headers: { 'Content-Type': 'application/json' },
              timeout: 10000
            }
          );
          
          if (response.data?.candidates?.[0]?.content?.parts?.[0]?.text) {
            const aiResponse = response.data.candidates[0].content.parts[0].text;
            console.log(`✅ Got response from ${model}`);
            
            cache.set(cacheKey, { response: aiResponse, timestamp: Date.now() });
            return res.json({ response: aiResponse, fromAI: true, model: model });
          }
        } catch (modelError) {
          console.log(`❌ Model ${model} failed:`, modelError.response?.data?.error?.message || modelError.message);
          continue; // Try next model
        }
      }
    }

    // Fallback response if all AI attempts fail
    const fallbackResponse = "I'd be happy to help with your dental question! 😊 Could you please provide more details? For example, you can ask about:\n\n• Root canals\n• Dental implants\n• Teeth cleaning\n• Fillings and cavities\n• Emergency care\n• Insurance and costs";
    
    cache.set(cacheKey, { response: fallbackResponse, timestamp: Date.now() });
    res.json({ response: fallbackResponse, fromFallback: true });

  } catch (error) {
    console.error('❌ Server error:', error);
    res.json({ 
      response: "I'm having trouble connecting. Please call our clinic at (555) 123-4567 for immediate assistance. 😊"
    });
  }
});

// Test endpoint
router.get('/test-gemini', async (req, res) => {
  try {
    if (!GEMINI_API_KEY) {
      return res.json({ success: false, message: 'No Gemini API key found' });
    }
    
    // Test with current model
    const testUrl = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent';
    
    const response = await axios.post(
      `${testUrl}?key=${GEMINI_API_KEY}`,
      {
        contents: [
          {
            role: "user",
            parts: [{ text: "Say 'Gemini is working!' if you receive this." }]
          }
        ],
        generationConfig: { maxOutputTokens: 50 }
      },
      { headers: { 'Content-Type': 'application/json' } }
    );
    
    res.json({ 
      success: true, 
      message: 'Gemini connection successful',
      response: response.data.candidates[0].content.parts[0].text
    });
  } catch (error) {
    res.json({ 
      success: false, 
      message: 'Gemini connection failed',
      error: error.response?.data || error.message
    });
  }
});

module.exports = router;