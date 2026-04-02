import { BrowserRouter, Routes, Route } from "react-router"
import ItemListContainer from '../components/ItemListContainer'
import NavbarContainer from '../components/NavbarContainer'
import Cart from '../components/Cart'
import NotFound from '../components/NotFound'
import ItemDetailContainer from '../components/ItemDetailContainer'
import Checkout from '../components/Checkout'
import { Toaster } from 'react-hot-toast'

function AppRouter () {
  return (
    <BrowserRouter>
      <NavbarContainer />
      <Routes>
        <Route path="/" element={<ItemListContainer />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/category/:categoryName" element={<ItemListContainer />} />
        <Route path="/product/:id" element={<ItemDetailContainer />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Toaster />
    </BrowserRouter>
  )
}

export default AppRouter
