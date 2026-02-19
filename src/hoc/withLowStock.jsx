export const withLowStock = (Component) => {
  function ComponentWithLowStock (props) {
    const stock = props.prod.stock
    
    return (
      <div className={`${stock < 30 ? 'opacity-50' : ''}`}>
        <Component {...props} />
      </div>
    )
  }

  return ComponentWithLowStock
}
