/*
  hooks/useLocalStorage.js

  Pulled this out of App.jsx because I was copying the useEffect+JSON.parse
  pattern in a couple of places and it got annoying fast. Now it's one hook
  that works like useState but auto-syncs to localStorage on every change.

  The lazy initializer in useState (the arrow function) means it only reads
  from localStorage once on mount, not on every render. That matters.
*/

import { useState, useEffect } from 'react'

function useLocalStorage(key, defaultValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = localStorage.getItem(key)
      return stored ? JSON.parse(stored) : defaultValue
    } catch (e) {
      // localStorage can fail in private mode or if storage is full
      console.warn('localStorage read failed:', e)
      return defaultValue
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch (e) {
      console.warn('localStorage write failed:', e)
    }
  }, [key, value])

  return [value, setValue]
}

export default useLocalStorage
