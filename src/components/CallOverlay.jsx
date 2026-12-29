import { useEffect, useState } from 'react'
import Avatar from './Avatar'
import { MicIcon, MicOffIcon, VideoIcon, VideoOffIcon, PhoneIcon } from '../icons'
import { formatDuration } from '../utils'

// Écran d'appel (audio ou vidéo). Simulation : la minuterie tourne, la vidéo est un aperçu.
export default function CallOverlay({ convo, mode, onEnd }) {
  const [seconds, setSeconds] = useState(0)
  const [mic, setMic] = useState(true)
  const [cam, setCam] = useState(mode === 'video')
  const [connected, setConnected] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setConnected(true), 1800)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    if (!connected) return
    const i = setInterval(() => setSeconds((s) => s + 1), 1000)
    return () => clearInterval(i)
  }, [connected])

  const videoOn = mode === 'video' && cam && connected

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-between bg-gradient-to-b from-[#0d3b36] via-[#12261f] to-[#0b0f0e] text-white">
      {videoOn && (
        <div className="absolute inset-0 bg-gradient-to-br from-[#0F9D8A]/40 via-[#1d4f48] to-[#FF6B5B]/30" />
      )}

      <div className="relative z-10 mt-14 flex flex-col items-center gap-3 text-center">
        {!videoOn && (
          <Avatar
            name={convo.name}
            initials={convo.initials}
            color={convo.color}
            size={120}
            isGroup={convo.isGroup}
          />
        )}
        <p className="mt-2 text-2xl font-bold">{convo.name}</p>
        <p className="text-sm text-white/70">
          {connected ? formatDuration(seconds) : 'Appel en cours…'}
        </p>
      </div>

      {mode === 'video' && cam && (
        <div className="absolute right-4 top-4 z-10 grid h-28 w-20 place-items-center rounded-xl bg-white/10 text-xs text-white/70 ring-1 ring-white/20 sm:h-36 sm:w-24">
          Vous
        </div>
      )}

      <div className="relative z-10 mb-12 flex items-center gap-5">
        <button
          onClick={() => setMic((m) => !m)}
          title={mic ? 'Couper le micro' : 'Activer le micro'}
          className={`grid h-14 w-14 place-items-center rounded-full transition ${mic ? 'bg-white/15 hover:bg-white/25' : 'bg-white text-gray-900'}`}
        >
          {mic ? <MicIcon size={24} /> : <MicOffIcon size={24} />}
        </button>
        {mode === 'video' && (
          <button
            onClick={() => setCam((c) => !c)}
            title={cam ? 'Couper la caméra' : 'Activer la caméra'}
            className={`grid h-14 w-14 place-items-center rounded-full transition ${cam ? 'bg-white/15 hover:bg-white/25' : 'bg-white text-gray-900'}`}
          >
            {cam ? <VideoIcon size={24} /> : <VideoOffIcon size={24} />}
          </button>
        )}
        <button
          onClick={onEnd}
          title="Raccrocher"
          className="grid h-16 w-16 place-items-center rounded-full bg-red-500 text-white shadow-lg transition hover:bg-red-600"
        >
          <PhoneIcon size={28} className="rotate-[135deg]" />
        </button>
      </div>
    </div>
  )
}
