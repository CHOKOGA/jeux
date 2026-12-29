const EMOJIS = [
  '😀','😁','😂','🤣','😃','😄','😅','😆','😉','😊',
  '😋','😎','😍','😘','🥰','😗','😙','😚','🙂','🤗',
  '🤩','🤔','🤨','😐','😑','😶','🙄','😏','😣','😥',
  '😮','🤐','😯','😪','😫','🥱','😴','😌','😛','😜',
  '😝','🤤','😒','😓','😔','😕','🙃','🤑','😲','🙁',
  '😖','😞','😟','😤','😢','😭','😦','😧','😨','😩',
  '🤯','😬','😰','😱','🥵','🥶','😳','🤪','😵','🥴',
  '😠','😡','🤬','😷','🤒','🤕','🤢','🤮','🥳','🥺',
  '🤠','🤡','🤥','🤫','🤭','🧐','🤓','😈','👿','💀',
  '👻','👽','🤖','💩','😺','😸','😹','😻','😼','😽',
  '🙀','😿','😾','👍','👎','👏','🙌','🙏','💪','🤝',
  '✌️','🤞','🤟','🤘','👌','🤌','🤏','✍️','👀','🧠',
  '🔥','✨','🎉','🎊','🎈','🎁','🏆','⚽','🏀','🎾',
  '🏐','🎮','🎲','🎯','🎸','🎤','🎧','🎬','📸','💡',
  '❤️','💔','💕','💖','💗','💙','💚','💛','🧡','💜',
  '🖤','🤍','💯','💥','💫','💦','🌈','☀️','🌙','⭐',
  '🍕','🍔','🍟','🌮','🍣','🍜','🍰','🍩','☕','🍹',
  '🍺','🥂','🍾','🎂','🍿','🍫','🍭','🥑','🍌','🍉',
]

export default function EmojiPicker({ onPick, onClose }) {
  return (
    <>
      <div className="fixed inset-0 z-10" onClick={onClose} />
      <div className="animate-slide-up absolute bottom-full right-0 z-20 mb-2 max-h-64 w-72 overflow-y-auto rounded-2xl bg-white p-2 shadow-2xl ring-1 ring-black/10 nice-scroll dark:bg-[#242526] dark:ring-white/10">
        <p className="px-2 pb-1 pt-1 text-[11px] font-semibold uppercase tracking-wide text-gray-400">
          Smileys et personnes
        </p>
        <div className="grid grid-cols-8 gap-0.5">
          {EMOJIS.map((e, i) => (
            <button
              key={`${e}-${i}`}
              onClick={() => onPick(e)}
              className="rounded-lg p-1 text-xl leading-none transition hover:scale-110 hover:bg-gray-100 dark:hover:bg-white/10"
            >
              {e}
            </button>
          ))}
        </div>
      </div>
    </>
  )
}
