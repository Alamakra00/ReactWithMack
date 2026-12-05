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
