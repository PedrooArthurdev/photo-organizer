'use client'
import { useRouter } from 'next/navigation'
import { Search } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { getMockUser } from '@/lib/mock-auth'

interface TopBarProps {
  title: string
}

export default function TopBar({ title }: TopBarProps) {
  const router = useRouter()
  const user = getMockUser()
  const initials = user?.email?.[0]?.toUpperCase() ?? 'U'

  function handleSearch(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const q = (e.currentTarget.elements.namedItem('q') as HTMLInputElement).value
    if (q.trim()) router.push(`/search?q=${encodeURIComponent(q.trim())}`)
  }

  return (
    <header className="h-14 border-b border-border flex items-center px-4 gap-4 bg-background">
      <h1 className="text-lg font-semibold flex-shrink-0">{title}</h1>
      <form onSubmit={handleSearch} className="flex-1 max-w-md">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input name="q" placeholder="Buscar fotos, tags, lugares..." className="pl-9 bg-secondary border-0" />
        </div>
      </form>
      <Avatar className="w-8 h-8 flex-shrink-0">
        <AvatarFallback className="text-xs bg-primary text-primary-foreground">{initials}</AvatarFallback>
      </Avatar>
    </header>
  )
}
