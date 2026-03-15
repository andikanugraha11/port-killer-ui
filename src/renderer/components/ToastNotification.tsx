import React, { useState, useCallback, useEffect } from 'react'
import type { Toast } from '../types/port'

let toastId = 0

export function useToast() {
  const [toasts, setToasts] = useState<Toast[]>([])

  const addToast = useCallback((message: string, type: 'success' | 'error') => {
    const id = ++toastId
    setToasts(prev => [...prev, { id, message, type }])
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id))
    }, 3500)
  }, [])

  return { toasts, addToast }
}

interface Props {
  toasts: Toast[]
}

export function ToastNotification({ toasts }: Props) {
  if (toasts.length === 0) return null
  return (
    <div className="toast-container">
      {toasts.map(t => (
        <div key={t.id} className={`toast toast-${t.type}`}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
            <span style={{ fontSize: '15px', lineHeight: 1, flexShrink: 0 }}>
              {t.type === 'success' ? '✓' : '✕'}
            </span>
            <span style={{ fontSize: '13px', color: 'var(--text)', lineHeight: 1.4 }}>
              {t.message}
            </span>
          </div>
        </div>
      ))}
    </div>
  )
}
