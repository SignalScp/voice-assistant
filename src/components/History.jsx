import { X, Trash2, MessageSquare } from 'lucide-react'
import { useAssistantStore } from '../store/assistantStore'

export default function History({ onClose }) {
  const { history, clearHistory } = useAssistantStore()

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="glass-effect w-full max-w-2xl max-h-[80vh] rounded-3xl overflow-hidden shadow-2xl">
        {/* Заголовок */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-3">
            <MessageSquare className="w-6 h-6 text-primary-500" />
            <h2 className="text-2xl font-bold">История разговоров</h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={clearHistory}
              className="btn-icon hover:bg-red-100 dark:hover:bg-red-900/30"
              aria-label="Очистить историю"
            >
              <Trash2 className="w-5 h-5 text-red-500" />
            </button>
            <button
              onClick={onClose}
              className="btn-icon hover:bg-gray-100 dark:hover:bg-gray-700"
              aria-label="Закрыть"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Список */}
        <div className="overflow-y-auto max-h-[calc(80vh-88px)] p-6">
          {history.length === 0 ? (
            <div className="text-center py-12">
              <MessageSquare className="w-16 h-16 mx-auto mb-4 text-gray-400" />
              <p className="text-gray-500 dark:text-gray-400">История пуста</p>
            </div>
          ) : (
            <div className="space-y-4">
              {history.map((entry, index) => (
                <div
                  key={index}
                  className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-sm border border-gray-200 dark:border-gray-700"
                >
                  <div className="text-xs text-gray-500 dark:text-gray-400 mb-2">
                    {new Date(entry.timestamp).toLocaleString('ru-RU')}
                  </div>
                  
                  <div className="space-y-2">
                    <div className="bg-primary-50 dark:bg-primary-900/20 rounded-xl p-3">
                      <p className="text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">Вы:</p>
                      <p className="text-sm text-gray-900 dark:text-gray-100">{entry.input}</p>
                    </div>
                    
                    <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-3">
                      <p className="text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">Ассистент:</p>
                      <p className="text-sm text-gray-900 dark:text-gray-100">{entry.output}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}