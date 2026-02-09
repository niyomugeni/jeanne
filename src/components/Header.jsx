function Header({ isLoggedIn, setSidebarOpen }) {
  return (
    <div className="header">
      <button className="hamburger" onClick={() => setSidebarOpen(true)}>
        <span></span>
        <span></span>
        <span></span>
      </button>
      <div className="header-title">
        <h1>Excellence TVET School Portal</h1>
      </div>
      <div className="user-status">
        {isLoggedIn ? <span>✓ Logged in</span> : <span>Guest</span>}
      </div>
    </div>
  )
}

export default Header
