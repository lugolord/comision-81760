import { useState } from 'react'

function Counter () {
  const [count, setCount] = useState(0)

  const handleSumar = () => setCount(count + 1)
  const handleRestar = () => setCount(count - 1)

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
      >
        agregar al carrito
      </button>
    </div>
  )
}

export default Counter
