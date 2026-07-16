import css from './star-rating.module.css'
import flex from '@course/styles'
import cx from '@course/cx'
import { useState } from 'react'

/**
 * Expected input:
 * {
 *   value: number,
 *   onChange: (value: number) => void,
 *   readonly?: boolean
 * }
 *
 * Steps to complete:
 * 1. Init constructor - define props type with value, onChange, readonly
 * 2. Provide template - render star buttons with proper attributes
 * 3. Handle click event - delegate click to update value
 * 4. Add ARIA attributes:
 *    Container:
 *    - role="radiogroup" — groups related radio-like controls so screen readers announce "radiogroup" when entering
 *    - aria-label="Star Rating" — provides an accessible name for the group (no visible label exists)
 *    - aria-readonly="true/false" — tells assistive tech whether the rating can be changed
 *    Each star button:
 *    - role="radio" — each star acts as a radio option within the group
 *    - aria-checked="true/false" — indicates which star is currently selected
 *    - aria-label="N Star(s)" — provides a meaningful label (e.g. "3 Stars") instead of just the emoji
 * 5. Add CSS styles for stars
 */

const STAR = '⭐️'
const STARS_COUNT = 5
type TProps = {
  value?: number
  defaultValue?: number
  onChange?: (value: number) => void
  readonly?: boolean
}

export const StarRating = ({ value, defaultValue = 0, onChange, readonly }: TProps) => {
  const stars: number[] = []
  const [localValue, setLocalValue] = useState(defaultValue)

  const isControlled = value !== undefined
  const activeValue = isControlled ? value : localValue

  for (let i = 0; i < STARS_COUNT; i++) {
    stars[i] = i + 1
  }

  function handleStarClick(id: number) {
    if (readonly) {
      return
    }

    if (isControlled) {
      onChange?.(id)
    }
    setLocalValue(id)
  }

  return (
    <div role="radiogroup">
      {stars.map((val) => (
        <Star
          label={val}
          value={activeValue}
          onChange={handleStarClick}
          key={val}
          readonly={readonly}
        />
      ))}
    </div>
  )
}

type StarProps = {
  label: number
  value: number
  onChange: (id: number) => void
  readonly?: boolean
}
function Star({ value, label, onChange, readonly = false }: StarProps) {
  return (
    <button
      role="radio"
      className={css.star}
      aria-label={`Rating of ${label}`}
      aria-selected={value === label}
      data-checked={label <= value}
      aria-readonly={readonly}
      onClick={() => {
        onChange(label)
      }}
    >
      {STAR}
    </button>
  )
}
