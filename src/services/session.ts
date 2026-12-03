import axios from 'axios'
import { apiUrl } from '../constants.js'
import { IUser, IWatcher } from '../models/User.js'
import { IFilters } from '../types.js'

export async function getSession(): Promise<IUser> {
  const { data } = await axios.get(`${apiUrl}/me`)
  return data.user
}

export async function savePreferences(preferences: IFilters): Promise<void> {
  await axios.put(`${apiUrl}/me/preferences`, { preferences })
}

export async function saveSensCritique(usernames: string[]): Promise<void> {
  await axios.put(`${apiUrl}/me/senscritique`, { usernames })
}

export async function getWatchers(): Promise<IWatcher[]> {
  const { data } = await axios.get(`${apiUrl}/watchers`)
  return data.watchers
}

export async function markWatched(id: number, date?: string): Promise<void> {
  await axios.put(`${apiUrl}/movies/${id}/watched`, { date })
}

export async function unmarkWatched(id: number): Promise<void> {
  await axios.delete(`${apiUrl}/movies/${id}/watched`)
}
