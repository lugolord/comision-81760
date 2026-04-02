import { useContext } from 'react'
import { CartContext } from '../context/CartContext'
import { serverTimestamp } from 'firebase/firestore'
import { createOrder } from '../firebase/db'
import { useNavigate } from 'react-router'

function Checkout () {
  const { cart, getTotal, clearCart } = useContext(CartContext)
  const navigate = useNavigate()

  const handleCreateOrder = (e) => {
    e.preventDefault()

    const form = e.target
    const name = form.name.value
    const phone = form.phone.value
    const mail = form.mail.value
    const address = form.address.value

    const order = {
      user: { name, phone, mail, address },
      items: cart,
      time: serverTimestamp(),
      total: getTotal()
    }

    createOrder(order)

    clearCart()
    navigate('/')
  }
  
  return (
    <div className='flex justify-center mt-10'>
      <form 
        className='flex-col flex gap-3 w-1/2'
        onSubmit={handleCreateOrder}
      >
        <input 
          type="text" 
          placeholder="nombre" 
          className="input w-full" 
          id='name'
          required
        />
        <input 
          type="text" 
          placeholder="+5491123433454" 
          className="input w-full" 
          id='phone'
          required
        />
        <input 
          type="email" 
          placeholder="pepito@gmail.com" 
          className="input w-full"
          id='mail'
          required 
        />
        <input 
          type="text" 
          placeholder="direccion" 
          className="input w-full" 
          id='address'
          required
        />
        <button className="btn btn-success" type='submit'>
          finalizar compra 🎉
        </button>
      </form>
    </div>
  )
}

export default Checkout
