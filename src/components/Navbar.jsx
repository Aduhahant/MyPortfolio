function Navbar() {
  return (
    <header className="navbar">
      <a href="#about" className="logo" aria-label="Go to About Me">
        LHA<span>.</span>
      </a>

      <nav aria-label="Primary navigation">
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#robock">Project</a>
        <a href="#mechanics">Mechanics</a>
        <a href="#technical">Process</a>
      </nav>
    </header>
  )
}

export default Navbar
