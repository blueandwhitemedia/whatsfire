export default function FlameMark({ className = 'h-6 w-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
      <path d="M32 4c3 10 15 16 15 32a15 15 0 0 1-30 0c0-7 3-11 7-15 0 5 2 8 5 9-3-9-1-18 3-26z" fill="#F4A228" />
    </svg>
  )
}
