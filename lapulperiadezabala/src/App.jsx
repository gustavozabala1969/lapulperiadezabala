import {Routes, Route} from "react-router-dom";

import { Layout } from './components/Layout/Layout';
import Home from './components/pages/Home/Home';
import Historia from './components/pages/Historia/Historia';
import ListaPropuestas from './components/PropuestaLista/ListaPropuestas';
import PropuestaDetallada from './components/PropuestaGastronomica/PropuestaDetallada';
import ListaAuspiciantes from './components/AuspiciantesLista/ListaAuspiciantes';
import Cart from "./components/Cart/Cart";
import Pago from "./components/Pago/Pago";
import AdminPropuestas from './components/Gestion/AdminPropuestas';
import AdminAuspiciantes from './components/Gestion/AdminAuspiciantes';
import AdminUsuarios from './components/Gestion/AdminUsuarios';

import Login from './components/Login/Login';
import Registro from './components/Registro/Registro';
import ProtectedRoute from './components/ProtectedRoute/ProtectedRoute';

import './App.css'

function App() {

  return (
      <>

        <Routes>
          <Route element={<Layout />}>
              <Route path="/" element={<Home />} />
              <Route path="/home" element={<Home />} />
              <Route path="/eventos" element={<ListaPropuestas />} />
              <Route path="/eventos/:id" element={<PropuestaDetallada />} />
              <Route path="/historia" element={<Historia />} />
              <Route path="/auspiciantes" element={<ListaAuspiciantes />} />
              <Route path="/login" element={<Login />} />
              <Route path="/carrito" element={<Cart />} />
              <Route path="/pago" element={<Pago />} />
              {/* <Route path="/admin" element={<PropuestaFormContenedor />} /> */}
              <Route path="/adminEventos" element={
                  <ProtectedRoute rolesPermitidos={['admin']}>
                      <AdminPropuestas />
                  </ProtectedRoute> } />
              <Route path="/adminUsuarios" element={
                  <ProtectedRoute rolesPermitidos={['admin']}>
                      <AdminUsuarios />
                  </ProtectedRoute> } />
              <Route path="/adminAuspiciantes" element={
                  <ProtectedRoute rolesPermitidos={['admin', 'auspiciante']}>
                      <AdminAuspiciantes />
                  </ProtectedRoute> } />
              <Route path="/registro" element={<Registro />} />
          </Route>
        </Routes>

      </>
  );
}

export default App
