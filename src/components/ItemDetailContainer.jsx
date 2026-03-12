import { useState, useEffect } from 'react'
import { useParams } from 'react-router'
import ItemDetail from './ItemDetail'
import { getDetail } from '../firebase/db'

function ItemDetailContainer () {
  const [item, setItem] = useState({
    name: '',
    price: 0,
    description: '',
    image: null
  })
  const { id } = useParams()
  
  useEffect(() => {
    // fetch(`https://dummyjson.com/products/${id}`)
    //   .then(res => res.json())
    //   .then(data => setItem(data))
    
    getDetail(id)
    .then(detail => setItem(detail))
  }, [id])

  return (
    <ItemDetail item={item} />
  )
}

export default ItemDetailContainer
