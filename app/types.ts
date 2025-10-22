export type CategoryType = 'watched' | 'currently-watching' | 'planning-to-watch' | 'dropped'
export type FilterType = 'all' | 'movie' | 'tv'

export interface WatchlistItem {
  id: string
  title: string
  poster: string
  type: 'movie' | 'tv'
  category: CategoryType
  score: number
  notes: string
}

export interface SearchResult {
  title: string
  poster: string
  type: 'movie' | 'tv'
  year?: string
}
