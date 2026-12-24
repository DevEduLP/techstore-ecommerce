import Header from '../Header'
import ProductsList from '../ProductsList'
import ExclusiveSection from '../ExclusiveSection'
import TestimonialsList from '../TestimonialsList'

function HomePage({
    products,
    addProductToCart,
}) {
  return (
    <>          
        <Header />
        <div className="page-inner-content">
          <div className="section-title">
            <h3>Produtos Selecionados</h3>
            <div className="underline">
            </div>
          </div>

          <div className="main-content">
            <ProductsList addProductToCart={addProductToCart}
            products={products}/>
          </div>
        </div>
            <ExclusiveSection />
            <TestimonialsList />
    </>
  )
}

export default HomePage