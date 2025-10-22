'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { WatchlistItem, SearchResult, CategoryType } from '../types'

interface SearchBarProps {
  onAddItem: (item: WatchlistItem) => void
}

export default function SearchBar({ onAddItem }: SearchBarProps) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<SearchResult[]>([])
  const [loading, setLoading] = useState(false)
  const [showResults, setShowResults] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState<CategoryType>('planning-to-watch')
  const searchRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowResults(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  useEffect(() => {
    if (query.length < 2) {
      setResults([])
      setShowResults(false)
      return
    }

    const timer = setTimeout(async () => {
      setLoading(true)
      try {
        const [moviesData, tvData] = await Promise.all([
          fetch(`https://itunes.apple.com/search?term=${encodeURIComponent(query)}&media=movie&limit=5`)
            .then(r => r.json())
            .catch(() => ({ results: [] })),
          fetch(`https://api.tvmaze.com/search/shows?q=${encodeURIComponent(query)}`)
            .then(r => r.json())
            .catch(() => [])
        ])

        const movies: SearchResult[] = (moviesData.results || []).map((item: any) => ({
          title: item.trackName,
          poster: item.artworkUrl100?.replace('100x100', '600x600') || '',
          type: 'movie' as const,
          year: item.releaseDate?.split('-')[0]
        }))

        const tvShows: SearchResult[] = (tvData || []).slice(0, 5).map((item: any) => ({
          title: item.show.name,
          poster: item.show.image?.original || item.show.image?.medium || '',
          type: 'tv' as const,
          year: item.show.premiered?.split('-')[0]
        }))

        setResults([...movies, ...tvShows].slice(0, 8))
        setShowResults(true)
      } catch (error) {
        console.error('Search error:', error)
        setResults([])
      }
      setLoading(false)
    }, 300)

    return () => clearTimeout(timer)
  }, [query])

  const handleSelect = (result: SearchResult) => {
    const newItem: WatchlistItem = {
      id: Date.now().toString(),
      title: result.title,
      poster: result.poster,
      type: result.type,
      category: selectedCategory,
      score: 0,
      notes: ''
    }
    onAddItem(newItem)
    setQuery('')
    setResults([])
    setShowResults(false)
  }

  return (
    <div ref={searchRef} style={{ position: 'relative' }}>
      <div>
        <h3 style={{
          fontSize: '14px',
          fontWeight: '500',
          marginBottom: '12px',
          color: 'rgba(255, 255, 255, 0.7)',
          textTransform: 'uppercase',
          letterSpacing: '1px'
        }}>
          Add Content
        </h3>

        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search movies & TV shows..."
          style={{
            width: '100%',
            padding: '12px 16px',
            background: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '8px',
            color: '#fff',
            fontSize: '14px',
            outline: 'none',
            transition: 'all 0.2s ease'
          }}
          onFocus={(e) => {
            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.08)'
            e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.2)'
          }}
          onBlur={(e) => {
            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)'
            e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)'
          }}
        />

        <div style={{
          marginTop: '12px',
          display: 'flex',
          gap: '8px',
          flexWrap: 'wrap'
        }}>
          {(['planning-to-watch', 'currently-watching', 'watched', 'dropped'] as CategoryType[]).map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              style={{
                padding: '6px 12px',
                background: selectedCategory === cat
                  ? 'rgba(255, 255, 255, 0.2)'
                  : 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '6px',
                color: '#fff',
                fontSize: '11px',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                textTransform: 'capitalize'
              }}
              onMouseEnter={(e) => {
                if (selectedCategory !== cat) {
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)'
                }
              }}
              onMouseLeave={(e) => {
                if (selectedCategory !== cat) {
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)'
                }
              }}
            >
              {cat.split('-').join(' ')}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {showResults && results.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            style={{
              position: 'absolute',
              top: '100%',
              left: 0,
              right: 0,
              marginTop: '8px',
              background: 'rgba(20, 20, 20, 0.95)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '12px',
              overflow: 'hidden',
              maxHeight: '400px',
              overflowY: 'auto',
              zIndex: 1000,
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4)'
            }}
          >
            {results.map((result, index) => (
              <div
                key={index}
                onClick={() => handleSelect(result)}
                style={{
                  display: 'flex',
                  gap: '12px',
                  padding: '12px',
                  cursor: 'pointer',
                  transition: 'background 0.2s ease',
                  borderBottom: index < results.length - 1 ? '1px solid rgba(255, 255, 255, 0.05)' : 'none'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'transparent'
                }}
              >
                {result.poster && (
                  <img
                    src={result.poster}
                    alt={result.title}
                    style={{
                      width: '50px',
                      height: '75px',
                      objectFit: 'cover',
                      borderRadius: '6px',
                      flexShrink: 0
                    }}
                  />
                )}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{
                    fontSize: '14px',
                    fontWeight: '500',
                    marginBottom: '4px',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap'
                  }}>
                    {result.title}
                  </div>
                  <div style={{
                    fontSize: '12px',
                    color: 'rgba(255, 255, 255, 0.5)'
                  }}>
                    {result.type === 'movie' ? 'Movie' : 'TV Show'}
                    {result.year && ` • ${result.year}`}
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {loading && showResults && (
        <div style={{
          position: 'absolute',
          top: '100%',
          left: 0,
          right: 0,
          marginTop: '8px',
          padding: '20px',
          background: 'rgba(20, 20, 20, 0.95)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          borderRadius: '12px',
          textAlign: 'center',
          fontSize: '14px',
          color: 'rgba(255, 255, 255, 0.6)'
        }}>
          Searching...
        </div>
      )}
    </div>
  )
}
