function CartItem ({ prod }) {
  return (
    <li className="list-row">
      <div><img className="size-10 rounded-box" src={prod.image}/></div>
      <div>
        <div>{prod.name}</div>
        <div className="text-xs uppercase font-semibold opacity-60">{prod.count} x {prod.price}</div>
      </div>
      <button className="btn btn-square btn-ghost">
        +
      </button>
      <button className="btn btn-square btn-ghost">
        -
      </button>
    </li>
  )
}

export default CartItem
