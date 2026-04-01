import CartItem from './CartItem'

function CartList ({ cart }) {
  return (
    <div>
      <ul className="list bg-base-100 rounded-box shadow-md">
        <li className="p-4 pb-2 text-2xl font-medium tracking-wide underline">Tu carrito</li>
        {cart.map(prod => <CartItem prod={prod} key={prod.id} />)}   
      </ul>
    </div>
  )
}

export default CartList
