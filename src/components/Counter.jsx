import { useState, useEffect } from 'react'

function Counter () {
  const [count, setCount] = useState(0)

  const handleSumar = () => setCount(count + 1)
  const handleRestar = () => setCount(count - 1)

  // useEffect(() => { // efecto
  //   console.log('hola')

  //   return () => { // funcion de limpieza/cleanup function
  //     console.log('se desmonto el counter')
  //   }
  // }, [count]) // array de dependencias

  // [] -> el efecto se ejecuta 1 sola vez, en el montaje
  // [a] -> el efecto se ejecuta en el montaje y cuando cambia el valor de "a"
  // se desmonta -> hacer la funcion de limpieza

  return (
    <div className='flex flex-col w-2/3 gap-3'>
      <p className='text-center'>{count}</p>
      <button 
        className='bg-green-500 px-5 py-2 rounded' 
        onClick={handleSumar}
      >
        sumar
      </button>
      <button className='bg-red-500 px-5 py-2 rounded' onClick={handleRestar}>restar</button>
    </div>
  )
}

export default Counter
