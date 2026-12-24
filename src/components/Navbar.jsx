import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars, faMagnifyingGlass, faShoppingCart, faXmark } from '@fortawesome/free-solid-svg-icons';
import { Link } from 'react-router-dom';
import { useState } from 'react';

function Navbar({setShowSidebarCart, selectedProducts}) {

  const [show,setShow] = useState(false);

  return (
    <header className="nav">
      <div className="inner-content">
        <h1 className="logo">
          Tech<span>Store</span>
        </h1>
        <nav className={show ? 'show' : undefined}>
          <ul>
            <li><Link to="/" onClick={() => setShow(false)}>Home</Link></li>
            <li><Link to="/products" onClick={() => setShow(false)}>Produtos</Link></li>
            <li><Link to="/about" onClick={() => setShow(false)}>Sobre</Link></li>
            <li><Link to="/contact" onClick={() => setShow(false)}>Contato</Link></li>
            <li><Link to="/account" onClick={() => setShow(false)}>Conta</Link></li>
          </ul>
        </nav>
        <div className="navs-icon-container">
          <div className="search-input-container">
            <input type="search" placeholder="Buscar produtos..." />
            <FontAwesomeIcon icon={faMagnifyingGlass} />
          </div>
          <button className="shopping-cart"
          onClick={() => setShowSidebarCart(true)}
          >
            <FontAwesomeIcon icon={faShoppingCart} />
            <div className="products-count">{selectedProducts.length}</div>
          </button>
          <button
            className="menu-button"
            aria-label={show ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={show}
            onClick={() => setShow((isOpen) => !isOpen)}
          >
            <FontAwesomeIcon icon={show ? faXmark : faBars} />
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;