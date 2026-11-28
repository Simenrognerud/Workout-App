import { useEffect, useState } from 'react'

/**
 * Like useState, but the value is saved to localStorage so it survives reloads.
 * Usage: const [history, setHistory] = usePersistentState('liftrank.history', [])
 */
export function usePersistentState(key, fallback) {
  const [value, setValue] = useState(() => {
    try {
      const raw = localStorage.getItem(key)
      return raw == null ? fallback : JSON.parse(raw)
    } catch {
      return fallback
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Storage full or blocked (e.g. private mode) – the app still works, it just won't persist.
    }
  }, [key, value])

  return [value, setValue]
}

/** Current timestamp that re-renders every `intervalMs` (used for the workout timer). */
export function useNow(intervalMs = 1000) {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), intervalMs)
    return () => clearInterval(id)
  }, [intervalMs])
  return now
}
