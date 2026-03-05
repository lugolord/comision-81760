import { Link } from 'react-router'
import { useContext } from 'react'
import { CartContext } from '../context/CartContext'

function CartWidget () {
  const { getItemsQuantity } = useContext(CartContext)
  const itemsQuantity = getItemsQuantity()

  return (
    <div className="navbar-end">
      <Link to='/cart' className="btn">Cart 🛒 {itemsQuantity}</Link>
    </div>
  )
}

export default CartWidget
