'use client';
import { useState } from 'react';
import { twMerge } from 'tailwind-merge';

const EditText = ({
  // Required parameters with defaults
  placeholder = "MASSIMO CAPORELLI",
  text_font_size = "text-lg",
  text_font_family = "Poppins",
  text_font_weight = "font-black",
  text_line_height = "leading-loose",
  text_text_align = "left",
  text_color = "text-input-text",
  fill_background_color = "bg-input-background",
  border_border_radius = "rounded-xl",
  
  // Optional parameters (no defaults)
  layout_align_self,
  layout_width,
  padding,
  position,
  
  // Standard React props
  type = "text",
  value,
  onChange,
  onFocus,
  onBlur,
  disabled = false,
  required = false,
  className,
  id,
  name,
  ...props
}) => {
  const [inputValue, setInputValue] = useState(value || '')
  const [isFocused, setIsFocused] = useState(false)

  // Safe validation for optional parameters
  const hasValidAlignSelf = layout_align_self && typeof layout_align_self === 'string' && layout_align_self?.trim() !== ''
  const hasValidWidth = layout_width && typeof layout_width === 'string' && layout_width?.trim() !== ''
  const hasValidPadding = padding && typeof padding === 'string' && padding?.trim() !== ''
  const hasValidPosition = position && typeof position === 'string' && position?.trim() !== ''

  const optionalClasses = [
    hasValidAlignSelf ? `self-${layout_align_self}` : '',
    hasValidWidth ? `w-[${layout_width}]` : 'w-full',
    hasValidPadding ? `p-[${padding}]` : 'px-4 py-3',
    hasValidPosition ? position : '',
  ]?.filter(Boolean)?.join(' ')

  // Build custom styles for non-Tailwind properties
  const customStyles = {
    ...(text_font_family && !text_font_family?.startsWith('font-') && { fontFamily: text_font_family }),
  }

  const handleInputChange = (event) => {
    const newValue = event?.target?.value
    setInputValue(newValue)
    
    if (typeof onChange === 'function') {
      onChange(event)
    }
  }

  const handleFocus = (event) => {
    setIsFocused(true)
    if (typeof onFocus === 'function') {
      onFocus(event)
    }
  }

  const handleBlur = (event) => {
    setIsFocused(false)
    if (typeof onBlur === 'function') {
      onBlur(event)
    }
  }

  // Build Tailwind classes for styling
  const styleClasses = [
    text_font_size,
    text_font_family?.startsWith('font-') ? text_font_family : '',
    text_font_weight,
    text_line_height,
    text_text_align === 'center' ? 'text-center' : text_text_align === 'right' ? 'text-right' : 'text-left',
    text_color,
    fill_background_color,
    border_border_radius,
  ]?.filter(Boolean)?.join(' ')

  return (
    <div className="relative w-full">
      <input
        type={type}
        id={id}
        name={name}
        value={inputValue}
        onChange={handleInputChange}
        onFocus={handleFocus}
        onBlur={handleBlur}
        placeholder={placeholder}
        disabled={disabled}
        required={required}
        style={customStyles}
        className={twMerge(
          'w-full border-2 border-transparent transition-all duration-200',
          'focus:outline-none focus:ring-2 focus:ring-bg-button-accent focus:ring-opacity-50',
          'focus:border-border-button-accent',
          'placeholder-gray-500',
          'disabled:opacity-50 disabled:cursor-not-allowed',
          'hover:border-border-button-accent hover:border-opacity-50',
          styleClasses,
          optionalClasses,
          isFocused && 'ring-2 ring-bg-button-accent ring-opacity-50',
          className
        )}
        {...props}
      />
    </div>
  )
}

export default EditText