import { Link } from "react-router-dom"

function Footer() {
  return (
    <footer>
        <div className="page-inner-content content">
            <div className="download-options">
                <p>Baixe o aplivativo para Android e iOS</p>
                <div>
                    <img src="/images/app-store.png" alt="App Store download" />
                    <img src="/images/play-store.png" alt="Play Store download" />
                </div>
            </div>

            <div className="logo-footer">
                <h1 className='logo'>
                    Tech <span>Store</span>
                </h1>
                <p>Conectando pessoas à tecnologia.</p>
            </div>

            <div className="links">
                <h3>Links úteis</h3>
                <ul>
                    <li>
                        <Link to="/">Cupons</Link>
                    </li>
                    <li>
                        <Link to="/">Nosso blog</Link>
                    </li>
                    <li>
                        <Link to="/">Politicas</Link>
                    </li>
                    <li>
                        <Link to="/">Torne-se afiliado</Link>
                    </li>
                </ul>
            </div>
        </div>
        <div className="page-inner-content">
            <hr />

            <p className='copyright'>&copy; Eduardo Livi Pedruzzi</p>
        </div>
    </footer>
  )
}

export default Footer