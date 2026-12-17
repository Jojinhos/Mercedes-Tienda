import './estilos/header.css';
import LogoMercedes from '../Media/Mercedes.png';
function Header () {
    return(
        <>
        <header>
            <div class="H-izq">
                <img class="logoMercedes" src={LogoMercedes}></img>
                <h1 class="texto-mercedes">Mercedes-Benz</h1>
            </div>
            <div class="H-der">
                <ul>
                    
                </ul>
            </div>
            
        </header>
        </>
    )
}
export default Header;