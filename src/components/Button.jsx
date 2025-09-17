import React from 'react'

const variants = {
  default: 'btn-primary',
  outline: 'btn-outline',
  ghost: 'btn-ghost',
  destructive: 'btn bg-red-600 text-white hover:bg-red-700 focus:ring-red-500',
  link: 'btn text-primary hover:underline focus:ring-primary'
}

export default function Button({ 
  variant = 'default', 
  size = 'md',
  className = '', 
  children, 
  ...props 
}) {
  const sizeClasses = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2',
    lg: 'px-6 py-3 text-lg'
  }

  return (
    <button
      className={`${variants[variant]} ${sizeClasses[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}