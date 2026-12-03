import { BrowserRouter, Outlet, Route, Routes } from 'react-router'
import { SessionProvider } from './contexts/SessionContext.js'
import { SnackBarProvider } from './contexts/SnackbarContext.js'
import './style/main.css'
import { Footer } from './views/components/Footer.js'
import { NavBar } from './views/components/NavBar.js'
import { Catalog } from './views/pages/Catalog.js'
import { Profile } from './views/pages/Profile.js'

export function App() {
  return (
    <SessionProvider>
      <SnackBarProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<Catalog />} />
              <Route path="/profil" element={<Profile />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </SnackBarProvider>
    </SessionProvider>
  )
}

function Layout() {
  return (
    <>
      <NavBar />
      <Outlet />
      <Footer />
    </>
  )
}
