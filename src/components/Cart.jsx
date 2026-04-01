import { useContext } from 'react'
import { CartContext } from '../context/CartContext'
import CartList from './CartList'

function Cart () {
  const { cart } = useContext(CartContext)

  return (
    <div className='flex mt-10 justify-center'>
      <div className='w-1/2'>
        <CartList cart={cart} />
        <button className="btn w-full mb-3 btn-error">Vaciar carrito</button>
        <button className="btn w-full btn-success">Finalizar compra 🎉</button>
      </div>
    </div>
  )
}

export default Cart
