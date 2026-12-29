// Petites icônes SVG maison (style Heroicons) — aucune dépendance externe.

const Svg = ({ children, size = 20, className = '', strokeWidth = 2, fill = 'none' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill={fill}
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    {children}
  </svg>
)

export const SearchIcon = (p) => (
  <Svg {...p}>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </Svg>
)

export const EditIcon = (p) => (
  <Svg {...p}>
    <path d="M12 20h9" />
    <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
  </Svg>
)

export const PhoneIcon = (p) => (
  <Svg {...p}>
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2Z" />
  </Svg>
)

export const VideoIcon = (p) => (
  <Svg {...p}>
    <path d="m22 8-6 4 6 4V8Z" />
    <rect x="2" y="6" width="14" height="12" rx="2" />
  </Svg>
)

export const VideoOffIcon = (p) => (
  <Svg {...p}>
    <path d="m2 2 20 20" />
    <path d="M10.4 6H14a2 2 0 0 1 2 2v2.4l6-4v11.2" />
    <path d="M16 16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2" />
  </Svg>
)

export const InfoIcon = (p) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 16v-4" />
    <path d="M12 8h.01" />
  </Svg>
)

export const PlusIcon = (p) => (
  <Svg {...p}>
    <path d="M12 5v14M5 12h14" />
  </Svg>
)

export const ImageIcon = (p) => (
  <Svg {...p}>
    <rect x="3" y="3" width="18" height="18" rx="3" />
    <circle cx="9" cy="9" r="2" />
    <path d="m21 15-5-5L5 21" />
  </Svg>
)

export const SmileIcon = (p) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M8 14s1.5 2 4 2 4-2 4-2" />
    <path d="M9 9h.01M15 9h.01" />
  </Svg>
)

export const ThumbUpIcon = ({ filled, ...p }) => (
  <Svg {...p} fill={filled ? 'currentColor' : 'none'}>
    <path d="M7 10.5v10.5H4.5a1 1 0 0 1-1-1v-8.5a1 1 0 0 1 1-1H7Zm0 0 3.9-6.9a1.8 1.8 0 0 1 3.4 1.2V9h4.3a2 2 0 0 1 2 2.4l-1.1 6.5a2 2 0 0 1-2 1.6H7" />
  </Svg>
)

export const DotsIcon = (p) => (
  <Svg {...p}>
    <circle cx="5" cy="12" r="1" fill="currentColor" />
    <circle cx="12" cy="12" r="1" fill="currentColor" />
    <circle cx="19" cy="12" r="1" fill="currentColor" />
  </Svg>
)

export const ChevronLeftIcon = (p) => (
  <Svg {...p}>
    <path d="m15 18-6-6 6-6" />
  </Svg>
)

export const CheckIcon = (p) => (
  <Svg {...p}>
    <path d="M20 6 9 17l-5-5" />
  </Svg>
)

export const DoubleCheckIcon = (p) => (
  <Svg {...p}>
    <path d="M1.5 12.5 5.5 16.5 13.5 8.5" />
    <path d="M9.5 16.5 10.6 15.4 18.5 7.5" />
  </Svg>
)

export const MoonIcon = (p) => (
  <Svg {...p}>
    <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
  </Svg>
)

export const SunIcon = (p) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </Svg>
)

export const PinIcon = (p) => (
  <Svg {...p}>
    <path d="M12 17v5" />
    <path d="M9 3h6l1.2 6 2.8 2.6V14H5v-2.4L7.8 9 9 3Z" />
  </Svg>
)

export const BellOffIcon = (p) => (
  <Svg {...p}>
    <path d="M13.7 21a2 2 0 0 1-3.4 0" />
    <path d="M18.6 16H5.4a2 2 0 0 1-1.8-2.7L5 10V8a7 7 0 0 1 14 0v2l1.4 3.3a2 2 0 0 1-1.8 2.7Z" />
    <path d="m2 2 20 20" />
  </Svg>
)

export const UsersIcon = (p) => (
  <Svg {...p}>
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.9" />
    <path d="M16 3.1a4 4 0 0 1 0 7.8" />
  </Svg>
)

export const XIcon = (p) => (
  <Svg {...p}>
    <path d="M18 6 6 18M6 6l12 12" />
  </Svg>
)

export const MicIcon = (p) => (
  <Svg {...p}>
    <rect x="9" y="2" width="6" height="12" rx="3" />
    <path d="M5 10a7 7 0 0 0 14 0" />
    <path d="M12 19v3" />
  </Svg>
)

export const MicOffIcon = (p) => (
  <Svg {...p}>
    <path d="m2 2 20 20" />
    <path d="M9 9v3a3 3 0 0 0 4.7 2.5" />
    <path d="M15 9.3V5a3 3 0 0 0-5.6-1.5" />
    <path d="M5 10a7 7 0 0 0 11.9 5M12 19v3" />
  </Svg>
)

export const VolumeIcon = (p) => (
  <Svg {...p}>
    <path d="M11 5 6 9H2v6h4l5 4V5Z" />
    <path d="M15.5 8.5a5 5 0 0 1 0 7" />
    <path d="M18.5 5.5a9 9 0 0 1 0 13" />
  </Svg>
)

export const SendIcon = (p) => (
  <Svg {...p}>
    <path d="m22 2-7 20-4-9-9-4Z" />
    <path d="M22 2 11 13" />
  </Svg>
)

export const ReplyIcon = (p) => (
  <Svg {...p}>
    <path d="m9 17-5-5 5-5" />
    <path d="M4 12h9a7 7 0 0 1 7 7v1" />
  </Svg>
)

export const HeartIcon = ({ filled, ...p }) => (
  <Svg {...p} fill={filled ? 'currentColor' : 'none'}>
    <path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3.4 1-4.5 2.5C10.9 4 9.3 3 7.5 3A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z" />
  </Svg>
)

export const StickerIcon = (p) => (
  <Svg {...p}>
    <path d="M5 3h10l4 4v10a4 4 0 0 1-4 4H5a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Z" />
    <path d="M15 3v4h4" />
    <path d="M8 13s1.5 2 4 2 4-2 4-2" />
    <path d="M9 9h.01M15 9h.01" />
  </Svg>
)

export const MoreIcon = (p) => (
  <Svg {...p}>
    <circle cx="12" cy="5" r="1" fill="currentColor" />
    <circle cx="12" cy="12" r="1" fill="currentColor" />
    <circle cx="12" cy="19" r="1" fill="currentColor" />
  </Svg>
)

export const CameraSwitchIcon = (p) => (
  <Svg {...p}>
    <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2Z" />
    <circle cx="12" cy="13" r="4" />
  </Svg>
)

export const PlayIcon = (p) => (
  <Svg {...p} fill="currentColor">
    <path d="M8 5.5v13l11-6.5-11-6.5Z" />
  </Svg>
)

export const PapoteLogo = ({ size = 32 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
    <path fill="#0F9D8A" d="M50 8C25 8 6 24 6 46c0 12 6 23 15 30v14l14-9c5 1.5 10 2 15 2 25 0 44-16 44-37S75 8 50 8z" />
    <circle cx="34" cy="46" r="6" fill="#fff" />
    <circle cx="50" cy="46" r="6" fill="#fff" />
    <circle cx="66" cy="46" r="6" fill="#FF6B5B" />
  </svg>
)
