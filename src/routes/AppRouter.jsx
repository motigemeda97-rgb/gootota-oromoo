import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { RootLayout } from '../components/layout/RootLayout'
import { AboutPage } from '../pages/AboutPage'
import { HeroDetailPage } from '../pages/HeroDetailPage'
import { HeroesPage } from '../pages/HeroesPage'
import { HomePage } from '../pages/HomePage'
import { LoginPage } from '../pages/LoginPage'
import { NotFoundPage } from '../pages/NotFoundPage'

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<RootLayout />}>
          <Route index element={<HomePage />} />
          <Route path="heroes" element={<HeroesPage />} />
          <Route path="heroes/:slug" element={<HeroDetailPage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="login" element={<LoginPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
