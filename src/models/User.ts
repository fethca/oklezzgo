import { IFilters } from '../types.js'

export interface IUser {
  name: string
  preferences: Partial<IFilters>
  watched: Record<string, string>
  senscritique?: string[]
}

export interface IWatcher {
  id: string
  name: string
  source: 'user' | 'senscritique'
}
