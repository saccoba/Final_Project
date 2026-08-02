import { NavLink } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="navbar">
      <NavLink className="brand" to="/">
        <span className="brand-icon">T</span>
        TechConnect Hub
      </NavLink>

      <div className="nav-links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/posts">Discussions</NavLink>
        <NavLink className="nav-create-button" to="/create">
          + Create Post
        </NavLink>
      </div>
    </nav>
  )
}

export default Navbar