const express = require('express');
const cors = require('cors');
const axios = require('axios');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Обработка команд
app.post('/api/process', async (req, res) => {
  const { text, language } = req.body;
  
  try {
    // Здесь можно интегрировать OpenAI, Anthropic или другие AI API
    // Пока используем простую логику
    let response = '';
    
    const lowerText = text.toLowerCase();
    
    if (lowerText.includes('привет') || lowerText.includes('hello')) {
      response = 'Привет! Как я могу вам помочь?';
    } else if (lowerText.includes('время') || lowerText.includes('time')) {
      const now = new Date();
      response = `Сейчас ${now.toLocaleTimeString('ru-RU')}`;
    } else if (lowerText.includes('дата') || lowerText.includes('date')) {
      const now = new Date();
      response = `Сегодня ${now.toLocaleDateString('ru-RU', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}`;
    } else if (lowerText.includes('погода') || lowerText.includes('weather')) {
      response = 'К сожалению, я пока не могу проверить погоду. Подключите Weather API для этой функции.';
    } else if (lowerText.includes('калькулятор') || lowerText.includes('calculate')) {
      // Простой калькулятор
      const match = text.match(/(\d+)\s*([+\-*/])\s*(\d+)/);
      if (match) {
        const [, a, op, b] = match;
        let result;
        switch (op) {
          case '+': result = parseInt(a) + parseInt(b); break;
          case '-': result = parseInt(a) - parseInt(b); break;
          case '*': result = parseInt(a) * parseInt(b); break;
          case '/': result = parseInt(a) / parseInt(b); break;
        }
        response = `Результат: ${result}`;
      } else {
        response = 'Не могу распознать математическое выражение.';
      }
    } else {
      response = 'Я вас понял. Могу помочь с временем, датой или простыми вычислениями.';
    }
    
    res.json({ response });
  } catch (error) {
    console.error('Ошибка обработки:', error);
    res.status(500).json({ error: 'Ошибка обработки запроса' });
  }
});

// Синтез речи через ElevenLabs
app.post('/api/synthesize', async (req, res) => {
  const { text, voiceId, apiKey } = req.body;
  
  try {
    const response = await axios.post(
      `https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`,
      {
        text,
        model_id: 'eleven_multilingual_v2',
        voice_settings: {
          stability: 0.5,
          similarity_boost: 0.75
        }
      },
      {
        headers: {
          'xi-api-key': apiKey,
          'Content-Type': 'application/json'
        },
        responseType: 'arraybuffer'
      }
    );
    
    res.set('Content-Type', 'audio/mpeg');
    res.send(response.data);
  } catch (error) {
    console.error('Ошибка ElevenLabs:', error.message);
    res.status(500).json({ error: 'Ошибка синтеза речи' });
  }
});

app.listen(PORT, () => {
  console.log(`Сервер запущен на порту ${PORT}`);
});