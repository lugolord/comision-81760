function EmptyCart ({ navigate }) {
  return (
    <div className='flex flex-col justify-center items-center mt-10'>
      <h2 className='text-2xl mb-3'>No tienes productos en el carrito 😔</h2>
      <button 
        className='btn btn-primary'
        onClick={() => navigate('/')}
      >
        volver a ver productos
      </button>
    </div>
  )
}

export default EmptyCart
