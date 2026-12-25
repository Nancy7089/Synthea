import { useCallback, useEffect, useId, useRef, useState } from 'react'
import './ComingSoonTooltip.css'

/**
 * Wraps a link or button that stays disabled until its feature flag is enabled.
 * Keeps the control focusable via aria-disabled="true" so keyboard and screen
 * reader users can discover it and read the subtle "Coming soon" tooltip.
 * Follows WCAG 1.4.13: dismissible (Escape), hoverable, and persistent.
 */
export default function ComingSoonTooltip({
  label = 'Coming soon',
  placement = 'bottom',
  className = '',
  children,
}) {
  const tooltipId = useId()
  const [open, setOpen] = useState(false)
  const [dismissed, setDismissed] = useState(false)
  const wrapRef = useRef(null)

  const show = useCallback(() => {
    setDismissed(false)
    setOpen(true)
  }, [])

  const hide = useCallback(() => {
    setOpen(false)
  }, [])

  useEffect(() => {
    if (!open) return

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false)
        setDismissed(true)
      }
    }

    const onPointerDown = (event) => {
      if (wrapRef.current && !wrapRef.current.contains(event.target)) {
        setOpen(false)
      }
    }

    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
    }
  }, [open])

  const handleDisabledActivate = (event) => {
    event.preventDefault()
    event.stopPropagation()
    setDismissed(false)
    setOpen(true)
  }

  const handleDisabledKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      setDismissed(false)
      setOpen(true)
    }
  }

  const handleBlur = (event) => {
    if (!wrapRef.current?.contains(event.relatedTarget)) {
      hide()
    }
  }

  const isVisible = open && !dismissed

  return (
    <span
      ref={wrapRef}
      className={`coming-soon-wrap ${className}`.trim()}
      onPointerEnter={show}
      onPointerLeave={hide}
      onFocus={show}
      onBlur={handleBlur}
    >
      {children({
        tooltipId,
        isVisible,
        disabledProps: {
          'aria-disabled': 'true',
          'aria-describedby': tooltipId,
          onClick: handleDisabledActivate,
          onKeyDown: handleDisabledKeyDown,
        },
      })}
      <span
        id={tooltipId}
        role="tooltip"
        className={`coming-soon-tooltip ${placement === 'top' ? 'is-top' : ''} ${
          isVisible ? 'is-open' : ''
        }`.trim()}
      >
        {label}
      </span>
    </span>
  )
}
