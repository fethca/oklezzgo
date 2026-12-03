import { Autocomplete, Button, Chip, Container, TextField, Typography } from '@mui/material'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { isAxiosError } from 'axios'
import { useState } from 'react'
import { useSession } from '../../contexts/SessionContext.js'
import { useSnackBar } from '../../contexts/SnackbarContext.js'
import { saveSensCritique } from '../../services/session.js'

export function Profile(): JSX.Element {
  const { senscritique = [] } = useSession()
  const [usernames, setUsernames] = useState(senscritique)
  const unchanged = usernames.join() === senscritique.join()
  const queryClient = useQueryClient()
  const { showSnackBar } = useSnackBar()

  const { mutate, isPending } = useMutation({
    mutationFn: () => saveSensCritique(usernames),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['session'] })
      void queryClient.invalidateQueries({ queryKey: ['watchers'] })
      void queryClient.invalidateQueries({ queryKey: ['movies'] })
      showSnackBar('Comptes SensCritique enregistrés', 'success')
    },
    onError: (error) => showSnackBar(isAxiosError(error) ? error.response?.data : error.message, 'error'),
  })

  return (
    <Container className="profile">
      <h3>Comptes SensCritique</h3>
      <Typography variant="body2">
        Les films vus sur ces comptes publics sont comptés comme déjà vus. Ajoutez le pseudo qui apparaît dans
        l&apos;adresse du profil, par exemple senscritique.com/<b>pseudo</b>.
      </Typography>
      <div className="profile__senscritique">
        <Autocomplete
          multiple
          freeSolo
          options={[]}
          value={usernames}
          onChange={(_event, values) => setUsernames(values.map((value) => value.trim()).filter(Boolean))}
          renderTags={(values, getTagProps) =>
            values.map((value, index) => {
              const { key, ...props } = getTagProps({ index })
              return <Chip key={key} label={value} {...props} />
            })
          }
          renderInput={(params) => <TextField {...params} label="Pseudos" placeholder="Pseudo puis Entrée" />}
          disabled={isPending}
          sx={{ flex: 1 }}
        />
        <Button variant="contained" onClick={() => mutate()} disabled={isPending || unchanged}>
          {isPending ? 'Import…' : 'Enregistrer'}
        </Button>
      </div>
    </Container>
  )
}
