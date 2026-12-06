import { Box, FormControl, InputLabel, ListSubheader, MenuItem, Select, SelectChangeEvent } from '@mui/material'
import { Dispatch, SetStateAction, memo } from 'react'
import { IFilters } from '../../types.js'

interface ISelectProps {
  label: string
  name: 'sortValue' | 'sortOrder' | 'image' | 'watched'
  items: { value: string; label: string; group?: string }[]
  filters: IFilters
  setFilters: Dispatch<SetStateAction<IFilters>>
  value: string
  resetOption?: boolean
}

const BasicSelect = memo(({ label, name, items, filters, setFilters, value, resetOption }: ISelectProps) => {
  const handleChange = (event: SelectChangeEvent) => {
    const { value } = event.target
    const newFilters = { ...filters }
    newFilters[name] = value
    setFilters(newFilters)
  }

  const options = items.flatMap((item, index) => {
    const option = (
      <MenuItem key={item.value} value={item.value}>
        {item.label}
      </MenuItem>
    )
    const isFirst = item.group && item.group !== items[index - 1]?.group
    return isFirst ? [<ListSubheader key={item.group}>{item.group}</ListSubheader>, option] : [option]
  })

  const selected = (value: string) => {
    const item = items.find((item) => item.value === value)
    return item?.group ? `${item.group} ${item.label.toLowerCase()}` : item?.label
  }

  return (
    <div className="filter">
      <Box sx={{ minWidth: 100 }}>
        <FormControl fullWidth>
          <InputLabel>{label}</InputLabel>
          <Select
            value={value}
            label={label}
            onChange={handleChange}
            renderValue={selected}
            inputProps={{ id: `select-${name}` }}
          >
            {options}
            {resetOption && (
              <MenuItem value="" style={{ color: 'transparent' }}>
                None
              </MenuItem>
            )}
          </Select>
        </FormControl>
      </Box>
    </div>
  )
})

BasicSelect.displayName = 'BasicSelect'
export { BasicSelect }
