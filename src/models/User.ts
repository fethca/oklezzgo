import { IFilters } from '../types.js'

export interface IUser {
  name: string
  preferences: Partial<IFilters>
  watched: Record<string, Watch>
  senscritique?: string[]
}

export type Watch = { date: string | null; by?: string }

export type Watcher = { name: string; accounts: string[] }
