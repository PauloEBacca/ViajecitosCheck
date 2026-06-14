import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { AppLayout } from './components/layout/AppLayout'
import {
  AgendaPage,
  BlogPage,
  DescubrirPage,
  FrasesPage,
  HomePage,
  InspiracionPage,
  MapaSuenosPage,
  RoadmapPage,
} from './pages'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<HomePage />} />
          <Route path="agenda" element={<AgendaPage />} />
          <Route path="mapa-suenos" element={<MapaSuenosPage />} />
          <Route path="blog" element={<BlogPage />} />
          <Route path="inspiracion" element={<InspiracionPage />} />
          <Route path="frases" element={<FrasesPage />} />
          <Route path="descubrir" element={<DescubrirPage />} />
          <Route path="roadmap" element={<RoadmapPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
