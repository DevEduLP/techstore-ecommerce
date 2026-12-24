import Product from "./Product"

function ProductsList({ products, addProductToCart }) {
  return (
    <div className='product-list'>
        {products.map((product) => (
            <Product key={product.id} {...product}
            addProductToCart={addProductToCart} />
        ))}

    </div>
  )
}

export default ProductsList