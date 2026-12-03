import { Autocomplete, Avatar, Button, Chip, Container, Paper, TextField, Typography } from '@mui/material'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { isAxiosError } from 'axios'
import { useState } from 'react'
import { useSession } from '../../contexts/SessionContext.js'
import { useSnackBar } from '../../contexts/SnackbarContext.js'
import { saveSensCritique } from '../../services/session.js'

export function Profile(): JSX.Element {
  const { name, senscritique = [] } = useSession()
  const [usernames, setUsernames] = useState(senscritique)
  const unchanged = usernames.join() === senscritique.join()
  const queryClient = useQueryClient()
  const { showSnackBar } = useSnackBar()

  const { mutate, isPending } = useMutation({
    mutationFn: () => saveSensCritique(usernames),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['session'] })
      void queryClient.invalidateQueries({ queryKey: ['watchers'] })
      showSnackBar('Comptes enregistrés, import des films vus en cours', 'success')
    },
    onError: (error) => showSnackBar(isAxiosError(error) ? error.response?.data : error.message, 'error'),
  })

  return (
    <Container maxWidth="md" className="profile">
      <div className="profile__header">
        <Avatar sx={{ width: 64, height: 64, fontSize: 32, bgcolor: 'turquoise' }}>{name[0]?.toUpperCase()}</Avatar>
        <div>
          <Typography variant="h4" component="h1">
            {name}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Profil et réglages
          </Typography>
        </div>
      </div>
      <Paper className="profile__section">
        <Typography variant="h6" component="h2">
          Comptes SensCritique
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Les films vus sur ces comptes publics comptent comme vus par vous, à la date de leur note, sinon à leur date
          de sortie. Une date saisie dans Oklezzgo reste prioritaire. Ajoutez le pseudo qui apparaît dans l&apos;adresse
          du profil : senscritique.com/<b>pseudo</b>.
        </Typography>
        <div className="profile__senscritique">
          <Autocomplete
            multiple
            freeSolo
            options={[]}
            value={usernames}
            onChange={(_event, values) =>
              setUsernames([...new Set(values.map((value) => value.trim()).filter(Boolean))])
            }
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
            Enregistrer
          </Button>
        </div>
      </Paper>
    </Container>
  )
}
