export function Tsubaki({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      <g fill="currentColor">
        <ellipse cx="32" cy="13" rx="7.5" ry="13" />
        <ellipse cx="32" cy="13" rx="7.5" ry="13" transform="rotate(72 32 32)" />
        <ellipse cx="32" cy="13" rx="7.5" ry="13" transform="rotate(144 32 32)" />
        <ellipse cx="32" cy="13" rx="7.5" ry="13" transform="rotate(216 32 32)" />
        <ellipse cx="32" cy="13" rx="7.5" ry="13" transform="rotate(288 32 32)" />
      </g>
      <circle cx="32" cy="32" r="4.5" fill="var(--pistil)" />
    </svg>
  )
}

export function Momiji({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M32 2.5l3.4 14.6L51 11.2l-6.6 13L61 27.4l-15.6 4.4 8.8 13.2-15-3.4L36.2 60l-4.4-17.2-15.2 4.8 8.6-13.8L8.8 28.6l16-3.8L18.2 11.6l14.8 6.4L32 2.5z"
      />
    </svg>
  )
}
