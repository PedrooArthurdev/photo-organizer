'use client'
import { useState, useRef, useEffect } from 'react'
import { X } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'

interface TagInputProps {
  value: string[]
  suggestions: string[]
  onChange: (tags: string[]) => void
  placeholder?: string
}

export default function TagInput({ value, suggestions, onChange, placeholder = 'Adicionar tag...' }: TagInputProps) {
  const [inputVal, setInputVal] = useState('')
  const [showSugg, setShowSugg] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const blurTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const filtered = suggestions.filter(s => s.toLowerCase().includes(inputVal.toLowerCase()) && !value.includes(s))

  useEffect(() => {
    return () => {
      if (blurTimeoutRef.current) clearTimeout(blurTimeoutRef.current)
    }
  }, [])

  function addTag(tag: string) {
    const trimmed = tag.trim().toLowerCase()
    if (!trimmed || value.includes(trimmed)) return
    onChange([...value, trimmed])
    setInputVal('')
    setShowSugg(false)
  }

  function removeTag(tag: string) {
    onChange(value.filter(t => t !== tag))
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') { e.preventDefault(); addTag(inputVal) }
    if (e.key === 'Backspace' && !inputVal && value.length > 0) removeTag(value[value.length - 1])
  }

  return (
    <div className="relative">
      <div
        className="flex flex-wrap gap-1 p-2 border border-input rounded-md cursor-text min-h-[2.5rem]"
        onClick={() => inputRef.current?.focus()}
      >
        {value.map(tag => (
          <Badge key={tag} variant="secondary" className="flex items-center gap-1 pr-1">
            {tag}
            <button
              aria-label={`Remover ${tag}`}
              onClick={(e) => { e.stopPropagation(); removeTag(tag) }}
              className="ml-1 hover:text-destructive"
            >
              <X className="w-3 h-3" />
            </button>
          </Badge>
        ))}
        <Input
          ref={inputRef}
          value={inputVal}
          onChange={e => { setInputVal(e.target.value); setShowSugg(true) }}
          onKeyDown={handleKeyDown}
          onFocus={() => {
            if (blurTimeoutRef.current) {
              clearTimeout(blurTimeoutRef.current)
              blurTimeoutRef.current = null
            }
            setShowSugg(true)
          }}
          onBlur={() => {
            blurTimeoutRef.current = setTimeout(() => setShowSugg(false), 150)
          }}
          placeholder={value.length === 0 ? placeholder : ''}
          className="border-0 p-0 h-auto flex-1 min-w-24 focus-visible:ring-0 bg-transparent"
        />
      </div>
      {showSugg && filtered.length > 0 && (
        <div className="absolute top-full left-0 right-0 z-10 mt-1 bg-popover border border-border rounded-md shadow-lg overflow-hidden">
          {filtered.map(s => (
            <button
              key={s}
              onMouseDown={() => addTag(s)}
              className="w-full text-left px-3 py-2 text-sm hover:bg-secondary transition-colors"
            >
              #{s}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
