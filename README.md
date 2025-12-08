# 🎤 Голосовой Ассистент

Полнофункциональный голосовой ассистент для веб-браузера с красивым UI, распознаванием речи и кастомным синтезом голоса.

## ✨ Возможности

- 🎙️ **Распознавание речи** - Web Speech API для русского и английского
- 🔊 **Кастомный голос** - Интеграция с ElevenLabs для личного голоса
- 🎨 **Красивый UI** - Современный дизайн с Tailwind CSS
- 🌊 **Визуализация** - Анимированные звуковые волны в реальном времени
- 🌙 **Темы** - Светлая и тёмная темы
- 📜 **История** - Сохранение всех разговоров
- ⚙️ **Настройки** - Скорость, тон голоса, язык

## 🛠️ Технологии

- **Frontend**: React + Vite
- **Стили**: Tailwind CSS
- **Состояние**: Zustand
- **Backend**: Node.js + Express
- **Речь**: Web Speech API + ElevenLabs
- **Иконки**: Lucide React

## 🚀 Установка

### 1. Клонирование репозитория

```bash
git clone https://github.com/SignalScp/voice-assistant.git
cd voice-assistant
```

### 2. Установка зависимостей

```bash
npm install
```

### 3. Настройка окружения

Скопируйте `.env.example` в `.env` (опционально):

```bash
cp .env.example .env
```

### 4. Запуск

```bash
npm start
```

Приложение будет доступно по адресу: `http://localhost:5173`

## 🔑 Настройка ElevenLabs

Для использования кастомного голоса:

1. Зарегистрируйтесь на [elevenlabs.io](https://elevenlabs.io)
2. Получите API ключ в настройках профиля
3. Создайте или выберите голос и скопируйте Voice ID
4. Введите данные в настройках приложения

## 📝 Команды

Ассистент понимает команды:

- "Привет" - приветствие
- "Сколько времени?" - текущее время
- "Какая сегодня дата?" - текущая дата
- "Посчитай 2 плюс 2" - простые вычисления

💡 **Можно расширить** функционал, интегрировав OpenAI/Anthropic API в `server/index.js`

## 📚 Структура проекта

```
voice-assistant/
├── src/
│   ├── components/      # React компоненты
│   ├── store/           # Zustand хранилище
│   ├── App.jsx          # Главный компонент
│   └── main.jsx         # Точка входа
├── server/
│   └── index.js         # Express сервер
├── package.json
└── README.md
```

## 🌐 Браузерная поддержка

- Chrome / Edge (рекомендуется)
- Firefox
- Safari 14.1+

## 👨‍💻 Разработка

Раздельный запуск:

```bash
# Frontend
npm run dev

# Backend
npm run server
```

## 📦 Сборка

```bash
npm run build
```

## 📝 Лицензия

MIT

## 👏 Благодарности

- [Web Speech API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API)
- [ElevenLabs](https://elevenlabs.io)
- [Tailwind CSS](https://tailwindcss.com)
- [Lucide Icons](https://lucide.dev)

---

Сделано с ❤️ для удобного голосового взаимодействия