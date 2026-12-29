import Avatar from './Avatar'
import {
  SearchIcon,
  EditIcon,
  MoonIcon,
  SunIcon,
  PlusIcon,
  PinIcon,
  BellOffIcon,
  PapoteLogo,
} from '../icons'
import { formatListTime } from '../utils'

const TABS = [
  { id: 'all', label: 'Principaux' },
  { id: 'unread', label: 'Non lus' },
  { id: 'group', label: 'Groupes' },
]

function lastPreview(convo) {
  const last = convo.messages[convo.messages.length - 1]
  if (convo.typing) return { text: 'écrit…', typing: true }
  if (!last) return { text: 'Aucun message' }
  const who = last.from === 'me' ? 'Vous' : convo.isGroup ? last.senderName : ''
  const body = last.image ? '📷 Photo' : last.text
  return { text: `${who ? who + ' : ' : ''}${body}` }
}

export default function Sidebar({
  conversations,
  activeId,
  onSelect,
  onNewMessage,
  query,
  setQuery,
  tab,
  setTab,
  dark,
  toggleDark,
  stories,
  onOpenStory,
}) {
  return (
    <div className="flex h-full flex-col bg-white dark:bg-[#1c1c1e]">
      {/* En-tête */}
      <div className="flex items-center justify-between px-4 pt-4 pb-2">
        <div className="flex items-center gap-2">
          <PapoteLogo size={30} />
          <h1 className="text-[22px] font-extrabold tracking-tight">Discussions</h1>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            onClick={toggleDark}
            title={dark ? 'Mode clair' : 'Mode sombre'}
            className="grid h-9 w-9 place-items-center rounded-full bg-gray-100 text-gray-700 transition hover:bg-gray-200 dark:bg-white/10 dark:text-gray-200 dark:hover:bg-white/20"
          >
            {dark ? <SunIcon size={19} /> : <MoonIcon size={19} />}
          </button>
          <button
            onClick={onNewMessage}
            title="Nouvelle conversation"
            className="grid h-9 w-9 place-items-center rounded-full bg-gray-100 text-gray-700 transition hover:bg-gray-200 dark:bg-white/10 dark:text-gray-200 dark:hover:bg-white/20"
          >
            <EditIcon size={19} />
          </button>
        </div>
      </div>

      {/* Recherche */}
      <div className="px-4 pt-1 pb-2">
        <div className="flex items-center gap-2 rounded-full bg-gray-100 px-3.5 py-2 dark:bg-white/10">
          <SearchIcon size={17} className="text-gray-500 dark:text-gray-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Rechercher sur Papote"
            className="w-full bg-transparent text-sm outline-none placeholder:text-gray-500 dark:placeholder:text-gray-400"
          />
        </div>
      </div>

      {/* Onglets */}
      <div className="flex gap-2 px-4 pb-2">
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`rounded-full px-3.5 py-1.5 text-[13px] font-semibold transition ${
              tab === t.id
                ? 'bg-[#E3F6F2] text-[#0F9D8A] dark:bg-[#0F9D8A]/20 dark:text-[#5CC8B5]'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-white/10 dark:text-gray-300 dark:hover:bg-white/20'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Stories */}
      <div className="flex gap-3 overflow-x-auto px-4 pb-3 nice-scroll">
        {stories.map((s) => (
          <button
            key={s.id}
            onClick={() => onOpenStory(s.id)}
            className="flex w-16 shrink-0 flex-col items-center gap-1"
          >
            <div className="relative">
              <Avatar
                name={s.name}
                initials={s.initials}
                color={s.color}
                size={56}
                ring
                ringSeen={s.seen}
              />
              {s.own && (
                <span className="absolute -bottom-0.5 -right-0.5 grid h-5 w-5 place-items-center rounded-full bg-[#0F9D8A] text-white ring-2 ring-white dark:ring-[#1c1c1e]">
                  <PlusIcon size={12} strokeWidth={3} />
                </span>
              )}
            </div>
            <span className="w-full truncate text-center text-[11px] text-gray-600 dark:text-gray-300">
              {s.own ? 'Votre story' : s.name}
            </span>
          </button>
        ))}
      </div>

      {/* Liste des conversations */}
      <div className="flex-1 overflow-y-auto px-2 pb-3 nice-scroll">
        {conversations.length === 0 && (
          <p className="px-3 py-8 text-center text-sm text-gray-400">
            Aucune conversation
          </p>
        )}
        {conversations.map((c) => {
          const preview = lastPreview(c)
          const last = c.messages[c.messages.length - 1]
          return (
            <button
              key={c.id}
              onClick={() => onSelect(c.id)}
              className={`flex w-full items-center gap-3 rounded-xl px-2 py-2.5 text-left transition ${
                activeId === c.id
                  ? 'bg-gray-100 dark:bg-white/10'
                  : 'hover:bg-gray-50 dark:hover:bg-white/5'
              }`}
            >
              <Avatar
                name={c.name}
                initials={c.initials}
                color={c.color}
                size={48}
                online={c.online}
                isGroup={c.isGroup}
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate text-[15px] font-semibold">{c.name}</span>
                  {last && !c.typing && (
                    <span
                      className={`shrink-0 text-[11px] ${
                        c.unread > 0
                          ? 'font-bold text-[#0F9D8A]'
                          : 'text-gray-400'
                      }`}
                    >
                      {formatListTime(last.time)}
                    </span>
                  )}
                </div>
                <div className="mt-0.5 flex items-center justify-between gap-2">
                  <span
                    className={`truncate text-[13px] ${
                      preview.typing
                        ? 'font-medium italic text-[#0F9D8A]'
                        : c.unread > 0
                          ? 'font-semibold text-gray-800 dark:text-gray-100'
                          : 'text-gray-500 dark:text-gray-400'
                    }`}
                  >
                    {preview.text}
                  </span>
                  <span className="flex shrink-0 items-center gap-1">
                    {c.pinned && c.unread === 0 && (
                      <PinIcon size={13} className="text-gray-400" />
                    )}
                    {c.muted && (
                      <BellOffIcon size={13} className="text-gray-400" />
                    )}
                    {c.unread > 0 && (
                      <span className="grid min-w-[20px] place-items-center rounded-full bg-[#0F9D8A] px-1.5 py-0.5 text-[11px] font-bold text-white">
                        {c.unread}
                      </span>
                    )}
                  </span>
                </div>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
