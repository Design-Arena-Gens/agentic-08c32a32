'use client'

import { useState } from 'react'
import { DndContext, DragEndEvent, DragOverlay, useSensor, useSensors, PointerSensor } from '@dnd-kit/core'
import Category from './Category'
import ItemCard from './ItemCard'
import { WatchlistItem, CategoryType, FilterType } from '../types'

interface MainContentProps {
  items: WatchlistItem[]
  filter: FilterType
  onItemClick: (item: WatchlistItem) => void
  onMoveItem: (id: string, category: CategoryType) => void
  sidebarOpen: boolean
}

const categories: { id: CategoryType; title: string }[] = [
  { id: 'currently-watching', title: 'Currently Watching' },
  { id: 'planning-to-watch', title: 'Planning to Watch' },
  { id: 'watched', title: 'Watched' },
  { id: 'dropped', title: 'Dropped' }
]

export default function MainContent({
  items,
  filter,
  onItemClick,
  onMoveItem,
  sidebarOpen
}: MainContentProps) {
  const [activeId, setActiveId] = useState<string | null>(null)
  const [categoryFilter, setCategoryFilter] = useState<Record<CategoryType, FilterType>>({
    'watched': 'all',
    'currently-watching': 'all',
    'planning-to-watch': 'all',
    'dropped': 'all'
  })

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  )

  const handleDragStart = (event: any) => {
    setActiveId(event.active.id)
  }

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event

    if (over && active.id !== over.id) {
      const overId = over.id as string
      if (['watched', 'currently-watching', 'planning-to-watch', 'dropped'].includes(overId)) {
        onMoveItem(active.id as string, overId as CategoryType)
      }
    }

    setActiveId(null)
  }

  const getFilteredItems = (category: CategoryType) => {
    const categoryItems = items.filter(item => item.category === category)
    const localFilter = categoryFilter[category]

    if (localFilter === 'all') {
      return categoryItems
    }
    return categoryItems.filter(item => item.type === localFilter)
  }

  const activeItem = items.find(item => item.id === activeId)

  return (
    <DndContext
      sensors={sensors}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div style={{
        flex: 1,
        padding: '40px',
        overflowY: 'auto',
        marginLeft: sidebarOpen ? '350px' : '0',
        transition: 'margin-left 0.3s ease'
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: '30px',
          maxWidth: '1800px',
          margin: '0 auto'
        }}>
          {categories.map(category => (
            <Category
              key={category.id}
              id={category.id}
              title={category.title}
              items={getFilteredItems(category.id)}
              onItemClick={onItemClick}
              filter={categoryFilter[category.id]}
              onFilterChange={(f) => setCategoryFilter(prev => ({
                ...prev,
                [category.id]: f
              }))}
            />
          ))}
        </div>
      </div>

      <DragOverlay>
        {activeItem ? (
          <div style={{ opacity: 0.8, cursor: 'grabbing' }}>
            <ItemCard item={activeItem} onClick={() => {}} isDragging />
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  )
}
