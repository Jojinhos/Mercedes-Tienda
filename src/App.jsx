import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './componentes/Header';
import Inicio from './componentes/Inicio';
import Footer from './componentes/Footer';

import ServicioCoches from './servicios/ServicioCoches';

import './App.css';
import GamaCoches from './componentes/GamaCoches';


function App() {
  const[coches, setCoches] = useState([]);

  const cargarCoches = () => {
    ServicioCoches.getAll()
      .then((res) => setCoches(res.data))
      .catch((err) => console.error('Error al cargar los coches:', err));
  };

  useEffect(() =>{
    cargarCoches();
  }, []);

  const handleCrearCoche = async (nuevoCoche) => {
    await ServicioCoches.create(nuevoCoche);
    cargarCoches();
  };

  const handleActualizarCoche = async (id, cocheActualizado) => {
    await ServicioCoches.update(id, cocheActualizado);
    cargarCoches();
  };

  const handleBorrarCoche = async (id) => {
    await ServicioCoches.delete(id);
    cargarCoches();
  };



  return (
    
    <BrowserRouter>
      <Header/>
        <Routes>
            <Route path="/" element={<Inicio coches={coches}/>} />
            <Route path="/gama/:nombreGama" element={<GamaCoches coches={coches}/>}/>
        </Routes>
        <Footer/>
    </BrowserRouter>
    
  )
}

export default App;
