import { useCallback, useRef, useState } from 'react'

// Keeps track of which windows are open, where they are and which is on top.
export default function useWindowManager() {
  const [wins, setWins] = useState({})
  const zRef = useRef(10)
  const countRef = useRef(0)
  const openRef = useRef({})

  const open = useCallback((id, stageWidth = 900) => {
    const z = ++zRef.current
    const isNew = !openRef.current[id]
    const n = isNew ? countRef.current++ : 0
    openRef.current[id] = true
    setWins((prev) => {
      if (!isNew) return { ...prev, [id]: { ...prev[id], z } }
      const w = Math.min(680, stageWidth)
      return {
        ...prev,
        [id]: { open: true, z, x: Math.max(0, (stageWidth - w) / 2 + (n % 4) * 26 - 39), y: 10 + (n % 4) * 26 },
      }
    })
  }, [])

  const close = useCallback((id) => {
    openRef.current[id] = false
    setWins((prev) => ({ ...prev, [id]: { ...prev[id], open: false } }))
  }, [])

  const focus = useCallback((id) => {
    const z = ++zRef.current
    setWins((prev) => ({ ...prev, [id]: { ...prev[id], z } }))
  }, [])

  const move = useCallback((id, x, y) => {
    setWins((prev) => ({ ...prev, [id]: { ...prev[id], x, y } }))
  }, [])

  return { wins, open, close, focus, move }
}
