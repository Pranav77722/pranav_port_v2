interface TagProps {
  children: React.ReactNode
  className?: string
}

export function Tag({ children, className = '' }: TagProps) {
  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium tracking-wide
        bg-white/[0.04] text-white/65
        border border-white/[0.1]
        ${className}`}
    >
      {children}
    </span>
  )
}
