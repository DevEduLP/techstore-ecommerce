import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import './App.css';
import { useEffect, useState } from 'react';
import Footer from './components/Footer';
import HomePage from './components/pages/HomePage';
import ProductsPage from './components/pages/ProductsPage';
import SidebarCart from './components/SidebarCart';


function App() {
  const [products, setProducts] = useState([]);
  const [showSidebarCart, setShowSidebarCart] = useState(false);
  const [selectedProducts, setSelectedProducts] = useState([]);
  const [cartTotal, setCartTotal] = useState(0);

  const addToCartTotal = (value) => {
    setCartTotal((currentTotal) => currentTotal + value);
  };


  useEffect(() => {
    fetch('/db.json').then(res => res.json())
    .then((data) => setProducts(data.products));
  }, []);

  const addProductToCart = (id) => {
    const productToAdd = products.find((product) => product.id === id);
    if (!productToAdd) return;
    if (selectedProducts.some((product) => product.id === id)) return;

    setSelectedProducts((currentProducts) => [...currentProducts, productToAdd]);
    setCartTotal((currentTotal) => currentTotal + productToAdd.price);
  }

  const removeProductFromCart = (id) => {
    const newSelectedProduts = selectedProducts.filter(product => product.id !== id);
    setSelectedProducts(newSelectedProduts);
  }

  return (
    <BrowserRouter>
      <div className="App">
        <Navbar 
        selectedProducts={selectedProducts}
        setShowSidebarCart={setShowSidebarCart} 
        />
        <SidebarCart
            addToCartTotal={addToCartTotal}
            removeProductFromCart={removeProductFromCart}
            cartTotal={cartTotal}
            selectedProducts={selectedProducts}
            setShowSidebarCart={setShowSidebarCart}
            showSidebarCart={showSidebarCart}
        />
        <main>
          <Routes>
            <Route path='/' element={
              <HomePage 
              addToCartTotal={addToCartTotal}
              removeProductFromCart={removeProductFromCart}
              selectedProducts={selectedProducts}
              addProductToCart={addProductToCart}
              products={products}
              setShowSidebarCart={setShowSidebarCart}
              showSidebarCart={showSidebarCart}
              cartTotal={cartTotal}
            />} />
            <Route path='/products' element={
              <ProductsPage
                products={products}
                addProductToCart={addProductToCart}
              />
            }/>
            
            <Route path='/cart/checkout'
            element={<div>Página de Checkout {cartTotal}</div>}/>
          
          </Routes>   
        </main>
          <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;