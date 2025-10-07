'use client';
import { useState } from 'react';
import { twMerge } from 'tailwind-merge';

const Switch = ({
  // Optional parameters (no defaults)
  layout_width,
  position,
  
  // Standard React props
  checked = false,
  onChange,
  disabled = false,
  className,
  id,
  name,
  label,
  size = 'medium',
  ...props
}) => {
  const [isChecked, setIsChecked] = useState(checked)

  // Safe validation for optional parameters
  const hasValidWidth = layout_width && typeof layout_width === 'string' && layout_width?.trim() !== ''
  const hasValidPosition = position && typeof position === 'string' && position?.trim() !== ''

  const optionalClasses = [
    hasValidWidth ? `w-[${layout_width}]` : '',
    hasValidPosition ? position : '',
  ]?.filter(Boolean)?.join(' ')

  const handleToggle = () => {
    if (disabled) return
    
    const newChecked = !isChecked
    setIsChecked(newChecked)
    
    if (typeof onChange === 'function') {
      onChange(newChecked)
    }
  }

  const sizeClasses = {
    small: {
      track: 'w-10 h-5',
      thumb: 'w-4 h-4',
      translate: 'translate-x-5'
    },
    medium: {
      track: 'w-12 h-6',
      thumb: 'w-5 h-5',
      translate: 'translate-x-6'
    },
    large: {
      track: 'w-14 h-7',
      thumb: 'w-6 h-6',
      translate: 'translate-x-7'
    }
  }

  const currentSize = sizeClasses?.[size] || sizeClasses?.medium

  return (
    <div className={twMerge('flex items-center', optionalClasses, className)}>
      {label && (
        <label 
          htmlFor={id} 
          className="mr-3 text-sm font-medium text-gray-700 cursor-pointer"
        >
          {label}
        </label>
      )}
      <button
        type="button"
        role="switch"
        aria-checked={isChecked}
        id={id}
        name={name}
        onClick={handleToggle}
        disabled={disabled}
        className={twMerge(
          'relative inline-flex items-center rounded-full transition-colors duration-200 ease-in-out',
          'focus:outline-none focus:ring-2 focus:ring-bg-button-accent focus:ring-opacity-50',
          'disabled:opacity-50 disabled:cursor-not-allowed',
          currentSize?.track,
          isChecked 
            ? 'bg-bg-button-accent' :'bg-gray-300',
          disabled && 'cursor-not-allowed'
        )}
        {...props}
      >
        <span
          className={twMerge(
            'inline-block bg-white rounded-full shadow-lg transform transition-transform duration-200 ease-in-out',
            currentSize?.thumb,
            isChecked 
              ? currentSize?.translate 
              : 'translate-x-0.5'
          )}
        />
      </button>
    </div>
  );
}

export default Switch