import Avatar from './Avatar'
import { XIcon, BellOffIcon, PinIcon } from '../icons'
import { ACCENTS } from '../data'

// Panneau d'informations de la conversation (côté droit).
export default function InfoPanel({ convo, accent, setAccent, onToggleMute, onTogglePin, onClose }) {
  const members = convo.isGroup
    ? [...new Set(convo.messages.filter((m) => m.from !== 'me').map((m) => m.senderName))]
    : []
  const media = convo.messages.filter((m) => m.image).length

  const row = 'flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition hover:bg-gray-100 dark:hover:bg-white/10'

  return (
    <aside className="flex h-full w-full flex-col border-l border-gray-200 bg-white dark:border-white/10 dark:bg-[#1c1c1e] md:w-[300px] shrink-0">
      <div className="flex items-center justify-between px-4 py-3">
        <p className="text-base font-bold">Informations</p>
        <button onClick={onClose} className="grid h-8 w-8 place-items-center rounded-full hover:bg-gray-100 dark:hover:bg-white/10" title="Fermer">
          <XIcon size={18} />
        </button>
      </div>
      <div className="nice-scroll flex-1 overflow-y-auto px-4 pb-6">
        <div className="flex flex-col items-center gap-2 pb-4 pt-2 text-center">
          <Avatar name={convo.name} initials={convo.initials} color={convo.color} size={80} isGroup={convo.isGroup} online={convo.online} />
          <p className="mt-2 text-lg font-bold">{convo.name}</p>
          <p className="text-xs text-gray-500 dark:text-gray-400">{convo.online ? 'En ligne' : 'Hors ligne'}</p>
        </div>

        <div className="mt-2 space-y-1">
          <button className={row} onClick={onToggleMute}>
            <span className="flex items-center gap-3"><BellOffIcon size={18} /> Sourdine</span>
            <span className={`h-5 w-9 rounded-full p-0.5 transition ${convo.muted ? 'bg-[#0F9D8A]' : 'bg-gray-300 dark:bg-white/20'}`}>
              <span className={`block h-4 w-4 rounded-full bg-white transition ${convo.muted ? 'translate-x-4' : ''}`} />
            </span>
          </button>
          <button className={row} onClick={onTogglePin}>
            <span className="flex items-center gap-3"><PinIcon size={18} /> Épingler</span>
            <span className="text-xs text-gray-500">{convo.pinned ? 'Oui' : 'Non'}</span>
          </button>
        </div>

        <div className="mt-5">
          <p className="px-3 pb-2 text-xs font-semibold uppercase tracking-wide text-gray-400">Couleur de discussion</p>
          <div className="flex flex-wrap gap-2 px-3">
            {ACCENTS.map((a) => (
              <button
                key={a.value}
                title={a.name}
                onClick={() => setAccent(a.value)}
                className={`h-7 w-7 rounded-full ring-offset-2 transition hover:scale-110 dark:ring-offset-[#1c1c1e] ${accent === a.value ? 'ring-2 ring-gray-400' : ''}`}
                style={{ backgroundColor: a.value }}
              />
            ))}
          </div>
        </div>

        {convo.isGroup && (
          <div className="mt-5">
            <p className="px-3 pb-2 text-xs font-semibold uppercase tracking-wide text-gray-400">Membres ({members.length + 1})</p>
            <ul className="space-y-1">
              <li className="px-3 py-1.5 text-sm">Vous</li>
              {members.map((m) => (
                <li key={m} className="px-3 py-1.5 text-sm">{m}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-5">
          <p className="px-3 pb-2 text-xs font-semibold uppercase tracking-wide text-gray-400">Fichiers partagés</p>
          <p className="px-3 text-sm text-gray-500 dark:text-gray-400">{media} photo(s)</p>
        </div>
      </div>
    </aside>
  )
}
