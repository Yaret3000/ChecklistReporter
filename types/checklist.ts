export type ChecklistItemType = 'checkbox' | 'textfield' | 'textarea'

export interface ChecklistItem {
  label: string
  type: ChecklistItemType
  placeholder?: string
}

export interface ChecklistConfig {
  checklist: ChecklistItem[]
}

export interface ChecklistState {
  [key: string]: boolean | string
}
