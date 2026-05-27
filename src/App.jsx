import React from 'react'

function App() {
  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="logo">FQ Racer</div>
        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#drivers">Drivers</a>
          <a href="#teams">Teams</a>
          <a href="#schedule">Schedule</a>
          <a href="#contact">Contact</a>
        </nav>
        <button className="cta-button" style={{ padding: '0.5rem 1.5rem', fontSize: '0.8rem' }}>Join Now</button>
      </header>

      {/* Hero Section */}
      <section id="home" className="hero">
        <h1>Speed Beyond Limits</h1>
        <p>Experience the thrill of Formula Racing.</p>
        <button className="cta-button">View Championship</button>
      </section>

      {/* Stats Section */}
      <section className="stats">
        <div className="stat-card">
          <span className="stat-number">20</span>
          <span className="stat-label">Drivers</span>
        </div>
        <div className="stat-card">
          <span className="stat-number">10</span>
          <span className="stat-label">Teams</span>
        </div>
        <div className="stat-card">
          <span className="stat-number">24</span>
          <span className="stat-label">Races</span>
        </div>
        <div className="stat-card">
          <span className="stat-number">75</span>
          <span className="stat-label">Championships</span>
        </div>
      </section>

      {/* Featured Driver Section */}
      <section id="drivers" className="featured-driver">
        <div className="driver-image">
          <img src="https://images.unsplash.com/photo-1610444583737-293699709923?q=80&w=1974&auto=format&fit=crop" alt="Max Verstappen" />
        </div>
        <div className="driver-info">
          <span style={{ color: '#e10600', fontWeight: 'bold', textTransform: 'uppercase' }}>Featured Driver</span>
          <h2>Max Verstappen</h2>
          <p style={{ fontSize: '1.2rem', marginBottom: '2rem' }}>
            The reigning champion pushing the boundaries of what's possible on track.
          </p>
          <div className="driver-stats">
            <div>
              <h4 style={{ color: '#a0a0a0' }}>Team</h4>
              <p style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Red Bull Racing</p>
            </div>
            <div>
              <h4 style={{ color: '#a0a0a0' }}>Wins</h4>
              <p style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>12</p>
            </div>
            <div>
              <h4 style={{ color: '#a0a0a0' }}>Pole Positions</h4>
              <p style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>8</p>
            </div>
            <div>
              <h4 style={{ color: '#a0a0a0' }}>Podiums</h4>
              <p style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>18</p>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Races Section */}
      <section id="schedule" className="upcoming-races">
        <h2 className="section-title">Upcoming Races</h2>
        <div className="race-grid">
          {[
            { name: 'Monaco Grand Prix', date: 'May 24, 2026', location: 'Monte Carlo, Monaco' },
            { name: 'British Grand Prix', date: 'July 05, 2026', location: 'Silverstone, UK' },
            { name: 'Italian Grand Prix', date: 'September 06, 2026', location: 'Monza, Italy' }
          ].map((race, index) => (
            <div key={index} className="race-card">
              <div className="race-header">
                <div className="race-name">{race.name}</div>
              </div>
              <div className="race-details">
                <span>📅 {race.date}</span>
                <span>📍 {race.location}</span>
              </div>
              <div className="countdown">
                STARTS IN: 04d 12h 30m
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Teams Section */}
      <section id="teams" className="teams">
        <h2 className="section-title">The Grid</h2>
        <div className="team-grid">
          {['Red Bull Racing', 'Ferrari', 'Mercedes', 'McLaren'].map((team, index) => (
            <div key={index} className="team-card">
              <h3>{team}</h3>
              <p style={{ color: '#a0a0a0', marginTop: '1rem' }}>2026 Contender</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <h2 className="section-title">Race Experience</h2>
        <div className="feature-grid">
          {[
            { title: 'Live Timing', icon: '⏱️' },
            { title: 'Driver Standings', icon: '🏆' },
            { title: 'Constructor Standings', icon: '🏎️' },
            { title: 'Race Analytics', icon: '📊' }
          ].map((feature, index) => (
            <div key={index} className="feature-item">
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p style={{ color: '#a0a0a0', marginTop: '1rem' }}>
                Real-time data directly from the track.
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="footer">
        <div className="footer-content">
          <div className="footer-info">
            <div className="footer-logo">FQ Racer</div>
            <p style={{ color: '#a0a0a0' }}>The ultimate destination for Formula Racing enthusiasts.</p>
            <div className="social-links">
              <div className="social-icon">𝕏</div>
              <div className="social-icon">IG</div>
              <div className="social-icon">FB</div>
              <div className="social-icon">YT</div>
            </div>
          </div>
          <div className="quick-links">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#drivers">Drivers</a></li>
              <li><a href="#teams">Teams</a></li>
              <li><a href="#schedule">Schedule</a></li>
            </ul>
          </div>
          <div className="quick-links">
            <h4>Support</h4>
            <ul>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms of Service</a></li>
              <li><a href="#">Contact Us</a></li>
              <li><a href="#">FAQs</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 FQ Racer. All rights reserved. Not affiliated with FIA or Formula 1.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
