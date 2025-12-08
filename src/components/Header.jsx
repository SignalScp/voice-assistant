import { Moon, Sun, History, Settings } from 'lucide-react'
import { useAssistantStore } from '../store/assistantStore'

export default function Header({ onHistoryClick, onSettingsClick }) {
  const { theme, setTheme } = useAssistantStore()

  return (
    <header className="glass-effect sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center">
            <span className="text-white font-bold text-xl">ГА</span>
          </div>
          <h1 className="text-xl font-bold bg-gradient-to-r from-primary-600 to-primary-400 bg-clip-text text-transparent">
            Голосовой Ассистент
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onHistoryClick}
            className="btn-icon glass-effect"
            aria-label="История"
          >
            <History className="w-5 h-5" />
          </button>
          
          <button
            onClick={onSettingsClick}
            className="btn-icon glass-effect"
            aria-label="Настройки"
          >
            <Settings className="w-5 h-5" />
          </button>

          <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="btn-icon glass-effect"
            aria-label="Сменить тему"
          >
            {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
        </div>
      </div>
    </header>
  )
}