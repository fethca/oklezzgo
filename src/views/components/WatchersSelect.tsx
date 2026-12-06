import { FormControl, InputLabel, ListItemText, MenuItem, Select, SelectChangeEvent } from '@mui/material'
import { useQuery } from '@tanstack/react-query'
import { Dispatch, SetStateAction, memo } from 'react'
import { defaultWatched } from '../../constants.js'
import { getWatchers } from '../../services/session.js'
import { IFilters } from '../../types.js'

const scPrefix = 'sc:'

type WatchersSelectProps = {
  filters: IFilters
  setFilters: Dispatch<SetStateAction<IFilters>>
}

const WatchersSelect = memo(({ filters, setFilters }: WatchersSelectProps): JSX.Element => {
  const { data: watchers = [] } = useQuery({ queryKey: ['watchers'], queryFn: getWatchers })

  const handleChange = (event: SelectChangeEvent<string[]>) => {
    const { value } = event.target
    setFilters({ ...filters, watchedBy: typeof value === 'string' ? value.split(',') : value })
  }

  const label = (watcher: string) => watcher.replace(scPrefix, '')
  const names = (selected: string[]) => (selected.length ? selected.map(label).join(', ') : 'Tous')

  const accountOption = (account: string) => {
    const value = `${scPrefix}${account}`
    return (
      <MenuItem key={value} value={value} sx={{ pl: 4 }}>
        <ListItemText primary={account} secondary="SensCritique" />
      </MenuItem>
    )
  }

  const options = watchers.flatMap(({ name, accounts }) => [
    <MenuItem key={name} value={name}>
      {name}
    </MenuItem>,
    ...accounts.map(accountOption),
  ])

  return (
    <div className="filter">
      <FormControl sx={{ minWidth: 150 }} disabled={filters.watched === defaultWatched}>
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
          {options}
        </Select>
      </FormControl>
    </div>
  )
})

WatchersSelect.displayName = 'WatchersSelect'
export { WatchersSelect }
