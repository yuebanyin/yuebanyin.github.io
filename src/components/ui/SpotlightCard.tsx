import type { HTMLAttributes, PointerEvent } from 'react'

type SpotlightCardProps = HTMLAttributes<HTMLDivElement>

export function SpotlightCard({
  className = '',
  onPointerMove,
  ...props
}: SpotlightCardProps) {
  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    const bounds = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty(
      '--pointer-x',
      `${event.clientX - bounds.left}px`,
    )
    event.currentTarget.style.setProperty(
      '--pointer-y',
      `${event.clientY - bounds.top}px`,
    )
    onPointerMove?.(event)
  }

  return (
    <div
      className={`spotlight-card ${className}`.trim()}
      onPointerMove={handlePointerMove}
      {...props}
    />
  )
}
