import { IMovie } from '@fethcat/shared/types'
import { memo, useEffect, useRef, useState } from 'react'
import { defaultFilters } from '../../constants.js'
import { useSession } from '../../contexts/SessionContext.js'
import { savePreferences } from '../../services/session.js'
import { IFilters, filterSchema } from '../../types.js'
import { Filters } from '../components/Filters.js'
import { Movies } from './Movies.js'

function initFilters(preferences: unknown): IFilters {
  const { data } = filterSchema.partial().safeParse(preferences)
  return { ...defaultFilters, ...data }
}

const Catalog = memo((): JSX.Element => {
  const { preferences } = useSession()
  const [filters, setFilters] = useState<IFilters>(() => initFilters(preferences))
  const [moviesSelected, setMoviesSelected] = useState<IMovie[]>([])
  const savedFiltersRef = useRef(filters)

  useEffect(() => {
    if (filters === savedFiltersRef.current) return
    savedFiltersRef.current = filters
    void savePreferences(filters)
  }, [filters])

  return (
    <div className="catalog">
      <Filters
        filters={filters}
        setFilters={setFilters}
        moviesSelected={moviesSelected}
        setMoviesSelected={setMoviesSelected}
      ></Filters>
      <Movies
        filters={filters}
        setFilters={setFilters}
        moviesSelected={moviesSelected}
        setMoviesSelected={setMoviesSelected}
      ></Movies>
    </div>
  )
})

Catalog.displayName = 'Catalog'
export { Catalog }
