import { useRef, useState } from 'react'
import EmojiPicker from './EmojiPicker'
import {
  PlusIcon,
  ImageIcon,
  StickerIcon,
  SmileIcon,
  ThumbUpIcon,
  SendIcon,
  XIcon,
} from '../icons'

export default function Composer({ onSend, accent }) {
  const [text, setText] = useState('')
  const [emojiOpen, setEmojiOpen] = useState(false)
  const [plusOpen, setPlusOpen] = useState(false)
  const fileRef = useRef(null)

  const submit = () => {
    const value = text.trim()
    if (!value) return
    onSend(value, null)
    setText('')
  }

  const handleFile = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const url = URL.createObjectURL(file)
    onSend('', url)
    e.target.value = ''
  }

  const iconBtn =
    'grid h-9 w-9 shrink-0 place-items-center rounded-full text-[#0F9D8A] transition hover:bg-gray-100 dark:hover:bg-white/10'

  return (
    <div className="relative border-t border-gray-200 px-3 py-2.5 dark:border-white/10">
      {emojiOpen && (
        <EmojiPicker
          onPick={(e) => setText((t) => t + e)}
          onClose={() => setEmojiOpen(false)}
        />
      )}

      {plusOpen && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setPlusOpen(false)} />
          <div className="animate-slide-up absolute bottom-full left-0 z-20 mb-2 w-60 rounded-2xl bg-white p-2 shadow-2xl ring-1 ring-black/10 dark:bg-[#242526] dark:ring-white/10">
            {[
              {
                icon: <ImageIcon size={20} className="text-emerald-500" />,
                label: 'Photo ou vidéo',
                action: () => fileRef.current?.click(),
              },
              {
                icon: <StickerIcon size={20} className="text-violet-500" />,
                label: 'Sticker',
                action: () => onSend("🙂", null),
              },
              {
                icon: <span className="text-[10px] font-extrabold text-rose-500">GIF</span>,
                label: 'GIF',
                action: () => onSend('🎬 GIF', null),
              },
            ].map((item) => (
              <button
                key={item.label}
                onClick={() => {
                  item.action()
                  setPlusOpen(false)
                }}
                className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition hover:bg-gray-100 dark:hover:bg-white/10"
              >
                <span className="grid h-9 w-9 place-items-center rounded-full bg-gray-100 dark:bg-white/10">
                  {item.icon}
                </span>
                {item.label}
              </button>
            ))}
          </div>
        </>
      )}

      <div className="flex items-end gap-1.5">
        <button
          className={iconBtn}
          title="Plus"
          onClick={() => {
            setPlusOpen((o) => !o)
            setEmojiOpen(false)
          }}
        >
          <PlusIcon size={22} />
        </button>
        <button
          className={iconBtn}
          title="Photo"
          onClick={() => fileRef.current?.click()}
        >
          <ImageIcon size={22} />
        </button>
        <button className={iconBtn} title="Sticker" onClick={() => onSend("🙂", null)}>
          <StickerIcon size={22} />
        </button>
        <button
          className="grid h-9 shrink-0 place-items-center rounded-full px-1 text-[11px] font-extrabold text-[#0F9D8A] transition hover:bg-gray-100 dark:hover:bg-white/10"
          title="GIF"
          onClick={() => onSend('🎬 GIF', null)}
        >
          GIF
        </button>

        <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleFile} />

        <div className="relative flex-1">
          <textarea
            rows={1}
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault()
                submit()
              }
            }}
            placeholder="Envoyer un message..."
            className="nice-scroll max-h-32 w-full resize-none rounded-full bg-gray-100 px-4 py-2.5 pr-10 text-[15px] outline-none placeholder:text-gray-500 focus:ring-2 focus:ring-[#0F9D8A]/40 dark:bg-white/10 dark:placeholder:text-gray-400"
          />
          <button
            className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-[#0F9D8A] transition hover:bg-gray-200/70 dark:hover:bg-white/10"
            title="Emoji"
            onClick={() => {
              setEmojiOpen((o) => !o)
              setPlusOpen(false)
            }}
          >
            <SmileIcon size={20} />
          </button>
        </div>

        {text.trim() ? (
          <button
            onClick={submit}
            title="Envoyer"
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-white transition hover:brightness-110"
            style={{ backgroundColor: accent }}
          >
            <SendIcon size={18} />
          </button>
        ) : (
          <button
            onClick={() => onSend('👍', null)}
            title="J'aime"
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full transition hover:bg-gray-100 dark:hover:bg-white/10"
            style={{ color: accent }}
          >
            <ThumbUpIcon size={24} filled />
          </button>
        )}
      </div>
    </div>
  )
}

export function ComposerCloseButton({ onClick }) {
  return (
    <button onClick={onClick} className={iconBtnClass} title="Fermer">
      <XIcon size={20} />
    </button>
  )
}

const iconBtnClass =
  'grid h-9 w-9 place-items-center rounded-full text-gray-500 transition hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-white/10'
