import { FormControl, InputLabel, MenuItem, Select, SelectChangeEvent } from '@mui/material'
import { useQuery } from '@tanstack/react-query'
import { Dispatch, SetStateAction, memo } from 'react'
import { getWatchers } from '../../services/session.js'
import { IFilters } from '../../types.js'

type IWatchersSelectProps = {
  filters: IFilters
  setFilters: Dispatch<SetStateAction<IFilters>>
}

const WatchersSelect = memo(({ filters, setFilters }: IWatchersSelectProps): JSX.Element => {
  const { data: watchers = [] } = useQuery({ queryKey: ['watchers'], queryFn: getWatchers })

  const handleChange = (event: SelectChangeEvent<string[]>) => {
    const { value } = event.target
    setFilters({ ...filters, watchedBy: typeof value === 'string' ? value.split(',') : value })
  }

  const names = (selected: string[]) => (selected.length ? selected.join(', ') : 'Tous')

  return (
    <div className="filter">
      <FormControl sx={{ minWidth: 150 }} disabled={filters.hideWatchedWithin === '0'}>
        <InputLabel shrink>Vu par</InputLabel>
        <Select
          multiple
          displayEmpty
          label="Vu par"
          value={filters.watchedBy}
          onChange={handleChange}
          renderValue={names}
          inputProps={{ id: 'select-watchedBy' }}
        >
          {watchers.map((name) => (
            <MenuItem key={name} value={name}>
              {name}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </div>
  )
})

WatchersSelect.displayName = 'WatchersSelect'
export { WatchersSelect }
