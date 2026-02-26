import { useState, useEffect } from 'react'
import { useParams } from 'react-router'
import ItemDetail from './ItemDetail'

function ItemDetailContainer () {
  const [item, setItem] = useState({
    title: '',
    price: 0,
    description: '',
    thumbnail: null
  })
  const { id } = useParams()
  
  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`)
      .then(res => res.json())
      .then(data => setItem(data))
  }, [id])

  return (
    <ItemDetail item={item} />
  )
}

export default ItemDetailContainer
