'use client';
import { useState } from 'react';
import { twMerge } from 'tailwind-merge';

const SearchView = ({
  // Required parameters with defaults
  fill_background_color = "bg-search-background",
  border_border_radius = "rounded-4xl",
  
  // Optional parameters (no defaults)
  layout_gap,
  layout_width,
  padding,
  margin,
  position,
  
  // Standard React props
  placeholder = "Search...",
  value,
  onChange,
  onSubmit,
  className,
  disabled = false,
  ...props
}) => {
  const [searchValue, setSearchValue] = useState(value || '')

  // Safe validation for optional parameters
  const hasValidGap = layout_gap && typeof layout_gap === 'string' && layout_gap?.trim() !== ''
  const hasValidWidth = layout_width && typeof layout_width === 'string' && layout_width?.trim() !== ''
  const hasValidPadding = padding && typeof padding === 'string' && padding?.trim() !== ''
  const hasValidMargin = margin && typeof margin === 'string' && margin?.trim() !== ''
  const hasValidPosition = position && typeof position === 'string' && position?.trim() !== ''

  const optionalClasses = [
    hasValidGap ? `gap-[${layout_gap}]` : '',
    hasValidWidth ? `w-[${layout_width}]` : 'w-full',
    hasValidPadding ? `p-[${padding}]` : '',
    hasValidMargin ? `m-[${margin}]` : '',
    hasValidPosition ? position : '',
  ]?.filter(Boolean)?.join(' ')

  const handleInputChange = (event) => {
    const newValue = event?.target?.value
    setSearchValue(newValue)
    
    if (typeof onChange === 'function') {
      onChange(event)
    }
  }

  const handleSubmit = (event) => {
    event?.preventDefault()
    if (typeof onSubmit === 'function') {
      onSubmit(searchValue)
    }
  }

  const handleKeyPress = (event) => {
    if (event?.key === 'Enter') {
      handleSubmit(event)
    }
  }

  return (
    <form 
      onSubmit={handleSubmit}
      className={twMerge(
        'relative flex items-center',
        fill_background_color,
        border_border_radius,
        optionalClasses,
        className
      )}
    >
      <div className="relative flex items-center w-full">
        <svg
          className="absolute left-3 w-5 h-5 text-gray-400 pointer-events-none"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
        <input
          type="text"
          value={searchValue}
          onChange={handleInputChange}
          onKeyPress={handleKeyPress}
          placeholder={placeholder}
          disabled={disabled}
          className={twMerge(
            'w-full pl-10 pr-4 py-3 text-base',
            'bg-transparent border-none outline-none',
            'placeholder-gray-500 text-gray-900',
            'focus:ring-2 focus:ring-bg-button-accent focus:ring-opacity-50',
            border_border_radius,
            disabled && 'opacity-50 cursor-not-allowed'
          )}
          {...props}
        />
        {searchValue && (
          <button
            type="button"
            onClick={() => {
              setSearchValue('')
              if (typeof onChange === 'function') {
                onChange({ target: { value: '' } })
              }
            }}
            className="absolute right-3 w-5 h-5 text-gray-400 hover:text-gray-600 transition-colors"
            aria-label="Clear search"
          >
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>
    </form>
  )
}

export default SearchView