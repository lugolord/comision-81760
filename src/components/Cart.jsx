import { useContext } from 'react'
import { CartContext } from '../context/CartContext'
import { useNavigate } from 'react-router'
import CartList from './CartList'
import EmptyCart from './EmptyCart'

function Cart () {
  const { cart } = useContext(CartContext)
  const navigate = useNavigate()

  if (!cart.length) {
    return <EmptyCart />
  }

  return (
    <div className='flex mt-10 justify-center'>
      <div className='w-1/2'>
        <CartList cart={cart} />
        <button className="btn w-full mb-3 btn-error">Vaciar carrito</button>
        <button 
          className="btn w-full btn-success"
          onClick={() => navigate('/checkout')}
        >
          ir al checkout
        </button>
      </div>
    </div>
  )
}

export default Cart
