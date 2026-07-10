// types/index.ts
export type ViewMode = 'grid' | 'masonry' | 'timeline'

export interface Photo {
  id: string
  user_id: string
  storage_path: string
  thumbnail_path: string
  filename: string
  size_bytes: number
  width: number
  height: number
  taken_at: string       // ISO string
  created_at: string
  ai_description: string | null
  ai_location_type: string | null
  ai_processed_at: string | null
  tags: Tag[]
  albums: Album[]
  people: DetectedPerson[]
}

export interface Album {
  id: string
  user_id: string
  name: string
  cover_photo_id: string | null
  cover_photo?: Photo
  created_at: string
  photo_count?: number
}

export interface Tag {
  id: string
  user_id: string
  name: string
}

export interface DetectedPerson {
  id: string
  user_id: string
  label: string
  thumbnail_path: string
}

export interface User {
  id: string
  email: string
}

export interface UploadItem {
  file: File
  progress: number
  status: 'pending' | 'uploading' | 'done' | 'error'
  error?: string
  preview?: string
}

export interface SearchFilters {
  query: string
  tags: string[]
  albumId: string | null
  personId: string | null
  locationTypes: string[]
  dateFrom: string | null
  dateTo: string | null
  sortBy: 'newest' | 'oldest' | 'name'
}
