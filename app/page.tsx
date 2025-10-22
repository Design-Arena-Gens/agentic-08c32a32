'use client'

import { useState, useEffect } from 'react'
import Sidebar from './components/Sidebar'
import MainContent from './components/MainContent'
import EditPanel from './components/EditPanel'
import { WatchlistItem, CategoryType, FilterType } from './types'

const initialItems: WatchlistItem[] = [
  {
    id: '1',
    title: 'The Shawshank Redemption',
    poster: 'https://m.media-amazon.com/images/M/MV5BMDAyY2FhYjctNDc5OS00MDNlLTgxODQtMzg3ZjJjNjc4NTc1XkEyXkFqcGc@._V1_SX300.jpg',
    type: 'movie',
    category: 'watched',
    score: 10,
    notes: 'Masterpiece. One of the greatest films ever made.'
  },
  {
    id: '2',
    title: 'Breaking Bad',
    poster: 'https://m.media-amazon.com/images/M/MV5BYjBmZjZiZjItM2E3YS00ZTJlLWI0NDctZTRkODFlMjM2MmQ3XkEyXkFqcGc@._V1_SX300.jpg',
    type: 'tv',
    category: 'watched',
    score: 9,
    notes: 'Perfect TV series from start to finish.'
  },
  {
    id: '3',
    title: 'Inception',
    poster: 'https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_SX300.jpg',
    type: 'movie',
    category: 'watched',
    score: 9,
    notes: 'Mind-bending masterpiece.'
  },
  {
    id: '4',
    title: 'Stranger Things',
    poster: 'https://m.media-amazon.com/images/M/MV5BN2ZmYjg1YmItNWQ4OC00YWM0LWE0ZDktYThjOTZiZjhhN2Q2XkEyXkFqcGc@._V1_SX300.jpg',
    type: 'tv',
    category: 'currently-watching',
    score: 8,
    notes: 'Season 4 is intense!'
  },
  {
    id: '5',
    title: 'The Last of Us',
    poster: 'https://m.media-amazon.com/images/M/MV5BZGUzYTI3NzUtZDI0Yy00MGJkLTk4MWUtNmJjMWM2MWQzNDI3XkEyXkFqcGc@._V1_SX300.jpg',
    type: 'tv',
    category: 'currently-watching',
    score: 9,
    notes: 'Waiting for season 2.'
  },
  {
    id: '6',
    title: 'Dune: Part Two',
    poster: 'https://m.media-amazon.com/images/M/MV5BN2QyZGU4ZDctOWMzMy00NTc5LThlOGQtODhmNDI1NmY5YzAwXkEyXkFqcGc@._V1_SX300.jpg',
    type: 'movie',
    category: 'currently-watching',
    score: 0,
    notes: ''
  },
  {
    id: '7',
    title: 'Oppenheimer',
    poster: 'https://m.media-amazon.com/images/M/MV5BN2JkMDc5MGQtZjg3YS00NmFiLWIyZmQtZTJmNTM5MjVmYTQ4XkEyXkFqcGc@._V1_SX300.jpg',
    type: 'movie',
    category: 'planning-to-watch',
    score: 0,
    notes: ''
  },
  {
    id: '8',
    title: 'The Bear',
    poster: 'https://m.media-amazon.com/images/M/MV5BYWY5ZjFjNTgtZjMzNC00ZTUyLThlNGMtNTY5ZjY2ODRiMzQxXkEyXkFqcGc@._V1_SX300.jpg',
    type: 'tv',
    category: 'planning-to-watch',
    score: 0,
    notes: ''
  },
  {
    id: '9',
    title: 'Avatar: The Way of Water',
    poster: 'https://m.media-amazon.com/images/M/MV5BYjhiNjBlODctY2ZiOC00YjVlLWFlNzAtNTVhNzM1YjI1NzMxXkEyXkFqcGc@._V1_SX300.jpg',
    type: 'movie',
    category: 'planning-to-watch',
    score: 0,
    notes: ''
  },
  {
    id: '10',
    title: 'House of the Dragon',
    poster: 'https://m.media-amazon.com/images/M/MV5BOGY5Y2E1YzgtOWQ3Yi00YzBhLTg0MDMtZTljMTI2ZDNiNmJiXkEyXkFqcGc@._V1_SX300.jpg',
    type: 'tv',
    category: 'planning-to-watch',
    score: 0,
    notes: ''
  },
  {
    id: '11',
    title: 'The Rings of Power',
    poster: 'https://m.media-amazon.com/images/M/MV5BNTg3NjcxYzgtYjljNC00Y2I2LWE3YmMtOTliZTkwYTE1MmZiXkEyXkFqcGc@._V1_SX300.jpg',
    type: 'tv',
    category: 'dropped',
    score: 4,
    notes: 'Too slow for me.'
  },
  {
    id: '12',
    title: 'Eternals',
    poster: 'https://m.media-amazon.com/images/M/MV5BMTExZmVjY2ItYTAzYi00MDdlLWFlOWItNTJhMDRjMzQ5ZGY0XkEyXkFqcGc@._V1_SX300.jpg',
    type: 'movie',
    category: 'dropped',
    score: 5,
    notes: 'Did not connect with it.'
  }
]

export default function Home() {
  const [items, setItems] = useState<WatchlistItem[]>(initialItems)
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [editingItem, setEditingItem] = useState<WatchlistItem | null>(null)
  const [filter, setFilter] = useState<FilterType>('all')

  useEffect(() => {
    const saved = localStorage.getItem('watchlist-items')
    if (saved) {
      try {
        setItems(JSON.parse(saved))
      } catch (e) {
        console.error('Failed to load saved items')
      }
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('watchlist-items', JSON.stringify(items))
  }, [items])

  const addItem = (item: WatchlistItem) => {
    setItems([...items, item])
  }

  const updateItem = (updatedItem: WatchlistItem) => {
    setItems(items.map(item => item.id === updatedItem.id ? updatedItem : item))
    setEditingItem(null)
  }

  const deleteItem = (id: string) => {
    setItems(items.filter(item => item.id !== id))
    setEditingItem(null)
  }

  const moveItem = (id: string, newCategory: CategoryType) => {
    setItems(items.map(item =>
      item.id === id ? { ...item, category: newCategory } : item
    ))
  }

  const exportData = () => {
    const dataStr = JSON.stringify(items, null, 2)
    const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr)
    const exportFileDefaultName = `watchlist-${new Date().toISOString().split('T')[0]}.json`
    const linkElement = document.createElement('a')
    linkElement.setAttribute('href', dataUri)
    linkElement.setAttribute('download', exportFileDefaultName)
    linkElement.click()
  }

  const importData = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        try {
          const imported = JSON.parse(e.target?.result as string)
          setItems(imported)
        } catch (error) {
          alert('Invalid file format')
        }
      }
      reader.readAsText(file)
    }
  }

  return (
    <div style={{
      display: 'flex',
      height: '100vh',
      overflow: 'hidden',
      position: 'relative'
    }}>
      <Sidebar
        isOpen={sidebarOpen}
        onToggle={() => setSidebarOpen(!sidebarOpen)}
        onAddItem={addItem}
        onExport={exportData}
        onImport={importData}
        filter={filter}
        onFilterChange={setFilter}
      />
      <MainContent
        items={items}
        filter={filter}
        onItemClick={setEditingItem}
        onMoveItem={moveItem}
        sidebarOpen={sidebarOpen}
      />
      {editingItem && (
        <EditPanel
          item={editingItem}
          onUpdate={updateItem}
          onDelete={deleteItem}
          onClose={() => setEditingItem(null)}
        />
      )}
    </div>
  )
}
