import { useState, useEffect } from 'react'
import VoiceAssistant from './components/VoiceAssistant'
import Header from './components/Header'
import History from './components/History'
import Settings from './components/Settings'
import { useAssistantStore } from './store/assistantStore'

function App() {
  const [showHistory, setShowHistory] = useState(false)
  const [showSettings, setShowSettings] = useState(false)
  const { theme } = useAssistantStore()

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [theme])

  return (
    <div className="min-h-screen flex flex-col">
      <Header 
        onHistoryClick={() => setShowHistory(!showHistory)}
        onSettingsClick={() => setShowSettings(!showSettings)}
      />
      
      <main className="flex-1 flex items-center justify-center p-4">
        <VoiceAssistant />
      </main>

      {showHistory && (
        <History onClose={() => setShowHistory(false)} />
      )}

      {showSettings && (
        <Settings onClose={() => setShowSettings(false)} />
      )}
    </div>
  )
}

export default App