import { UsersIcon } from '../icons'

// Avatar circulaire (ou carré arrondi pour les groupes) avec initiales et
// dégradé de couleur. Option : point "en ligne" et anneau de story.
export default function Avatar({
  name,
  initials,
  color,
  size = 40,
  online,
  isGroup = false,
  ring = false,
  ringSeen = false,
}) {
  const inner = (
    <div
      className={`relative flex items-center justify-center font-semibold text-white bg-gradient-to-br ${color} ${
        isGroup ? 'rounded-[28%]' : 'rounded-full'
      }`}
      style={{ width: size, height: size, fontSize: Math.round(size * 0.36) }}
    >
      {isGroup ? <UsersIcon size={Math.round(size * 0.52)} /> : initials}
      {online && (
        <span
          className="absolute bottom-0 right-0 rounded-full bg-green-500 ring-2 ring-white dark:ring-[#1c1c1e]"
          style={{
            width: Math.max(10, Math.round(size * 0.28)),
            height: Math.max(10, Math.round(size * 0.28)),
          }}
        />
      )}
    </div>
  )

  if (ring) {
    return (
      <div
        className={`rounded-full p-[2.5px] shrink-0 ${
          ringSeen
            ? 'bg-gray-300 dark:bg-gray-600'
            : 'bg-gradient-to-tr from-[#0F9D8A] via-[#F5B041] to-[#FF6B5B]'
        }`}
      >
        <div className="rounded-full bg-white dark:bg-[#1c1c1e] p-[2px]">{inner}</div>
      </div>
    )
  }

  return <div className="shrink-0">{inner}</div>
}
