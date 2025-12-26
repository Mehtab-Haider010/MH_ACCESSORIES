import React from 'react'

export default function Logo({ className = '', heightClasses = 'h-16 md:h-20', alt = 'MH Accessories logo', loading = 'eager', priority = true }) {

  return (
    <img
      src="/logo.jpg"
      alt={alt}
      className={`${heightClasses} w-auto rounded-md ring-1 ring-neutral-800 bg-neutral-950 p-1 ${className}`}
      loading={loading}
      decoding="async"
      fetchpriority={priority ? 'high' : 'auto'}
    />
  )
}
