import { useEffect, useState } from 'react'
import Avatar from './Avatar'
import { XIcon } from '../icons'

// Visionneuse de story : barre de progression, fermeture automatique après 5 s.
export default function StoryViewer({ story, onClose }) {
  const [go, setGo] = useState(false)

  useEffect(() => {
    const a = setTimeout(() => setGo(true), 30)
    const b = setTimeout(onClose, 5000)
    return () => {
      clearTimeout(a)
      clearTimeout(b)
    }
  }, [onClose])

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4" onClick={onClose}>
      <div
        className={`relative flex h-[80vh] max-h-[640px] w-full max-w-sm flex-col overflow-hidden rounded-2xl bg-gradient-to-br ${story.color} shadow-2xl`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="absolute inset-x-3 top-3 h-1 overflow-hidden rounded-full bg-white/30">
          <div
            className="h-full bg-white transition-[width] ease-linear"
            style={{ width: go ? '100%' : '0%', transitionDuration: '5000ms' }}
          />
        </div>
        <div className="mt-8 flex items-center justify-between px-4">
          <div className="flex items-center gap-2 text-white">
            <Avatar name={story.name} initials={story.initials} color={story.color} size={36} />
            <div>
              <p className="text-sm font-semibold">{story.own ? 'Votre story' : story.name}</p>
              <p className="text-[11px] text-white/80">Il y a quelques instants</p>
            </div>
          </div>
          <button onClick={onClose} className="grid h-8 w-8 place-items-center rounded-full text-white hover:bg-white/20" title="Fermer">
            <XIcon size={18} />
          </button>
        </div>
        <div className="flex flex-1 items-center justify-center px-8 text-center text-2xl font-bold text-white drop-shadow">
          {story.own ? 'Ajoutez un moment de votre journée' : `Une nouvelle story de ${story.name}`}
        </div>
      </div>
    </div>
  )
}
