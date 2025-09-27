import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import NavBar from "./components/Navbar"
import ItemListContainer from "./containers/Itemlistcontainer"
import ItemDetailContainer from "./containers/Itemdetailcontainer"
import CartContainer from "./containers/cartcontainer"
import { CartProvider } from "./context/cartcontext"

function App() {
  return (
    <CartProvider>
      <Router>
        <NavBar />
        <Routes>
          <Route path="/" element={<ItemListContainer />} />
          <Route path="/categoria/:categoriaId" element={<ItemListContainer />} />
          <Route path="/item/:itemId" element={<ItemDetailContainer />} />
          <Route path="/cart" element={<CartContainer />} />
          <Route path="*" element={<h2>404 - Página no encontrada</h2>} />
        </Routes>
      </Router>
    </CartProvider>
  );
}

export default App;
