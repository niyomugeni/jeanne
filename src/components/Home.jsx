function Home() {
  return (
    <div>
      <h1>Welcome to Excellence TVET School</h1>
      <p>Empowering students with practical skills for tomorrow's workforce. Our institution offers comprehensive technical and vocational education programs designed to prepare you for successful careers in high-demand industries.</p>
      <div className="trades-overview">
        <h2>Our Programs</h2>
        <div className="trade-cards">
          <div className="card">
            <h3>Software Development</h3>
            <p>Learn programming, web development, and software engineering</p>
          </div>
          <div className="card">
            <h3>Building Construction</h3>
            <p>Master carpentry, masonry, and construction management</p>
          </div>
          <div className="card">
            <h3>Automobile Technology</h3>
            <p>Gain expertise in automotive repair and maintenance</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home
