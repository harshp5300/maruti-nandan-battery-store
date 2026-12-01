import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Check, ChevronDown } from 'lucide-react'
import './CustomSelect.css'

export default function CustomSelect({
  value = '',
  options = [],
  onChange,
  placeholder = 'Select',
  disabled = false,
  ariaLabel,
  className = '',
}) {
  const [open, setOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(-1)
  const [menuStyle, setMenuStyle] = useState(null)
  const rootRef = useRef(null)
  const triggerRef = useRef(null)
  const listRef = useRef(null)
  const listId = useId()

  const selected = options.find((option) => option.value === value)
  const displayLabel = selected?.label || placeholder

  const updateMenuPosition = () => {
    const trigger = triggerRef.current
    if (!trigger) return

    const rect = trigger.getBoundingClientRect()
    const viewportPadding = 12
    const menuMaxHeight = 260
    const spaceBelow = window.innerHeight - rect.bottom - viewportPadding
    const spaceAbove = rect.top - viewportPadding
    const openUp = spaceBelow < 180 && spaceAbove > spaceBelow
    const maxHeight = Math.min(menuMaxHeight, openUp ? spaceAbove - 8 : spaceBelow - 8)

    setMenuStyle({
      position: 'fixed',
      left: rect.left,
      width: rect.width,
      top: openUp ? undefined : rect.bottom + 6,
      bottom: openUp ? window.innerHeight - rect.top + 6 : undefined,
      maxHeight: Math.max(140, maxHeight),
    })
  }

  useLayoutEffect(() => {
    if (!open) return undefined
    updateMenuPosition()

    const onReposition = () => updateMenuPosition()
    window.addEventListener('resize', onReposition)
    window.addEventListener('scroll', onReposition, true)
    return () => {
      window.removeEventListener('resize', onReposition)
      window.removeEventListener('scroll', onReposition, true)
    }
  }, [open])

  useEffect(() => {
    if (!open) return undefined

    const onPointerDown = (event) => {
      const inTrigger = rootRef.current?.contains(event.target)
      const inMenu = listRef.current?.contains(event.target)
      if (!inTrigger && !inMenu) setOpen(false)
    }

    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [open])

  useEffect(() => {
    if (!open) return
    const index = Math.max(
      0,
      options.findIndex((option) => option.value === value),
    )
    setActiveIndex(index)
    requestAnimationFrame(() => listRef.current?.focus())
  }, [open, options, value])

  useEffect(() => {
    if (!open || activeIndex < 0 || !listRef.current) return
    const item = listRef.current.children[activeIndex]
    item?.scrollIntoView({ block: 'nearest' })
  }, [activeIndex, open])

  const selectOption = (option) => {
    if (option.disabled) return
    onChange?.(option.value)
    setOpen(false)
  }

  const onTriggerKeyDown = (event) => {
    if (disabled) return

    if (event.key === 'ArrowDown' || event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      setOpen(true)
    }
  }

  const onListKeyDown = (event) => {
    if (!options.length) return

    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setActiveIndex((index) => (index + 1) % options.length)
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      setActiveIndex((index) => (index <= 0 ? options.length - 1 : index - 1))
    } else if (event.key === 'Home') {
      event.preventDefault()
      setActiveIndex(0)
    } else if (event.key === 'End') {
      event.preventDefault()
      setActiveIndex(options.length - 1)
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      const option = options[activeIndex]
      if (option) selectOption(option)
    } else if (event.key === 'Escape') {
      event.preventDefault()
      setOpen(false)
      triggerRef.current?.focus()
    } else if (event.key === 'Tab') {
      setOpen(false)
    }
  }

  const menu = open && menuStyle
    ? createPortal(
        <ul
          id={listId}
          ref={listRef}
          className="custom-select__menu"
          role="listbox"
          tabIndex={-1}
          style={menuStyle}
          aria-activedescendant={
            activeIndex >= 0 ? `${listId}-option-${activeIndex}` : undefined
          }
          onKeyDown={onListKeyDown}
        >
          {options.map((option, index) => {
            const isSelected = option.value === value
            const isActive = index === activeIndex
            return (
              <li
                key={`${option.value}-${index}`}
                id={`${listId}-option-${index}`}
                role="option"
                aria-selected={isSelected}
                className={[
                  'custom-select__option',
                  isSelected ? 'is-selected' : '',
                  isActive ? 'is-active' : '',
                  option.disabled ? 'is-disabled' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
                onMouseEnter={() => setActiveIndex(index)}
                onClick={() => selectOption(option)}
              >
                <span className="custom-select__option-label">{option.label}</span>
                {option.count != null && (
                  <span className="custom-select__option-count">{option.count}</span>
                )}
                {isSelected && <Check size={15} className="custom-select__check" aria-hidden />}
              </li>
            )
          })}
        </ul>,
        document.body,
      )
    : null

  return (
    <div
      className={`custom-select ${open ? 'is-open' : ''} ${disabled ? 'is-disabled' : ''} ${className}`}
      ref={rootRef}
    >
      <button
        type="button"
        ref={triggerRef}
        className="custom-select__trigger"
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-label={ariaLabel}
        onClick={() => !disabled && setOpen((prev) => !prev)}
        onKeyDown={onTriggerKeyDown}
      >
        <span className={`custom-select__value ${selected ? '' : 'is-placeholder'}`}>
          {displayLabel}
        </span>
        {selected?.count != null && (
          <span className="custom-select__count">{selected.count}</span>
        )}
        <ChevronDown size={16} className="custom-select__chevron" aria-hidden />
      </button>
      {menu}
    </div>
  )
}
