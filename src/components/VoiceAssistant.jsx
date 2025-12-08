import { useState, useRef, useEffect } from 'react'
import { Mic, MicOff, Loader2 } from 'lucide-react'
import { useAssistantStore } from '../store/assistantStore'
import WaveVisualizer from './WaveVisualizer'
import axios from 'axios'

export default function VoiceAssistant() {
  const [isListening, setIsListening] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)
  const [transcript, setTranscript] = useState('')
  const [response, setResponse] = useState('')
  const recognitionRef = useRef(null)
  const { language, addToHistory, elevenLabsApiKey, elevenLabsVoiceId, voiceSpeed, voicePitch } = useAssistantStore()

  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
      recognitionRef.current = new SpeechRecognition()
      recognitionRef.current.continuous = false
      recognitionRef.current.interimResults = true
      recognitionRef.current.lang = language

      recognitionRef.current.onresult = (event) => {
        const current = event.resultIndex
        const transcriptText = event.results[current][0].transcript
        setTranscript(transcriptText)

        if (event.results[current].isFinal) {
          handleCommand(transcriptText)
        }
      }

      recognitionRef.current.onerror = (event) => {
        console.error('Ошибка распознавания:', event.error)
        setIsListening(false)
      }

      recognitionRef.current.onend = () => {
        setIsListening(false)
      }
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop()
      }
    }
  }, [language])

  const toggleListening = () => {
    if (isListening) {
      recognitionRef.current?.stop()
      setIsListening(false)
    } else {
      setTranscript('')
      setResponse('')
      recognitionRef.current?.start()
      setIsListening(true)
    }
  }

  const handleCommand = async (text) => {
    setIsProcessing(true)
    
    try {
      // Отправляем запрос на сервер для обработки
      const result = await axios.post('/api/process', { text, language })
      const responseText = result.data.response
      setResponse(responseText)

      // Добавляем в историю
      addToHistory({
        input: text,
        output: responseText
      })

      // Синтез речи
      await speakResponse(responseText)
    } catch (error) {
      console.error('Ошибка обработки:', error)
      setResponse('Извините, произошла ошибка при обработке запроса.')
    } finally {
      setIsProcessing(false)
    }
  }

  const speakResponse = async (text) => {
    try {
      if (elevenLabsApiKey && elevenLabsVoiceId) {
        // Используем ElevenLabs для кастомного голоса
        const audioData = await axios.post('/api/synthesize', {
          text,
          voiceId: elevenLabsVoiceId,
          apiKey: elevenLabsApiKey
        }, {
          responseType: 'blob'
        })

        const audioUrl = URL.createObjectURL(audioData.data)
        const audio = new Audio(audioUrl)
        await audio.play()
      } else {
        // Используем браузерный Web Speech API
        const utterance = new SpeechSynthesisUtterance(text)
        utterance.lang = language
        utterance.rate = voiceSpeed
        utterance.pitch = voicePitch
        window.speechSynthesis.speak(utterance)
      }
    } catch (error) {
      console.error('Ошибка синтеза речи:', error)
    }
  }

  return (
    <div className="w-full max-w-2xl">
      <div className="glass-effect rounded-3xl p-8 shadow-2xl">
        {/* Визуализатор */}
        <div className="mb-8">
          <WaveVisualizer isActive={isListening} />
        </div>

        {/* Кнопка микрофона */}
        <div className="flex justify-center mb-8">
          <button
            onClick={toggleListening}
            disabled={isProcessing}
            className={`
              relative w-24 h-24 rounded-full transition-all duration-300
              ${isListening 
                ? 'bg-red-500 hover:bg-red-600 shadow-red-500/50' 
                : 'bg-primary-500 hover:bg-primary-600 shadow-primary-500/50'
              }
              shadow-2xl hover:shadow-3xl transform hover:scale-110
              disabled:opacity-50 disabled:cursor-not-allowed
              flex items-center justify-center
            `}
          >
            {isProcessing ? (
              <Loader2 className="w-10 h-10 text-white animate-spin" />
            ) : isListening ? (
              <Mic className="w-10 h-10 text-white" />
            ) : (
              <MicOff className="w-10 h-10 text-white" />
            )}
            
            {isListening && (
              <span className="absolute inset-0 rounded-full bg-red-500 animate-ping opacity-75"></span>
            )}
          </button>
        </div>

        {/* Статус */}
        <div className="text-center mb-4">
          <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
            {isProcessing ? 'Обработка...' : isListening ? 'Слушаю...' : 'Нажмите на микрофон'}
          </p>
        </div>

        {/* Текст распознавания */}
        {transcript && (
          <div className="bg-primary-50 dark:bg-primary-900/20 rounded-2xl p-4 mb-4">
            <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Вы сказали:</p>
            <p className="text-gray-900 dark:text-gray-100">{transcript}</p>
          </div>
        )}

        {/* Ответ */}
        {response && (
          <div className="bg-gray-100 dark:bg-gray-800 rounded-2xl p-4">
            <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Ответ:</p>
            <p className="text-gray-900 dark:text-gray-100">{response}</p>
          </div>
        )}
      </div>
    </div>
  )
}