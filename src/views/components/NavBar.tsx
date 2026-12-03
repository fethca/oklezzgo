import { AppBar, Box, Toolbar, Typography } from '@mui/material'
import { memo } from 'react'
import { Link } from 'react-router'
import { useSession } from '../../contexts/SessionContext.js'
import { Logo } from './Logo.js'

const NavBar = memo((): JSX.Element => {
  const session = useSession()
  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static">
        <Toolbar sx={{ justifyContent: 'space-between' }}>
          <Link to="/">
            <Logo style={{ width: '100px', fill: 'turquoise', marginRight: '20px' }} />
          </Link>
          <div>
            <Typography variant="h6" component={Link} to="/profil" sx={{ color: 'inherit', textDecoration: 'none' }}>
              {session.name}
            </Typography>
          </div>
        </Toolbar>
      </AppBar>
    </Box>
  )
})

NavBar.displayName = 'NavBar'
export { NavBar }
