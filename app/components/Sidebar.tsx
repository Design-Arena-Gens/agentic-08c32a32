'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SearchBar from './SearchBar'
import { WatchlistItem, FilterType } from '../types'

interface SidebarProps {
  isOpen: boolean
  onToggle: () => void
  onAddItem: (item: WatchlistItem) => void
  onExport: () => void
  onImport: (event: React.ChangeEvent<HTMLInputElement>) => void
  filter: FilterType
  onFilterChange: (filter: FilterType) => void
}

export default function Sidebar({
  isOpen,
  onToggle,
  onAddItem,
  onExport,
  onImport,
  filter,
  onFilterChange
}: SidebarProps) {
  return (
    <>
      <motion.button
        onClick={onToggle}
        style={{
          position: 'fixed',
          left: isOpen ? '330px' : '20px',
          top: '20px',
          zIndex: 1001,
          background: 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          borderRadius: '8px',
          width: '40px',
          height: '40px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          color: '#fff',
          fontSize: '20px',
          transition: 'all 0.3s ease'
        }}
        whileHover={{ scale: 1.05, background: 'rgba(255, 255, 255, 0.15)' }}
        whileTap={{ scale: 0.95 }}
        animate={{ left: isOpen ? '330px' : '20px' }}
      >
        {isOpen ? '←' : '→'}
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: -350 }}
            animate={{ x: 0 }}
            exit={{ x: -350 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            style={{
              width: '350px',
              height: '100vh',
              background: 'rgba(255, 255, 255, 0.05)',
              backdropFilter: 'blur(20px)',
              borderRight: '1px solid rgba(255, 255, 255, 0.1)',
              padding: '80px 20px 20px 20px',
              display: 'flex',
              flexDirection: 'column',
              gap: '20px',
              overflowY: 'auto',
              position: 'fixed',
              left: 0,
              top: 0,
              zIndex: 1000
            }}
          >
            <div>
              <h1 style={{
                fontSize: '24px',
                fontWeight: '600',
                marginBottom: '8px',
                letterSpacing: '-0.5px'
              }}>
                Watchlist
              </h1>
              <p style={{
                fontSize: '14px',
                color: 'rgba(255, 255, 255, 0.6)',
                marginBottom: '20px'
              }}>
                Organize your entertainment
              </p>
            </div>

            <SearchBar onAddItem={onAddItem} />

            <div>
              <h3 style={{
                fontSize: '14px',
                fontWeight: '500',
                marginBottom: '12px',
                color: 'rgba(255, 255, 255, 0.7)',
                textTransform: 'uppercase',
                letterSpacing: '1px'
              }}>
                Filter
              </h3>
              <div style={{
                display: 'flex',
                gap: '8px'
              }}>
                {(['all', 'movie', 'tv'] as FilterType[]).map((f) => (
                  <button
                    key={f}
                    onClick={() => onFilterChange(f)}
                    style={{
                      flex: 1,
                      padding: '10px',
                      background: filter === f
                        ? 'rgba(255, 255, 255, 0.2)'
                        : 'rgba(255, 255, 255, 0.05)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      borderRadius: '8px',
                      color: '#fff',
                      fontSize: '13px',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                      textTransform: 'capitalize'
                    }}
                    onMouseEnter={(e) => {
                      if (filter !== f) {
                        e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)'
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (filter !== f) {
                        e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)'
                      }
                    }}
                  >
                    {f === 'tv' ? 'TV Shows' : f === 'movie' ? 'Movies' : 'All'}
                  </button>
                ))}
              </div>
            </div>

            <div style={{
              marginTop: 'auto',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px'
            }}>
              <button
                onClick={onExport}
                style={{
                  padding: '12px',
                  background: 'rgba(255, 255, 255, 0.1)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  borderRadius: '8px',
                  color: '#fff',
                  fontSize: '14px',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  fontWeight: '500'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.15)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)'
                }}
              >
                Export List
              </button>

              <label
                style={{
                  padding: '12px',
                  background: 'rgba(255, 255, 255, 0.1)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  borderRadius: '8px',
                  color: '#fff',
                  fontSize: '14px',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  fontWeight: '500',
                  textAlign: 'center',
                  display: 'block'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.15)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)'
                }}
              >
                Import List
                <input
                  type="file"
                  accept=".json"
                  onChange={onImport}
                  style={{ display: 'none' }}
                />
              </label>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
