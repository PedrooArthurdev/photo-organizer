// lib/mock-data.ts
import type { Photo, Album, Tag, DetectedPerson } from '@/types'

export const MOCK_TAGS: Tag[] = [
  { id: 't1', user_id: 'u1', name: 'viagem' },
  { id: 't2', user_id: 'u1', name: 'família' },
  { id: 't3', user_id: 'u1', name: 'natureza' },
  { id: 't4', user_id: 'u1', name: 'cidade' },
  { id: 't5', user_id: 'u1', name: 'comida' },
  { id: 't6', user_id: 'u1', name: 'pets' },
]

export const MOCK_PEOPLE: DetectedPerson[] = [
  { id: 'p1', user_id: 'u1', label: 'Pessoa A', thumbnail_path: 'https://i.pravatar.cc/80?img=1' },
  { id: 'p2', user_id: 'u1', label: 'Pessoa B', thumbnail_path: 'https://i.pravatar.cc/80?img=2' },
  { id: 'p3', user_id: 'u1', label: 'Pessoa C', thumbnail_path: 'https://i.pravatar.cc/80?img=3' },
]

export const MOCK_PHOTOS: Photo[] = Array.from({ length: 24 }, (_, i) => {
  const id = `photo-${i + 1}`
  const width = [800, 1200, 900, 1000, 800, 1100][i % 6]
  const height = [600, 800, 1200, 700, 900, 600][i % 6]
  const months = ['2024-01', '2024-02', '2024-03', '2024-06', '2024-09', '2025-01', '2025-03', '2025-06']
  const locationTypes = ['beach', 'mountain', 'urban', 'indoor', 'forest', 'restaurant']
  const descriptions = [
    'Paisagem deslumbrante ao pôr do sol com tons de laranja e rosa',
    'Grupo de pessoas caminhando em uma trilha entre árvores altas',
    'Vista aérea de uma cidade movimentada à noite com luzes coloridas',
    'Praia deserta com água azul-turquesa e areia branca',
    'Momento de descontração em uma refeição em família',
    'Animal de estimação dormindo em um sofá aconchegante',
  ]

  return {
    id,
    user_id: 'u1',
    storage_path: `https://picsum.photos/seed/${id}/${width}/${height}`,
    thumbnail_path: `https://picsum.photos/seed/${id}/400/300`,
    filename: `foto-${String(i + 1).padStart(3, '0')}.jpg`,
    size_bytes: Math.floor(Math.random() * 8_000_000) + 500_000,
    width,
    height,
    taken_at: `${months[i % months.length]}-${String((i % 28) + 1).padStart(2, '0')}T10:00:00Z`,
    created_at: new Date(Date.now() - i * 86_400_000).toISOString(),
    ai_description: descriptions[i % descriptions.length],
    ai_location_type: locationTypes[i % locationTypes.length],
    ai_processed_at: new Date().toISOString(),
    tags: i % 3 === 0 ? [MOCK_TAGS[i % MOCK_TAGS.length]] : i % 2 === 0 ? [MOCK_TAGS[i % MOCK_TAGS.length], MOCK_TAGS[(i + 1) % MOCK_TAGS.length]] : [],
    albums: [],
    people: i % 4 === 0 ? [MOCK_PEOPLE[i % MOCK_PEOPLE.length]] : [],
  }
})

export const MOCK_ALBUMS: Album[] = [
  {
    id: 'a1',
    user_id: 'u1',
    name: 'Férias 2024',
    cover_photo_id: 'photo-1',
    cover_photo: MOCK_PHOTOS[0],
    created_at: '2024-01-01T00:00:00Z',
    photo_count: 8,
  },
  {
    id: 'a2',
    user_id: 'u1',
    name: 'Família',
    cover_photo_id: 'photo-5',
    cover_photo: MOCK_PHOTOS[4],
    created_at: '2024-03-15T00:00:00Z',
    photo_count: 6,
  },
  {
    id: 'a3',
    user_id: 'u1',
    name: 'Natureza',
    cover_photo_id: 'photo-3',
    cover_photo: MOCK_PHOTOS[2],
    created_at: '2024-06-20T00:00:00Z',
    photo_count: 10,
  },
]

// Associar fotos aos álbuns nos dados mockados
MOCK_PHOTOS.forEach((photo, i) => {
  if (i < 8) photo.albums = [MOCK_ALBUMS[0]]
  else if (i < 14) photo.albums = [MOCK_ALBUMS[1]]
  else if (i < 24) photo.albums = [MOCK_ALBUMS[2]]
})
