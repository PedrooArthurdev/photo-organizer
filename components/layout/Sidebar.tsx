'use client'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import type { ComponentType } from 'react'
import { Images, BookImage, Search, LogOut } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { mockSignOut } from '@/lib/mock-auth'
import { toast } from 'sonner'

interface NavItem {
  href: string
  label: string
  icon: ComponentType<{ className?: string }>
}

const NAV_ITEMS: NavItem[] = [
  { href: '/gallery', label: 'Galeria', icon: Images },
  { href: '/albums', label: 'Álbuns', icon: BookImage },
  { href: '/search', label: 'Busca', icon: Search },
]

export default function Sidebar() {
  const pathname = usePathname()
  const router = useRouter()

  function handleSignOut() {
    mockSignOut()
    toast.success('Até logo!')
    router.push('/login')
  }

  return (
    <TooltipProvider delay={0}>
      <aside className="fixed left-0 top-0 h-full w-16 bg-card border-r border-border flex flex-col items-center py-4 gap-2 z-50">
        <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center mb-4">
          <Images className="w-5 h-5 text-primary-foreground" />
        </div>

        <nav className="flex-1 flex flex-col gap-1">
          {NAV_ITEMS.map(({ href, label, icon: Icon }) => (
            <Tooltip key={href}>
              <TooltipTrigger
                render={
                  <Link
                    href={href}
                    className={cn(
                      'w-10 h-10 rounded-lg flex items-center justify-center transition-colors',
                      pathname.startsWith(href)
                        ? 'bg-primary text-primary-foreground'
                        : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
                    )}
                  />
                }
              >
                <Icon className="w-5 h-5" />
              </TooltipTrigger>
              <TooltipContent side="right">{label}</TooltipContent>
            </Tooltip>
          ))}
        </nav>

        <Tooltip>
          <TooltipTrigger
            onClick={handleSignOut}
            className="w-10 h-10 rounded-lg flex items-center justify-center text-muted-foreground hover:bg-destructive/20 hover:text-destructive transition-colors"
          >
            <LogOut className="w-5 h-5" />
          </TooltipTrigger>
          <TooltipContent side="right">Sair</TooltipContent>
        </Tooltip>
      </aside>
    </TooltipProvider>
  )
}
