'use client'

import { useState, useCallback } from 'react'
import type { ChecklistItem, ChecklistState } from '@/types/checklist'
import { CheckboxItem } from './CheckboxItem'
import { TextFieldItem } from './TextFieldItem'
import { TextareaItem } from './TextareaItem'
import { Button } from '@/components/ui/button'
import { toast } from '@/hooks/use-toast'
import { CheckCircle, Share } from 'lucide-react'

interface ChecklistRendererProps {
  items: ChecklistItem[]
}

const componentMap = {
  checkbox: CheckboxItem,
  textfield: TextFieldItem,
  textarea: TextareaItem,
} as const

export function ChecklistRenderer({ items }: ChecklistRendererProps) {
  const [state, setState] = useState<ChecklistState>(() => {
    const initialState: ChecklistState = {}
    items.forEach((item, index) => {
      const key = `item-${index}`
      initialState[key] = item.type === 'checkbox' ? false : ''
    })
    return initialState
  })

  const handleChange = useCallback((key: string, value: boolean | string) => {
    setState((prev) => ({
      ...prev,
      [key]: value,
    }))
  }, [])

  const handleShare = useCallback(async () => {
    const data = items.map((item, index) => {
      const key = `item-${index}`;
      const value = state[key];
      if (item.type === 'checkbox') {
        return `${item.label}: ${value ? '✅' : '❌'}`;
      } else {
        return `${item.label}: ${value || '[Vacío]'}`;
      }
    });
    const today = new Date();
    const dateStr = `${today.getDate().toString().padStart(2, '0')}/${(today.getMonth() + 1).toString().padStart(2, '0')}/${today.getFullYear()}`;
    const message = `*Reporte audio y video - ${dateStr}*\n\n` + data.join('\n');
    try {
      await navigator.clipboard.writeText(message);
      toast({ title: 'Reporte copiado ✅' })
    } catch (err) {
      console.error('Reporte no generado:', err);
      toast({
        title: 'Error al copiar el reporte',
        variant: 'destructive',
      })
    }
  }, [items, state])

  const completedCount = items.filter((item, index) => {
    if (item.type === 'checkbox') {
      return state[`item-${index}`] === true
    }
    return false
  }).length

  const totalCheckboxes = items.filter((item) => item.type === 'checkbox').length

  return (
    <div className="w-full max-w-lg mx-auto pt-4.5 pb-4.5">
      {totalCheckboxes > 0 && (
        <div className="mb-6 px-4">
          <div className="flex items-center justify-between text-sm text-muted-foreground mb-2">
            <span>Progreso</span>
            <span>{completedCount} of {totalCheckboxes}</span>
          </div>
          <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
            <div 
              className="h-full bg-foreground rounded-full transition-all duration-300 ease-out"
              style={{ width: `${totalCheckboxes > 0 ? (completedCount / totalCheckboxes) * 100 : 0}%` }}
            />
          </div>
        </div>
      )}
      
      <div className="divide-y divide-border/50">
        {items.map((item, index) => {
          const key = `item-${index}`
          
          if (item.type === 'checkbox') {
            return (
              <CheckboxItem
                key={key}
                label={item.label}
                checked={state[key] as boolean}
                onChange={(checked) => handleChange(key, checked)}
              />
            )
          }
          
          if (item.type === 'textfield') {
            return (
              <TextFieldItem
                key={key}
                label={item.label}
                value={state[key] as string}
                placeholder={item.placeholder}
                onChange={(value) => handleChange(key, value)}
              />
            )
          }
          
          if (item.type === 'textarea') {
            return (
              <TextareaItem
                key={key}
                label={item.label}
                value={state[key] as string}
                placeholder={item.placeholder}
                onChange={(value) => handleChange(key, value)}
              />
            )
          }
          
          return null
        })}
      </div>
      
      <div className="mt-6 px-4">
        <Button className="w-full" onClick={handleShare}>
          <Share className="w-4 h-4" />
          Compartir
        </Button>
      </div>
    </div>
  )
}
