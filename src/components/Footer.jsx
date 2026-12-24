import { Link } from "react-router-dom"

function Footer() {
  return (
    <footer>
        <div className="page-inner-content content">
            <div className="download-options">
                <b>Baixe o aplivativo para Android e iOS</b>
                <div>
                    <a href="https://www.apple.com/br/store">
                     <img src="/images/app-store.png" alt="App Store download" />
                    </a>
                    <a href="https://play.google.com/store/apps">
                     <img src="/images/play-store.png" alt="Play Store download" />
                    </a>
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