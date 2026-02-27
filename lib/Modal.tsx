'use client'

import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import type { ReactNode } from 'react'

interface ModalProps {
  children: ReactNode
  onClose: () => void
}

export default function Modal({ children, onClose }: ModalProps) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)

    // Lock scroll
    document.body.style.overflow = 'hidden'

    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleEsc)

    return () => {
      document.body.style.overflow = 'auto'
      window.removeEventListener('keydown', handleEsc)
    }
  }, [onClose])

  if (!mounted) return null

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-2xl px-3"
      onClick={onClose}
    >
      <div className="relative w-full max-w-md p-6 bg-gray-700 rounded-lg shadow-lg" 
      onClick={(e) => e.stopPropagation()} >
        <button onClick={onClose} className="absolute text-white top-3 right-3 hover:text-gray-300 cursor-pointer"
          aria-label="Close modal">
          ✕
        </button>
        {children}
      </div>
    </div>,
    document.body
  )
}