import ItemList from './ItemList'
import { useState, useEffect } from 'react'
import { useParams } from 'react-router'
import { getProducts } from '../firebase/db'

function ItemListContainer () {
  const [items, setItems] = useState([])
  const { categoryName } = useParams()
    
  useEffect(() => {
    // const urlBase = 'https://dummyjson.com/products'
    // const urlCategories = `https://dummyjson.com/products/category/${categoryName}`
    
    // fetch(categoryName ? urlCategories : urlBase)
    //   .then(res => res.json())
    //   .then(data => setItems(data.products))
    
    getProducts()
      .then(prods => setItems(prods))
  }, [categoryName])

  return ( 
    <ItemList items={items} />
  )
}

export default ItemListContainer
