'use client'

import { useState, useEffect } from 'react'

export default function A11YToggle() {
  const [prefs, setPrefs] = useState({
    large: false,
    contrast: false,
    reduceMotion: false,
  })

  useEffect(() => {
    // Load saved preferences
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('a11y_prefs')
      if (saved) {
        try {
          setPrefs(JSON.parse(saved))
          applyPrefs(JSON.parse(saved))
        } catch (e) {
          // Ignore parse errors
        }
      }
    }
  }, [])

  const applyPrefs = (newPrefs: typeof prefs) => {
    const root = document.documentElement
    root.classList.toggle('a11y-large', newPrefs.large)
    root.classList.toggle('a11y-contrast', newPrefs.contrast)
    root.classList.toggle('a11y-reduce-motion', newPrefs.reduceMotion)
  }

  const toggle = (key: keyof typeof prefs) => {
    const newPrefs = { ...prefs, [key]: !prefs[key] }
    setPrefs(newPrefs)
    applyPrefs(newPrefs)
    if (typeof window !== 'undefined') {
      localStorage.setItem('a11y_prefs', JSON.stringify(newPrefs))
    }
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 bg-white rounded-lg shadow-lg border border-gray-200 p-4">
      <div className="text-xs font-medium text-gray-700 mb-3">Accessibility</div>
      <div className="space-y-2">
        <button
          onClick={() => toggle('large')}
          className={`w-full text-left px-3 py-2 rounded text-sm transition-colors ${
            prefs.large
              ? 'bg-blue-100 text-blue-900'
              : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
          }`}
        >
          {prefs.large ? '✓' : ''} Larger text
        </button>
        <button
          onClick={() => toggle('contrast')}
          className={`w-full text-left px-3 py-2 rounded text-sm transition-colors ${
            prefs.contrast
              ? 'bg-blue-100 text-blue-900'
              : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
          }`}
        >
          {prefs.contrast ? '✓' : ''} High contrast
        </button>
        <button
          onClick={() => toggle('reduceMotion')}
          className={`w-full text-left px-3 py-2 rounded text-sm transition-colors ${
            prefs.reduceMotion
              ? 'bg-blue-100 text-blue-900'
              : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
          }`}
        >
          {prefs.reduceMotion ? '✓' : ''} Reduce motion
        </button>
      </div>
    </div>
  )
}
