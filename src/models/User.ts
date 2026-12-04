import { IFilters } from '../types.js'

export interface IUser {
  name: string
  preferences: Partial<IFilters>
  watched: Record<string, string>
  senscritique?: string[]
}

export type Watcher = { name: string; accounts: string[] }
