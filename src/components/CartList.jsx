import CartItem from './CartItem'

function CartList ({ cart }) {
  return (
    <div>
      <ul className="list bg-base-100 rounded-box shadow-md">
        <li className="p-4 pb-2 text-xs opacity-60 tracking-wide">Most played songs this week</li>
        {cart.map(prod => <CartItem prod={prod} key={prod.id} />)}   
      </ul>
    </div>
  )
}

export default CartList
