import { useRef } from 'react'

export default function Window({ id, title, state, wide, onClose, onFocus, onMove, children }) {
  const ref = useRef(null)

  const startDrag = (e) => {
    if (window.matchMedia('(max-width: 820px)').matches || e.target.closest('.x')) return
    const el = ref.current
    const bar = e.currentTarget
    const sx = e.clientX - el.offsetLeft
    const sy = e.clientY - el.offsetTop
    bar.setPointerCapture(e.pointerId)
    const move = (ev) => onMove(id, Math.max(0, ev.clientX - sx), Math.max(0, ev.clientY - sy))
    const up = () => {
      bar.removeEventListener('pointermove', move)
      bar.removeEventListener('pointerup', up)
    }
    bar.addEventListener('pointermove', move)
    bar.addEventListener('pointerup', up)
  }

  if (!state || !state.open) return null

  return (
    <section
      ref={ref}
      id={`w-${id}`}
      className={`win${wide ? ' wide' : ''}`}
      style={{ left: state.x, top: state.y, zIndex: state.z }}
      onPointerDown={onFocus}
      aria-labelledby={`t-${id}`}
    >
      <div className="bar" onPointerDown={startDrag}>
        <span id={`t-${id}`}>{title}</span>
        <button className="x" onClick={onClose} aria-label={`Close ${id} window`}>x</button>
      </div>
      <div className="body">{children}</div>
    </section>
  )
}
