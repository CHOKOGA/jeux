import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Sidebar from './components/Sidebar'
import MessageList from './components/MessageList'
import Composer from './components/Composer'
import CallOverlay from './components/CallOverlay'
import StoryViewer from './components/StoryViewer'
import InfoPanel from './components/InfoPanel'
import Avatar from './components/Avatar'
import { ChevronLeftIcon, PhoneIcon, VideoIcon, InfoIcon, XIcon } from './icons'
import { SEED, STORIES, ALL_CONTACTS, REPLY_POOL, ACCENTS, ME } from './data'

const LS_DARK = 'papote-dark'
const LS_ACCENT = 'papote-accent'

const lastTime = (c) => (c.messages.length ? c.messages[c.messages.length - 1].time : 0)

export default function App() {
  const [conversations, setConversations] = useState(() => structuredClone(SEED))
  const [activeId, setActiveId] = useState(null)
  const [query, setQuery] = useState('')
  const [tab, setTab] = useState('all')
  const [dark, setDark] = useState(() => localStorage.getItem(LS_DARK) === '1')
  const [accent, setAccent] = useState(() => localStorage.getItem(LS_ACCENT) || ACCENTS[0].value)
  const [call, setCall] = useState(null) // { mode: 'audio' | 'video' }
  const [showInfo, setShowInfo] = useState(false)
  const [storyId, setStoryId] = useState(null)
  const [stories, setStories] = useState(STORIES)
  const [newChatOpen, setNewChatOpen] = useState(false)
  const timers = useRef([])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem(LS_DARK, dark ? '1' : '0')
  }, [dark])

  useEffect(() => {
    localStorage.setItem(LS_ACCENT, accent)
  }, [accent])

  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const active = conversations.find((c) => c.id === activeId) || null

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    return conversations
      .filter((c) => !q || c.name.toLowerCase().includes(q))
      .filter((c) => {
        if (tab === 'unread') return c.unread > 0
        if (tab === 'group') return c.isGroup
        return true
      })
      .sort((a, b) => Number(b.pinned) - Number(a.pinned) || lastTime(b) - lastTime(a))
  }, [conversations, query, tab])

  const patchConvo = useCallback((id, fn) => {
    setConversations((list) => list.map((c) => (c.id === id ? fn(c) : c)))
  }, [])

  const selectConvo = (id) => {
    setActiveId(id)
    setShowInfo(false)
    patchConvo(id, (c) => ({ ...c, unread: 0 }))
  }

  const sendMessage = (text, image) => {
    if (!active) return
    const id = active.id
    const now = Date.now()
    const msg = {
      id: `me-${now}`,
      from: 'me',
      senderName: ME.name,
      text: image ? '' : text,
      image: image || undefined,
      time: now,
      status: 'sent',
      reactions: {},
    }
    patchConvo(id, (c) => ({ ...c, messages: [...c.messages, msg] }))

    // Réponse simulée : indicateur de frappe puis message.
    const t1 = setTimeout(() => patchConvo(id, (c) => ({ ...c, typing: true })), 900)
    const t2 = setTimeout(() => {
      patchConvo(id, (c) => {
        const pool = c.replies && c.replies.length ? c.replies : REPLY_POOL
        const reply = pool[Math.floor(Math.random() * pool.length)]
        const from = {
          id: `r-${Date.now()}`,
          from: 'them',
          senderName: c.replyAs || c.name,
          text: reply,
          time: Date.now(),
          reactions: {},
        }
        const messages = c.messages.map((m) => (m.from === 'me' ? { ...m, status: 'seen' } : m))
        return { ...c, typing: false, messages: [...messages, from] }
      })
    }, 2200)
    timers.current.push(t1, t2)
  }

  const toggleReaction = (convoId, msgId, emoji) => {
    patchConvo(convoId, (c) => ({
      ...c,
      messages: c.messages.map((m) => {
        if (m.id !== msgId) return m
        const reactions = { ...(m.reactions || {}) }
        const users = reactions[emoji] || []
        if (users.includes('me')) {
          const rest = users.filter((u) => u !== 'me')
          if (rest.length) reactions[emoji] = rest
          else delete reactions[emoji]
        } else {
          reactions[emoji] = [...users, 'me']
        }
        return { ...m, reactions }
      }),
    }))
  }

  const startNewChat = (contact) => {
    const existing = conversations.find((c) => c.name === contact.name)
    if (existing) {
      selectConvo(existing.id)
    } else {
      const id = `new-${contact.id}`
      const convo = {
        id,
        name: contact.name,
        initials: contact.initials,
        color: contact.color,
        isGroup: false,
        online: !!contact.online,
        pinned: false,
        muted: false,
        unread: 0,
        typing: false,
        replies: ['Salut ! 👋', 'Avec plaisir 😊', 'Je te reviens vite'],
        messages: [],
      }
      setConversations((list) => [convo, ...list])
      setActiveId(id)
    }
    setNewChatOpen(false)
    setShowInfo(false)
  }

  const openStory = (id) => {
    setStoryId(id)
    setStories((list) => list.map((s) => (s.id === id ? { ...s, seen: true } : s)))
  }
  const story = stories.find((s) => s.id === storyId) || null

  const activeAccent = accent

  return (
    <div className="flex h-full w-full overflow-hidden bg-[#f0f2f5] text-gray-900 dark:bg-[#121212] dark:text-gray-100">
      {/* Colonne gauche : liste */}
      <aside
        className={`${active ? 'hidden' : 'flex'} h-full w-full flex-col border-r border-gray-200 dark:border-white/10 md:flex md:w-[340px] lg:w-[380px] shrink-0`}
      >
        <Sidebar
          conversations={visible}
          activeId={activeId}
          onSelect={selectConvo}
          onNewMessage={() => setNewChatOpen(true)}
          query={query}
          setQuery={setQuery}
          tab={tab}
          setTab={setTab}
          dark={dark}
          toggleDark={() => setDark((d) => !d)}
          stories={stories}
          onOpenStory={openStory}
        />
      </aside>

      {/* Zone principale */}
      <main className={`${active ? 'flex' : 'hidden'} h-full min-w-0 flex-1 flex-col bg-white dark:bg-[#1c1c1e] md:flex`}>
        {!active ? (
          <div className="flex h-full flex-col items-center justify-center gap-3 px-6 text-center">
            <p className="text-2xl font-bold">Bienvenue sur Papote</p>
            <p className="max-w-sm text-sm text-gray-500 dark:text-gray-400">
              Sélectionnez une discussion pour commencer à échanger, ou créez une nouvelle conversation.
            </p>
            <button
              onClick={() => setNewChatOpen(true)}
              className="mt-2 rounded-full px-5 py-2 text-sm font-semibold text-white transition hover:brightness-110"
              style={{ backgroundColor: activeAccent }}
            >
              Nouvelle conversation
            </button>
          </div>
        ) : (
          <div className="flex h-full min-h-0 w-full">
            <div className="flex min-w-0 flex-1 flex-col">
              {/* En-tête de conversation */}
              <header className="flex items-center justify-between gap-2 border-b border-gray-200 px-3 py-2.5 dark:border-white/10">
                <div className="flex min-w-0 items-center gap-2">
                  <button
                    onClick={() => setActiveId(null)}
                    className="grid h-9 w-9 place-items-center rounded-full hover:bg-gray-100 dark:hover:bg-white/10 md:hidden"
                    title="Retour"
                  >
                    <ChevronLeftIcon size={22} />
                  </button>
                  <button onClick={() => setShowInfo((s) => !s)} className="flex min-w-0 items-center gap-2.5 rounded-xl px-1 py-1 text-left hover:bg-gray-50 dark:hover:bg-white/5">
                    <Avatar name={active.name} initials={active.initials} color={active.color} size={40} online={active.online} isGroup={active.isGroup} />
                    <div className="min-w-0">
                      <p className="truncate text-[15px] font-semibold">{active.name}</p>
                      <p className="truncate text-xs text-gray-500 dark:text-gray-400">
                        {active.typing ? 'écrit…' : active.isGroup ? 'Groupe' : active.online ? 'En ligne' : 'Hors ligne'}
                      </p>
                    </div>
                  </button>
                </div>
                <div className="flex items-center gap-1" style={{ color: activeAccent }}>
                  <button onClick={() => setCall({ mode: 'audio' })} className="grid h-9 w-9 place-items-center rounded-full transition hover:bg-gray-100 dark:hover:bg-white/10" title="Appel audio">
                    <PhoneIcon size={20} />
                  </button>
                  <button onClick={() => setCall({ mode: 'video' })} className="grid h-9 w-9 place-items-center rounded-full transition hover:bg-gray-100 dark:hover:bg-white/10" title="Appel vidéo">
                    <VideoIcon size={22} />
                  </button>
                  <button onClick={() => setShowInfo((s) => !s)} className="grid h-9 w-9 place-items-center rounded-full transition hover:bg-gray-100 dark:hover:bg-white/10" title="Informations">
                    <InfoIcon size={20} />
                  </button>
                </div>
              </header>

              <MessageList
                convo={active}
                accent={activeAccent}
                onReact={(msgId, emoji) => toggleReaction(active.id, msgId, emoji)}
              />

              <Composer onSend={sendMessage} accent={activeAccent} />
            </div>

            {showInfo && (
              <InfoPanel
                convo={active}
                accent={accent}
                setAccent={setAccent}
                onClose={() => setShowInfo(false)}
                onToggleMute={() => patchConvo(active.id, (c) => ({ ...c, muted: !c.muted }))}
                onTogglePin={() => patchConvo(active.id, (c) => ({ ...c, pinned: !c.pinned }))}
              />
            )}
          </div>
        )}
      </main>

      {call && active && (
        <CallOverlay convo={active} mode={call.mode} onEnd={() => setCall(null)} />
      )}

      {story && <StoryViewer story={story} onClose={() => setStoryId(null)} />}

      {newChatOpen && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/40 p-4" onClick={() => setNewChatOpen(false)}>
          <div className="flex max-h-[80vh] w-full max-w-sm flex-col overflow-hidden rounded-2xl bg-white shadow-2xl dark:bg-[#242526]" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between border-b border-gray-200 px-4 py-3 dark:border-white/10">
              <p className="font-bold">Nouvelle conversation</p>
              <button onClick={() => setNewChatOpen(false)} className="grid h-8 w-8 place-items-center rounded-full hover:bg-gray-100 dark:hover:bg-white/10" title="Fermer">
                <XIcon size={18} />
              </button>
            </div>
            <div className="nice-scroll overflow-y-auto p-2">
              {ALL_CONTACTS.map((c) => (
                <button key={c.id} onClick={() => startNewChat(c)} className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left hover:bg-gray-100 dark:hover:bg-white/10">
                  <Avatar name={c.name} initials={c.initials} color={c.color} size={40} online={c.online} />
                  <span className="text-sm font-semibold">{c.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
