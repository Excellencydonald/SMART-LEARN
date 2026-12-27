
import { useState } from "react";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main>
      <header className="topbar">
        <div className="brand">
          <div className="brand-icon">S</div>
          <div>
            <h2>SMART LEARN</h2>
            <p>Learn at your pace</p>
          </div>
        </div>

        <button
          className="menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </header>

      {menuOpen && (
        <nav className="mobile-menu">
          <a href="#dashboard">Dashboard</a>
          <a href="#learning">My Learning</a>
          <a href="#tutor">AI Tutor</a>
          <a href="#exams">Examination Centre</a>
          <a href="#planner">Study Planner</a>
        </nav>
      )}

      <section className="welcome" id="dashboard">
        <span className="eyebrow">YOUR LEARNING JOURNEY STARTS HERE</span>
        <h1>Welcome to <span>SMART LEARN</span></h1>
        <p>
          Learn new things, practise your skills and prepare for your
          academic goals — all in one place.
        </p>
      </section>

      <section className="dashboard">
        <h2>Your Learning Space</h2>
        <p className="section-description">
          Everything you need to make learning easier.
        </p>

        <div className="feature-grid">
          <article className="feature-card" id="tutor">
            <div className="feature-icon">✦</div>
            <h3>AI Tutor</h3>
            <p>Get explanations and guidance as you learn.</p>
            <span>Coming soon</span>
          </article>

          <article className="feature-card" id="learning">
            <div className="feature-icon">▤</div>
            <h3>My Learning</h3>
            <p>Choose your class, subjects and learning materials.</p>
            <span>Coming soon</span>
          </article>

          <article className="feature-card">
            <div className="feature-icon">Aa</div>
            <h3>Spelling Bee</h3>
            <p>Build your spelling, vocabulary and pronunciation skills.</p>
            <span>Coming soon</span>
          </article>

          <article className="feature-card" id="planner">
            <div className="feature-icon">▦</div>
            <h3>Study Planner</h3>
            <p>Organise your study activities and learning goals.</p>
            <span>Coming soon</span>
          </article>

          <article className="feature-card" id="exams">
            <div className="feature-icon">✓</div>
            <h3>Examination Centre</h3>
            <p>Prepare for WAEC, NECO, JAMB, GCE and more.</p>
            <span>Coming soon</span>
          </article>
        </div>
      </section>

      <footer>
        SMART LEARN © 2026 · Learn at your pace.
      </footer>
    </main>
  );
}

export default App;
