import '../css/Navbar.css'


export default function Navbar(){
  return (
    <nav className="navbar">
      <div className="logo">
        Movie<span className='logo-part'>Search</span>
      </div>
      <ul className="links">
        <li> <a href="#">Home</a></li>
        <li> <a href="#">About</a></li>
        <li> <a href="#">Contact</a></li>
      </ul>

    </nav>
  )
}