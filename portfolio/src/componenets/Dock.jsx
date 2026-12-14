import PixelIcon from './PixelIcons'

export default function Dock({ onOpen }) {
  return (
    <nav className="dock" aria-label="Quick links">
      <a style={{ '--c': '#ddd3f7' }} href="https://github.com/Deeps-444" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
        <PixelIcon name="cat" size={28} />
      </a>
      <a style={{ '--c': '#c9f0dc' }} href="mailto:deepti.work.4002@gmail.com" aria-label="Email">
        <PixelIcon name="mail" size={28} />
      </a>
      <button style={{ '--c': '#ffd9b8' }} onClick={() => onOpen('resume')} aria-label="Open resume">
        <PixelIcon name="doc" size={28} />
      </button>
      <button style={{ '--c': '#ffc9d6' }} onClick={() => onOpen('works')} aria-label="Open works">
        <PixelIcon name="folder" size={28} />
      </button>
    </nav>
  )
}
