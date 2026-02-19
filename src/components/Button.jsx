function Button ({ label, onClick }) {
  return (
    <button 
      className='bg-green-600 px-10 py-2 rounded-2xl mt-10 ml-10 hover:bg-red-500'
      onClick={onClick}
    >
      {label}
    </button>
  )
}

export default Button
