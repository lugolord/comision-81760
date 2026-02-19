import ItemList from './ItemList'
import FetchProducts from './FetchProducts'
import { useFetch } from '../custom-hooks/useFetch'

function ItemListContainer () {
  const items = useFetch()

  return ( 
    <ItemList items={items} />
  )
}

export default ItemListContainer
