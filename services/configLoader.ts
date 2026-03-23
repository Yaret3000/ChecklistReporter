import yaml from 'js-yaml'
import type { ChecklistConfig, ChecklistItem } from '@/types/checklist'

export async function loadChecklistConfig(): Promise<ChecklistItem[]> {
  try {
    const response = await fetch('./config/checklist.yaml')
    
    if (!response.ok) {
      throw new Error(`Failed to load config: ${response.statusText}`)
    }
    
    const yamlText = await response.text()
    const config = yaml.load(yamlText) as ChecklistConfig
    
    if (!config || !config.checklist || !Array.isArray(config.checklist)) {
      throw new Error('Invalid configuration format')
    }
    
    return config.checklist
  } catch (error) {
    console.error('Error loading checklist config:', error)
    throw error
  }
}
