import Counter from './Counter'

function ItemDetail ({ item }) {
  return (
    <div className='flex flex-col lg:flex-row mx-20 mt-10'>
      <div className='border flex bg-white rounded justify-center'>
        <img src={item.image} alt={item.name} />
      </div>
      <div>
        <h2 className='text-2xl font-bold'>{item.name}</h2>
        <p className='text-green-400'>$ {item.price}</p>
        <p>{item.description}</p>
        <Counter item={item} />
      </div>
    </div>
  )
}

export default ItemDetail
