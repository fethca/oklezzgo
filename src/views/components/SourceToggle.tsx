import { IconButton, Tooltip } from '@mui/material'
import { memo } from 'react'
import { ISource } from '../../types.js'

const sources: Record<ISource, { label: string; next: ISource }> = {
  senscritique: { label: 'Senscritique', next: 'tmdb' },
  tmdb: { label: 'TMDB', next: 'senscritique' },
}

type ISourceToggleProps = {
  value: ISource
  onChange: (source: ISource) => void
}

const SourceToggle = memo(({ value, onChange }: ISourceToggleProps) => {
  const { label, next } = sources[value]

  return (
    <Tooltip title={`Source : ${label} (passer à ${sources[next].label})`}>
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
})

SourceToggle.displayName = 'SourceToggle'
export { SourceToggle }
