import { CartContext } from './CartContext'
import { useState } from 'react'

function CartProvider ({ children }) {
  const [cart, setCart] = useState([])

  const isInCart = product => cart.some(el => product.id === el.id)

  const updateCart = product => {
    const cartCopy = cart.map(el => {
      if (el.id === product.id) return {...product, count: el.count + product.count}
      return el
    })

    setCart(cartCopy)
  }

  const addToCart = product => {
    if (!isInCart(product)) setCart([...cart, product])
    else updateCart(product)
  }

  const getItemsQuantity = () => cart.reduce((acc, current) => acc + current.count, 0)

  const getTotal = () => cart.reduce((acc, current) => acc + current.price*current.count , 0)

  const clearCart = () => setCart([])

  return (
    <CartContext.Provider value={{ clearCart, cart, addToCart, getItemsQuantity, getTotal }}>
      {children}
    </CartContext.Provider>
  )
}

export default CartProvider
