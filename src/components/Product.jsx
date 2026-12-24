import { faCartShopping, faMoneyBill } from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { Link } from "react-router-dom"
function Product({ id, image, name, rate, price, addProductToCart }) {
  
  return (
    <div className="product">
        <img src={image} alt={name} />
        <p className="name">{name}</p>
        <p className="rate">
            &#9733;&#9733;&#9733;&#9733;&#9733;</p>
        <p className="price">
            {price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
        </p>
        <div className="buttons">
            <Link to="/products" className="buy-now-btn">
                <span>Comprar Agora</span>
                <FontAwesomeIcon icon={faMoneyBill} />
            </Link>
            <button onClick={() => addProductToCart(id)}  className="btn-icon add-to-cart-btn">
                <span>Adicionar ao carrinho</span>
                <FontAwesomeIcon icon={faCartShopping} />
            </button>
        </div>
    </div>
  )
}

export default Product