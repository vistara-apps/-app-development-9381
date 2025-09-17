import React from 'react'

export default function Card({ className = '', children, featured = false, ...props }) {
  return (
    <div
      className={`card ${featured ? 'ring-2 ring-primary' : ''} ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}