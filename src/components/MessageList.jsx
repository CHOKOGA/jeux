import { Fragment, useEffect, useRef } from 'react'
import Avatar from './Avatar'
import { ReplyIcon, MoreIcon } from '../icons'
import { dayKey, formatDay } from '../utils'

const QUICK_REACTIONS = ['👍', '❤️', '😂', '😮', '😢', '😡']

function MessageRow({ convo, msg, samePrev, sameNext, accent, onReact }) {
  const mine = msg.from === 'me'
  const showName = !mine && convo.isGroup && !samePrev
  const showAvatar = !mine && !sameNext

  const corners = mine
    ? `rounded-tl-2xl ${samePrev ? 'rounded-tr-2xl' : 'rounded-tr-md'} ${
        sameNext ? 'rounded-br-2xl' : 'rounded-br-md'
      } rounded-bl-2xl`
    : `rounded-tr-2xl ${samePrev ? 'rounded-tl-2xl' : 'rounded-tl-md'} ${
        sameNext ? 'rounded-bl-2xl' : 'rounded-bl-md'
      } rounded-br-2xl`

  const reactions = Object.entries(msg.reactions || {})

  return (
    <div className={`group relative mb-1 flex items-end ${mine ? 'justify-end' : 'gap-2'}`}>
      {!mine && (
        <div className="w-7 shrink-0">
          {showAvatar && (
            <Avatar
              name={convo.name}
              initials={convo.initials}
              color={convo.color}
              size={28}
              isGroup={convo.isGroup}
            />
          )}
        </div>
      )}

      <div
        className={`flex max-w-[78%] flex-col sm:max-w-[68%] md:max-w-[60%] ${
          mine ? 'items-end' : 'items-start'
        }`}
      >
        {showName && (
          <span className="mb-0.5 ml-3 text-[11px] text-gray-400 dark:text-gray-500">
            {msg.senderName}
          </span>
        )}

        <div className="relative">
          {msg.image ? (
            <div className={`${corners} overflow-hidden shadow-sm`}>
              <img
                src={msg.image}
                alt="Pièce jointe"
                className="block max-h-80 max-w-full object-cover"
              />
            </div>
          ) : (
            <div
              title={new Date(msg.time).toLocaleString('fr-FR')}
              onDoubleClick={() => onReact(msg.id, '❤️')}
              className={`relative cursor-default px-3 py-2 text-[15px] leading-snug shadow-sm ${corners} ${
                mine
                  ? 'text-white'
                  : 'bg-gray-100 text-gray-900 dark:bg-[#303030] dark:text-gray-100'
              }`}
              style={mine ? { backgroundColor: accent } : undefined}
            >
              {msg.text}
            </div>
          )}

          {/* Réactions */}
          {reactions.length > 0 && (
            <div
              className={`absolute -bottom-3 ${
                mine ? 'right-2' : 'left-2'
              } flex gap-1`}
            >
              {reactions.map(([emoji, users]) => (
                <button
                  key={emoji}
                  onClick={() => onReact(msg.id, emoji)}
                  title={users.join(', ')}
                  className={`flex items-center gap-0.5 rounded-full bg-white px-1.5 py-0.5 text-[11px] shadow-md ring-1 dark:bg-[#2b2b2b] ${
                    users.includes('me')
                      ? 'ring-[#0F9D8A]'
                      : 'ring-black/5 dark:ring-white/10'
                  }`}
                >
                  <span>{emoji}</span>
                  {users.length > 1 && (
                    <span className="font-semibold text-gray-500 dark:text-gray-300">
                      {users.length}
                    </span>
                  )}
                </button>
              ))}
            </div>
          )}

          {/* Barre d'actions au survol */}
          <div className="absolute -top-9 left-1/2 z-10 hidden -translate-x-1/2 items-center gap-0.5 rounded-full bg-white px-1.5 py-1 shadow-xl ring-1 ring-black/5 group-hover:flex dark:bg-[#2b2b2b] dark:ring-white/10">
            {QUICK_REACTIONS.map((e) => (
              <button
                key={e}
                onClick={() => onReact(msg.id, e)}
                className="rounded-full p-1 text-base leading-none transition hover:scale-125 hover:bg-gray-100 dark:hover:bg-white/10"
              >
                {e}
              </button>
            ))}
            <span className="mx-0.5 h-4 w-px bg-gray-200 dark:bg-white/10" />
            <button
              title="Répondre"
              className="rounded-full p-1 text-gray-500 transition hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-white/10"
            >
              <ReplyIcon size={16} />
            </button>
            <button
              title="Plus"
              className="rounded-full p-1 text-gray-500 transition hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-white/10"
            >
              <MoreIcon size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function MessageList({ convo, accent, onReact }) {
  const scrollRef = useRef(null)
  const count = convo.messages.length
  const typing = convo.typing

  useEffect(() => {
    const el = scrollRef.current
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' })
  }, [count, typing, convo.id])

  const rows = []
  let lastDay = null
  convo.messages.forEach((msg, i) => {
    const day = dayKey(msg.time)
    const showDay = day !== lastDay
    lastDay = day
    const prev = convo.messages[i - 1]
    const next = convo.messages[i + 1]
    const samePrev =
      !!prev && prev.from === msg.from && dayKey(prev.time) === day && msg.time - prev.time < 5 * 60000
    const sameNext =
      !!next && next.from === msg.from && dayKey(next.time) === day && next.time - msg.time < 5 * 60000

    rows.push(
      <Fragment key={msg.id}>
        {showDay && (
          <div className="my-4 flex justify-center">
            <span className="rounded-full bg-gray-100 px-3 py-1 text-[11px] font-medium text-gray-500 dark:bg-white/10 dark:text-gray-400">
              {formatDay(msg.time)}
            </span>
          </div>
        )}
        <MessageRow
          convo={convo}
          msg={msg}
          samePrev={samePrev}
          sameNext={sameNext}
          accent={accent}
          onReact={onReact}
        />
      </Fragment>,
    )
  })

  const lastMy = [...convo.messages].reverse().find((m) => m.from === 'me')
  const seen = lastMy && lastMy.status === 'seen'

  return (
    <div ref={scrollRef} className="nice-scroll flex-1 overflow-y-auto px-3 py-4 md:px-8">
      {/* Avis de chiffrement */}
      <div className="mx-auto mb-6 flex max-w-sm flex-col items-center gap-1 text-center">
        <Avatar
          name={convo.name}
          initials={convo.initials}
          color={convo.color}
          size={64}
          isGroup={convo.isGroup}
        />
        <p className="mt-2 text-[15px] font-semibold">{convo.name}</p>
        <p className="text-[13px] text-gray-500 dark:text-gray-400">
          Les messages et les appels sont chiffrés de bout en bout.
        </p>
        <p className="text-[13px] text-gray-400 dark:text-gray-500">Touchez pour en savoir plus</p>
      </div>

      {rows}

      {typing && (
        <div className="mb-1 flex items-end gap-2">
          <div className="w-7 shrink-0">
            <Avatar
              name={convo.name}
              initials={convo.initials}
              color={convo.color}
              size={28}
              isGroup={convo.isGroup}
            />
          </div>
          <div className="flex items-center gap-1 rounded-2xl bg-gray-100 px-4 py-3 dark:bg-[#303030]">
            <span className="typing-dot h-2 w-2 rounded-full bg-gray-500 dark:bg-gray-300" />
            <span className="typing-dot h-2 w-2 rounded-full bg-gray-500 dark:bg-gray-300" />
            <span className="typing-dot h-2 w-2 rounded-full bg-gray-500 dark:bg-gray-300" />
          </div>
        </div>
      )}

      {seen && (
        <div className="mt-2 flex items-center justify-end gap-1.5 pr-1 text-[11px] text-gray-400 dark:text-gray-500">
          <Avatar
            name={convo.name}
            initials={convo.initials}
            color={convo.color}
            size={14}
            isGroup={convo.isGroup}
          />
          Vue
        </div>
      )}
      <div className="h-2" />
    </div>
  )
}
