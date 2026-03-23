import { useState, useEffect } from 'react'
import type { ChecklistItem } from '@/types/checklist'
import { loadChecklistConfig } from '@/services/configLoader'
import { ChecklistRenderer } from './ChecklistRenderer'
import { Spinner } from '@/components/ui/spinner'
import { ListChecks } from 'lucide-react'

export function Checklist() {
  const [items, setItems] = useState<ChecklistItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function loadConfig() {
      try {
        const config = await loadChecklistConfig()
        setItems(config)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load checklist')
      } finally {
        setLoading(false)
      }
    }
    
    loadConfig()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Spinner className="w-6 h-6 text-muted-foreground" />
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background p-4">
        <div className="text-center">
          <p className="text-muted-foreground mb-2">Something went wrong</p>
          <p className="text-sm text-muted-foreground/70">{error}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-lg mx-auto px-4 pt-12 pb-8 sm:pt-16 sm:pb-12">
        <header className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <ListChecks className="w-6 h-6 text-foreground" />
            <h1 className="text-2xl font-semibold text-foreground tracking-tight">
              Checklist
            </h1>
          </div>
          <p className="text-muted-foreground text-sm">
            Completa las tareas antes de entregar
          </p>
        </header>
        
        <main className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm">
          <ChecklistRenderer items={items} />
        </main>
      </div>
    </div>
  )
}
