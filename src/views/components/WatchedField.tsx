import { Clear } from '@mui/icons-material'
import { Button, IconButton, TextField } from '@mui/material'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import dayjs from 'dayjs'
import { KeyboardEvent, memo, useState } from 'react'
import { useSession } from '../../contexts/SessionContext.js'
import { markWatched, unmarkWatched } from '../../services/session.js'

const formatSCCollection = (username: string) => {
  return `https://www.senscritique.com/${username}/collection?universe=1`
}

const WatchedField = memo(({ id }: { id: number }): JSX.Element => {
  const { watched } = useSession()
  const watch = watched[id]
  const saved = watch?.date ? dayjs(watch.date).format('YYYY-MM-DD') : ''
  const owned = watch && !watch.by
  const [draft, setDraft] = useState<string>()
  const queryClient = useQueryClient()

  const { mutate, isPending } = useMutation({
    mutationFn: (date?: string | null) => (date === null ? unmarkWatched(id) : markWatched(id, date)),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['session'] })
      void queryClient.invalidateQueries({ queryKey: ['movies'] })
    },
    onSettled: () => setDraft(undefined),
  })

  const save = () => {
    if (draft === undefined) return
    if (draft !== saved && dayjs(draft).year() >= 1900) mutate(draft)
    else setDraft(undefined)
  }

  const saveOnEnter = (event: KeyboardEvent) => {
    if (event.key === 'Enter') save()
  }

  return (
    <div className="watched">
      <h4>
        Vu
        {watch?.by && (
          <span className="watched__by">
            {' par '}
            <a href={formatSCCollection(watch.by)} target="_blank" rel="noreferrer">
              <b>{watch.by}</b>
            </a>
          </span>
        )}
      </h4>
      <div className="watched__fields">
        <TextField
          type="date"
          size="small"
          value={draft ?? saved}
          onChange={(event) => setDraft(event.target.value)}
          onBlur={save}
          onKeyDown={saveOnEnter}
          disabled={isPending}
        />
        {owned ? (
          <IconButton onClick={() => mutate(null)} disabled={isPending} title="Retirer des films vus">
            <Clear />
          </IconButton>
        ) : (
          <Button onClick={() => mutate()} disabled={isPending}>
            Vu aujourd&apos;hui
          </Button>
        )}
      </div>
    </div>
  )
})

WatchedField.displayName = 'WatchedField'
export { WatchedField }
