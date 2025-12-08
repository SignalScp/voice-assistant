import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useAssistantStore = create(
  persist(
    (set) => ({
      theme: 'light',
      language: 'ru-RU',
      voiceSpeed: 1.0,
      voicePitch: 1.0,
      history: [],
      elevenLabsApiKey: '',
      elevenLabsVoiceId: '',
      
      setTheme: (theme) => set({ theme }),
      setLanguage: (language) => set({ language }),
      setVoiceSpeed: (voiceSpeed) => set({ voiceSpeed }),
      setVoicePitch: (voicePitch) => set({ voicePitch }),
      setElevenLabsApiKey: (key) => set({ elevenLabsApiKey: key }),
      setElevenLabsVoiceId: (id) => set({ elevenLabsVoiceId: id }),
      
      addToHistory: (entry) => set((state) => ({
        history: [{ ...entry, timestamp: Date.now() }, ...state.history].slice(0, 50)
      })),
      
      clearHistory: () => set({ history: [] }),
    }),
    {
      name: 'voice-assistant-storage',
    }
  )
)