import { useContext } from 'react'
import { CartContext } from '../context/CartContext'
import CartList from './CartList'

function Cart () {
  const { cart } = useContext(CartContext)

  return (
    <>
      <CartList cart={cart} />
      <button className="btn w-full mb-3 btn-error">Vaciar carrito</button>
      <button className="btn w-full btn-success">Finalizar compra 🎉</button>
    </>
  )
}

export default Cart
