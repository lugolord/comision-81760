import { useState, useContext } from 'react'
import { CartContext } from '../context/CartContext'
import toast from 'react-hot-toast'

function Counter ({ item }) {
  const [count, setCount] = useState(1)
  const { addToCart } = useContext(CartContext)

  const handleSumar = () => setCount(count + 1)
  const handleRestar = () => setCount(count - 1)
  const handleAddToCart = () => {
    addToCart({...item, count})
    toast('se agrego el producto al carrito!', {position: 'bottom-right'})
  }

  return (
    <div className='flex w-2/3 gap-3 mt-5'>
      <button 
        className='bg-black px-5 py-2 rounded' 
        onClick={handleSumar}
      >
        sumar
      </button>
      <p className='text-center'>{count}</p>
      <button 
        className='bg-white px-5 py-2 text-black rounded' 
        onClick={handleRestar}
        disabled={count === 1}
      >
        restar
      </button>
      <button 
        className='bg- px-5 py-2 bg-[#605dff] text-white rounded'
        onClick={handleAddToCart} 
      >
        agregar al carrito
      </button>
    </div>
  )
}

export default Counter
