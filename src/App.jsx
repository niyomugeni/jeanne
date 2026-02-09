import { useState } from 'react'
import './App.css'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './components/Home'
import About from './components/About'
import Team from './components/Team'
import Contact from './components/Contact'
import Login from './components/Login'

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [currentPage, setCurrentPage] = useState('home')
  const [showLogin, setShowLogin] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const renderContent = () => {
    switch(currentPage) {
      case 'home':
        return <Home />
      case 'about':
        return <About />
      case 'team':
        return <Team />
      case 'contact':
        return <Contact />
      default:
        return <div>Page not found</div>
    }
  }

  return (
    <div className="app">
      {!isLoggedIn ? (
        <Login setIsLoggedIn={setIsLoggedIn} setShowLogin={setShowLogin} />
      ) : (
        <>
          <Sidebar 
            currentPage={currentPage} 
            setCurrentPage={setCurrentPage} 
            isLoggedIn={isLoggedIn} 
            setIsLoggedIn={setIsLoggedIn}
            setShowLogin={setShowLogin}
            sidebarOpen={sidebarOpen}
            setSidebarOpen={setSidebarOpen}
          />
          <div className="main-content">
            <Header isLoggedIn={isLoggedIn} setSidebarOpen={setSidebarOpen} />
            <div className="content">
              {renderContent()}
            </div>
            <Footer />
          </div>
        </>
      )}
    </div>
  )
}

export default App
