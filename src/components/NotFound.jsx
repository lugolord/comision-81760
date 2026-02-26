import { Link } from 'react-router'

function NotFound () {
  return (
    <div>
      <h2>Esta ruta no existe 😔</h2>
      <Link to='/'>volver a home</Link>
    </div>
  )
}

export default NotFound
