function CartItem ({ prod }) {
  return (
    <li className="list-row">
      <div><img className="size-10 rounded-box" src={prod.thumbnail}/></div>
      <div>
        <div>{prod.title}</div>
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
