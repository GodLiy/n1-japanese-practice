import { isNantenSeason } from '../lib/week.ts'

export function Nanten({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <g fill="none" stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22.5V12.5" />
        <path d="M12 16.2C9.1 14.8 6.2 12.2 4.4 8.2c2.5.15 4.8 2.1 7.6 8z" />
        <path d="M12.2 14.2c2.3-1.15 5-3.4 7.2-6.8-2.3.45-4.5 2.15-7.2 6.8z" />
      </g>
      <g className="nanten-berry">
        <circle cx="8.15" cy="6.15" r="1.45" />
        <circle cx="11.7" cy="4.15" r="1.45" />
        <circle cx="15.15" cy="6.45" r="1.45" />
      </g>
    </svg>
  )
}

export function SeasonMark({ className }: { className?: string }) {
  if (isNantenSeason()) return <Nanten className={className ? `${className} nanten` : 'nanten'} />
  return <Tsubaki className={className ? `${className} tsubaki` : 'tsubaki'} />
}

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
