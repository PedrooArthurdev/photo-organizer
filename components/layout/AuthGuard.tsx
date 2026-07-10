'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { getMockUser } from '@/lib/mock-auth'

export default function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if (!getMockUser()) {
      router.replace('/login')
    } else {
      setReady(true)
    }
  }, [router])

  if (!ready) return null
  return <>{children}</>
}
