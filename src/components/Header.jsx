import { faChevronRight } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'
import { Link } from 'react-router-dom'

function Header() {
  return (
    <header>
        <div className="inner-content">
        <div className="left-side">
            <h2>A Tecnologia Que Acompanha o Seu Ritmo.</h2>
            <p>Os melhores dispositivos e acessórios tech com qualidade e entrega rápida para fazer um upgrade no seu Setup.
            </p>
            <Link to="/products" className='see-more-btn'>
                <span>Ver produtos</span>
                <FontAwesomeIcon icon={faChevronRight}/>
            </Link>
        </div>
        <div className="right-side">
            <img src="/images/header-image.png" alt="Products" />
        </div>
    </div>
    </header>
  )
}

export default Header