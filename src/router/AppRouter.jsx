import { BrowserRouter, Routes, Route } from 'react-router-dom'
import MainLayout from '../layouts/MainLayout'
import Home from '../pages/Home'
import Autos from '../pages/Autos'
import DetalleAuto from '../pages/DetalleAuto'
import Marcas from '../pages/Marcas'
import Admin from '../pages/Admin'
import Contacto from '../pages/Contacto'

const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="autos" element={<Autos />} />
          <Route path="autos/:id" element={<DetalleAuto />} />
          <Route path="marcas" element={<Marcas />} />
          <Route path="admin" element={<Admin />} />
          <Route path="contacto" element={<Contacto />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export { AppRouter }
