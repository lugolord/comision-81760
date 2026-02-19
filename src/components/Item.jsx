function Item ({ prod }) {
  return (
    <div className="card border bg-zinc-950 shadow-sm">
      <figure>
        <img
          src={prod.thumbnail}
          alt={prod.title} />
      </figure>
      <div className="card-body">
        <h2 className="card-title">{prod.title}</h2>
        <p>{prod.description}</p>
        <div className="card-actions justify-end">
          <button className="btn btn-primary">ver mas</button>
        </div>
      </div>
    </div>
  )
}

export default Item
