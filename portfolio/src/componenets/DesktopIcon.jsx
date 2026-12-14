import PixelIcon from './PixelIcons'

export default function DesktopIcon({ icon, label, onClick }) {
  return (
    <button className="ico" onClick={onClick}>
      <PixelIcon name={icon} size={58} />
      {label}
    </button>
  )
}
