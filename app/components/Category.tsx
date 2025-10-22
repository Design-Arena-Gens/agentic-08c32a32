'use client'

import { useDroppable } from '@dnd-kit/core'
import { motion } from 'framer-motion'
import ItemCard from './ItemCard'
import { WatchlistItem, CategoryType, FilterType } from '../types'

interface CategoryProps {
  id: CategoryType
  title: string
  items: WatchlistItem[]
  onItemClick: (item: WatchlistItem) => void
  filter: FilterType
  onFilterChange: (filter: FilterType) => void
}

export default function Category({
  id,
  title,
  items,
  onItemClick,
  filter,
  onFilterChange
}: CategoryProps) {
  const { setNodeRef, isOver } = useDroppable({ id })

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      style={{
        background: isOver
          ? 'rgba(255, 255, 255, 0.08)'
          : 'rgba(255, 255, 255, 0.03)',
        backdropFilter: 'blur(20px)',
        border: `1px solid ${isOver ? 'rgba(255, 255, 255, 0.3)' : 'rgba(255, 255, 255, 0.1)'}`,
        borderRadius: '16px',
        padding: '24px',
        minHeight: '400px',
        display: 'flex',
        flexDirection: 'column',
        transition: 'all 0.3s ease'
      }}
    >
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '20px',
        flexWrap: 'wrap',
        gap: '12px'
      }}>
        <h2 style={{
          fontSize: '20px',
          fontWeight: '600',
          letterSpacing: '-0.5px'
        }}>
          {title}
        </h2>

        <div style={{
          display: 'flex',
          gap: '6px'
        }}>
          {(['all', 'movie', 'tv'] as FilterType[]).map((f) => (
            <button
              key={f}
              onClick={() => onFilterChange(f)}
              style={{
                padding: '6px 12px',
                background: filter === f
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
              {f === 'tv' ? 'TV' : f === 'movie' ? 'Movies' : 'All'}
            </button>
          ))}
        </div>
      </div>

      <div
        ref={setNodeRef}
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))',
          gap: '16px',
          flex: 1
        }}
      >
        {items.map((item) => (
          <ItemCard
            key={item.id}
            item={item}
            onClick={() => onItemClick(item)}
          />
        ))}
      </div>

      {items.length === 0 && (
        <div style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'rgba(255, 255, 255, 0.3)',
          fontSize: '14px',
          textAlign: 'center',
          padding: '40px 20px'
        }}>
          Drag items here
        </div>
      )}
    </motion.div>
  )
}
