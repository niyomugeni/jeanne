function Sidebar({ currentPage, setCurrentPage, isLoggedIn, setIsLoggedIn, sidebarOpen, setSidebarOpen }) {
  const handleNavClick = (page) => {
    setCurrentPage(page)
    setSidebarOpen(false)
  }

  return (
    <>
      <div className={`sidebar-overlay ${sidebarOpen ? 'show' : ''}`} onClick={() => setSidebarOpen(false)}></div>
      <div className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="logo">
          <h2>TVET School</h2>
        </div>
        <nav>
          <button onClick={() => handleNavClick('home')} className={currentPage === 'home' ? 'active' : ''}>Home</button>
          <button onClick={() => handleNavClick('about')} className={currentPage === 'about' ? 'active' : ''}>About</button>
          <button onClick={() => handleNavClick('team')} className={currentPage === 'team' ? 'active' : ''}>Team</button>
          <button onClick={() => handleNavClick('contact')} className={currentPage === 'contact' ? 'active' : ''}>Contact</button>
        </nav>
        <div className="auth">
          <button onClick={() => setIsLoggedIn(false)} className="logout-btn">Logout</button>
        </div>
      </div>
    </>
  )
}

export default Sidebar
