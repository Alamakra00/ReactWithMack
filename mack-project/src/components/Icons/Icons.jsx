export function LogoIcon({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
      <g fill="currentColor">
        <circle cx="20" cy="9" r="9" />
        <circle cx="20" cy="31" r="9" />
        <circle cx="9" cy="20" r="9" />
        <circle cx="31" cy="20" r="9" />
      </g>
      <circle cx="20" cy="20" r="5" fill="var(--c-header)" />
    </svg>
  )
}

export function UserIcon({ size = 40 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      <circle cx="20" cy="20" r="18" />
      <circle cx="20" cy="15" r="6" />
      <path d="M8 32c2.5-5 7-7.5 12-7.5S29.5 27 32 32" />
    </svg>
  )
}

export function ClipIcon({ size = 24 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m21 11-8.6 8.6a5 5 0 0 1-7.1-7.1l8.6-8.6a3.4 3.4 0 0 1 4.8 4.8l-8.6 8.6a1.7 1.7 0 0 1-2.4-2.4l8-8" />
    </svg>
  )
}

export function CloseIcon({ size = 16 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  )
}
