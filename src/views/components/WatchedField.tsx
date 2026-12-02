import { Clear } from '@mui/icons-material'
import { Button, IconButton, TextField } from '@mui/material'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import dayjs from 'dayjs'
import { ChangeEvent, memo } from 'react'
import { useSession } from '../../contexts/SessionContext.js'
import { markWatched, unmarkWatched } from '../../services/session.js'

const WatchedField = memo(({ id }: { id: number }): JSX.Element => {
  const { watched } = useSession()
  const watchedAt = watched[id]
  const queryClient = useQueryClient()

  const { mutate, isPending } = useMutation({
    mutationFn: (date?: string | null) => (date === null ? unmarkWatched(id) : markWatched(id, date)),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['session'] })
      void queryClient.invalidateQueries({ queryKey: ['movies'] })
    },
  })

  const changeDate = (event: ChangeEvent<HTMLInputElement>) => {
    const { value } = event.target
    if (!value) mutate(null)
    else if (dayjs(value).year() >= 1900) mutate(value)
  }

  return (
    <div>
      <h4>Vu</h4>
      <div className="watched">
        <TextField
          type="date"
          size="small"
          value={watchedAt ? dayjs(watchedAt).format('YYYY-MM-DD') : ''}
          onChange={changeDate}
          disabled={isPending}
        />
        {watchedAt ? (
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
