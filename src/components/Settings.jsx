import { X, Globe, Volume2, Zap, Key } from 'lucide-react'
import { useAssistantStore } from '../store/assistantStore'

export default function Settings({ onClose }) {
  const {
    language,
    setLanguage,
    voiceSpeed,
    setVoiceSpeed,
    voicePitch,
    setVoicePitch,
    elevenLabsApiKey,
    setElevenLabsApiKey,
    elevenLabsVoiceId,
    setElevenLabsVoiceId
  } = useAssistantStore()

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="glass-effect w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl">
        {/* Заголовок */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-2xl font-bold">Настройки</h2>
          <button
            onClick={onClose}
            className="btn-icon hover:bg-gray-100 dark:hover:bg-gray-700"
            aria-label="Закрыть"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Настройки */}
        <div className="p-6 space-y-6">
          {/* Язык */}
          <div>
            <label className="flex items-center gap-2 text-sm font-medium mb-2">
              <Globe className="w-4 h-4" />
              Язык распознавания
            </label>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="w-full px-4 py-2 rounded-xl bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-primary-500 outline-none"
            >
              <option value="ru-RU">Русский</option>
              <option value="en-US">English (US)</option>
              <option value="en-GB">English (UK)</option>
            </select>
          </div>

          {/* Скорость */}
          <div>
            <label className="flex items-center gap-2 text-sm font-medium mb-2">
              <Zap className="w-4 h-4" />
              Скорость речи: {voiceSpeed.toFixed(1)}
            </label>
            <input
              type="range"
              min="0.5"
              max="2"
              step="0.1"
              value={voiceSpeed}
              onChange={(e) => setVoiceSpeed(parseFloat(e.target.value))}
              className="w-full"
            />
          </div>

          {/* Тон */}
          <div>
            <label className="flex items-center gap-2 text-sm font-medium mb-2">
              <Volume2 className="w-4 h-4" />
              Тон голоса: {voicePitch.toFixed(1)}
            </label>
            <input
              type="range"
              min="0.5"
              max="2"
              step="0.1"
              value={voicePitch}
              onChange={(e) => setVoicePitch(parseFloat(e.target.value))}
              className="w-full"
            />
          </div>

          {/* ElevenLabs API */}
          <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
            <h3 className="flex items-center gap-2 text-lg font-semibold mb-4">
              <Key className="w-5 h-5" />
              ElevenLabs (кастомный голос)
            </h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">
                  API Key
                </label>
                <input
                  type="password"
                  value={elevenLabsApiKey}
                  onChange={(e) => setElevenLabsApiKey(e.target.value)}
                  placeholder="Введите API ключ"
                  className="w-full px-4 py-2 rounded-xl bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-primary-500 outline-none"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">
                  Voice ID
                </label>
                <input
                  type="text"
                  value={elevenLabsVoiceId}
                  onChange={(e) => setElevenLabsVoiceId(e.target.value)}
                  placeholder="Введите ID голоса"
                  className="w-full px-4 py-2 rounded-xl bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-primary-500 outline-none"
                />
              </div>

              <p className="text-xs text-gray-500 dark:text-gray-400">
                Получите API ключ на{' '}
                <a
                  href="https://elevenlabs.io"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-500 hover:underline"
                >
                  elevenlabs.io
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}