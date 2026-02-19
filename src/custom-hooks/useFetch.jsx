import { useState, useEffect } from 'react'

export const useFetch = (url) => {
  const [items, setItems] = useState([])
  
  useEffect(() => {
    fetch(url)
      .then(res => res.json())
      .then(data => setItems(data.products))
  }, [url])

  return items
}
