import { useEffect, useRef, useState } from 'react'

const LINES = ['Hi, I’m Deepti', 'welcome to my portfolio'] // change the greeting here
const SPEED = 85    // ms per letter
const PAUSE = 450   // pause after the first line

export default function TypingTitle({ onDone }) {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const len1 = LINES[0].length
  const total = len1 + LINES[1].length
  const [count, setCount] = useState(reduce ? total : 0)
  const doneRef = useRef(false)

  useEffect(() => {
    if (count >= total) return
    const t = setTimeout(() => setCount((c) => c + 1), count === len1 ? PAUSE : SPEED)
    return () => clearTimeout(t)
  }, [count, total, len1])

  useEffect(() => {
    if (count >= total && !doneRef.current) {
      doneRef.current = true
      onDone?.()
    }
  }, [count, total, onDone])

  const second = LINES[1].slice(0, Math.max(0, count - len1))

  return (
    <h1 className="typing" aria-label={`${LINES[0]}. ${LINES[1]}`}>
      <span className="t1" aria-hidden="true">
        {LINES[0].slice(0, count)}
        {count <= len1 && <i className="caret" />}
        <span className="ghost">{LINES[0].slice(count)}</span>
      </span>
      <span className="t2" aria-hidden="true">
        {second}
        {count > len1 && <i className="caret" />}
        <span className="ghost">{LINES[1].slice(second.length)}</span>
      </span>
    </h1>
  )
}