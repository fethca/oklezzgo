import { IconButton, Tooltip } from '@mui/material'
import { memo } from 'react'
import { IRatingSource } from '../../types.js'

const labels: Record<IRatingSource, string> = {
  senscritique: 'Senscritique',
  tmdb: 'TMDB',
  letterboxd: 'Letterboxd',
}

type ISourceToggleProps<T extends IRatingSource> = {
  value: T
  sources: readonly T[]
  onChange: (source: T) => void
}

function Toggle<T extends IRatingSource>({ value, sources, onChange }: ISourceToggleProps<T>) {
  const label = labels[value]
  const next = sources[(sources.indexOf(value) + 1) % sources.length]

  return (
    <Tooltip title={`Source : ${label} (passer à ${labels[next]})`}>
      <IconButton
        size="small"
        aria-label={`Source ${label}`}
        onMouseDown={(event) => event.stopPropagation()}
        onClick={(event) => {
          event.stopPropagation()
          onChange(next)
        }}
      >
        <img className="source-logo" src={`/assets/${value}.svg`} alt={label} />
      </IconButton>
    </Tooltip>
  )
}

const SourceToggle = memo(Toggle) as typeof Toggle
export { SourceToggle }
