import { useState } from "react";
import { Link } from "react-router-dom";
import './estilos/inicio.css'
import AnuncioCLC from '../Media/mercedes-clase-c.jpg'
import fotoC from '../Media/historia.jpg'
import imgBerlina from '../Media/Berlina.png'
import imgCompacto from '../Media/compa.png';
import imgSuv from '../Media/suv.png'

const imagenesPorGama = {
  'Berlina': imgBerlina,
  'Compacto': imgCompacto,
  'SUV & Todoterreno': imgSuv,
};

function Inicio ({ coches = [] }) {
    const gamasDisponibles = [...new Set(coches.map((coche) => coche.gama))];

    return (
        <>
            <div class="Anuncio-1">
                <div class="Anuncio-Mensaje">
                    <h1>Nuevo Clase C <br></br>por 495 €/mes</h1>
                    <p>Aportación inicial de 22.845 €.Oferta sujeta a la contratación de Seguro Mercedes-Benz C.S.</p>
                        <button>Descúbrelo</button>
                </div>
            </div>
            <section class="area-anuncios">
                <h2 class="titulo-anuncio-a">Nuestras recomendaciones.</h2>
                <div class="zona-anuncio">
                
                <article class="tarjeta-anuncio largo-ta1">
                    <div class="contenedor-foto">
                        <img class="foto-cartel" src={fotoC}></img>
                    </div>
                    
                    <div class="titulo-cartel">
                        <h1>Nuestra Historia</h1>
                        <p>Nuevo modelo</p>
                    </div>
                </article>
                <article class="tarjeta-anuncio largo-ta2">
                    <div class="contenedor-foto">
                        <img class="foto-cartel" src={fotoC}></img>
                    </div>
                    
                    <div class="titulo-cartel">
                        <h1>Nuestra Historia</h1>
                        <p>Nuevo modelo</p>
                    </div>
                </article>
                </div>
            </section> 
            <section class="area-anuncios">
                <h1 class="titulo-anuncio-a">Descubre la gama Mercedes-Benz</h1>
                <div class="zona-gamas">
                {gamasDisponibles.map((gama) => (
                    <Link class="gama-tarjeta"
                    key={gama}
                    to={`/gama/${encodeURIComponent(gama)}`}
                    
                    >
                    <article>
                        <h2>{gama}</h2>
                        {imagenesPorGama[gama] && (
                  <img class="imagen-gama" src={imagenesPorGama[gama]} alt={gama} />
                )}
                        
                    </article>
                    </Link>
                ))}
                </div>
            </section>
        </>
    )
}
export default Inicio;