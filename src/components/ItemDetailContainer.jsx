import { useState, useEffect } from 'react'
import { useParams } from 'react-router'
import ItemDetail from './ItemDetail'
import { getDetail } from '../firebase/db'
import Loader from './Loader'

function ItemDetailContainer () {
  const [item, setItem] = useState({
    name: '',
    price: 0,
    description: '',
    image: null
  })
  const { id } = useParams()
  
  useEffect(() => {
    getDetail(id)
    .then(detail => setItem(detail))
  }, [id])

  if (!item.name) {
    return <Loader />
  }

  return (
    <ItemDetail item={item} />
  )
}

export default ItemDetailContainer
