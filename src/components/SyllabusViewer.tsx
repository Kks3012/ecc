'use client'

import { useState, useEffect } from 'react'
import { createPortal } from 'react-dom'

export default function SyllabusViewer({ url }: { url: string }) {
  const [isOpen, setIsOpen] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  return (
    <>
      {/* Кнопка в боковій панелі */}
      <div className="flex gap-2">
        <button
          onClick={() => setIsOpen(true)}
          className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 bg-blue-600 hover:bg-blue-500 text-white text-sm font-bold rounded-xl transition-all shadow-lg hover:shadow-blue-500/25"
        >
          👁 Переглянути силабус
        </button>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          download
          className="px-4 py-3 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-sm font-medium transition-colors flex items-center justify-center"
          title="Завантажити PDF"
        >
          📥
        </a>
      </div>

      {/* Повноекранне модальне вікно через React Portal */}
      {isOpen && mounted && createPortal(
        <div className="fixed inset-0 z-[9999] bg-slate-950 flex flex-col p-4 md:p-6">
          {/* Верхня панель навігації */}
          <div className="w-full flex items-center justify-between pb-4 mb-3 border-b border-slate-800 text-slate-100 bg-slate-950">
            <button
              onClick={() => setIsOpen(false)}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-sm font-bold transition-all shadow-lg shadow-blue-500/20"
            >
              ← Назад до дисципліни
            </button>

            <span className="hidden md:inline-block font-semibold text-sm text-slate-300">
              Перегляд силабусу (PDF)
            </span>

            <div className="flex items-center gap-3">
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                download
                className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-semibold transition-colors inline-flex items-center gap-2"
              >
                📥 Завантажити PDF
              </a>
              <button
                onClick={() => setIsOpen(false)}
                className="px-4 py-2.5 bg-slate-800 hover:bg-red-600 text-slate-400 hover:text-white rounded-xl text-xs font-bold transition-all border border-slate-700"
                title="Закрити"
              >
                ✕
              </button>
            </div>
          </div>

          {/* Контейнер PDF на весь екран */}
          <div className="w-full flex-1 rounded-2xl overflow-hidden border border-slate-800 bg-slate-900 shadow-2xl">
            <iframe
              src={`${url}#view=FitH`}
              className="w-full h-full border-none"
              title="Силабус дисципліни"
            />
          </div>
        </div>,
        document.body
      )}
    </>
  )
}