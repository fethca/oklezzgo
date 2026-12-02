import { Visibility, VisibilityOff } from '@mui/icons-material'
import { Button } from '@mui/material'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import dayjs from 'dayjs'
import { memo } from 'react'
import { useSession } from '../../contexts/SessionContext.js'
import { markWatched, unmarkWatched } from '../../services/session.js'

const WatchedButton = memo(({ id }: { id: number }): JSX.Element => {
  const { watched } = useSession()
  const watchedAt = watched[id]
  const queryClient = useQueryClient()

  const { mutate, isPending } = useMutation({
    mutationFn: () => (watchedAt ? unmarkWatched(id) : markWatched(id)),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['session'] })
      void queryClient.invalidateQueries({ queryKey: ['movies'] })
    },
  })

  return (
    <Button
      onClick={() => mutate()}
      disabled={isPending}
      startIcon={watchedAt ? <Visibility /> : <VisibilityOff />}
      title={watchedAt ? 'Retirer des films vus' : 'Marquer comme vu'}
    >
      {watchedAt ? `Vu le ${dayjs(watchedAt).format('DD/MM/YYYY')}` : 'Pas vu'}
    </Button>
  )
})

WatchedButton.displayName = 'WatchedButton'
export { WatchedButton }
