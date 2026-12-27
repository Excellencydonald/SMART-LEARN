
import { useEffect, useState } from "react";

type Theme = "light" | "dark";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem("sl-theme");
    return saved === "dark" ? "dark" : "light";
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("sl-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(current => current === "light" ? "dark" : "light");
  };

  return (
    <main>
      <header className="topbar">
        <div className="brand">
          <div className="brand-icon">S</div>
          <div>
            <h2>SMART LEARN</h2>
            <p>Learn at your pace.</p>
          </div>
        </div>

        <div className="header-actions">
          <button
            className="theme-button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
          >
            {theme === "light" ? "🌙" : "☀️"}
          </button>

          <button
            className="menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </header>

      {menuOpen && (
        <nav className="mobile-menu">
          <a href="#dashboard" onClick={() => setMenuOpen(false)}>Dashboard</a>
          <a href="#learning" onClick={() => setMenuOpen(false)}>Departments</a>
          <a href="#tutor" onClick={() => setMenuOpen(false)}>AI Tutor</a>
          <a href="#spelling" onClick={() => setMenuOpen(false)}>Spelling Bee</a>
          <a href="#planner" onClick={() => setMenuOpen(false)}>Study Planner</a>
        </nav>
      )}

      <section className="welcome">
        <span className="eyebrow">WELCOME TO SMART LEARN</span>
        <h1>Learn at your <span>pace.</span></h1>
        <p>Your journey to smarter learning starts here.</p>
        <a className="start-button" href="#dashboard">Start Learning →</a>
      </section>

      <section className="dashboard" id="dashboard">
        <h2>Your Learning Dashboard</h2>
        <p className="section-description">
          Everything you need to make learning easier.
        </p>

        <div className="feature-grid">
          <article className="feature-card" id="tutor">
            <div className="feature-icon">✦</div>
            <h3>AI Tutor</h3>
            <p>Learn with assistance</p>
          </article>

          <article className="feature-card" id="spelling">
            <div className="feature-icon">Aa</div>
            <h3>Spelling Bee</h3>
            <p>Improve your spelling</p>
          </article>

          <article className="feature-card" id="planner">
            <div className="feature-icon">▦</div>
            <h3>Study Planner</h3>
            <p>Organise your learning</p>
          </article>

          <article className="feature-card" id="learning">
            <div className="feature-icon">▤</div>
            <h3>Departments</h3>
            <p>Explore your subjects</p>
          </article>
        </div>
      </section>

      <section className="closing">
        <h2>Keep learning. Keep growing.</h2>
        <p>SMART LEARN • Education for everyone</p>
      </section>

      <footer>
        SMART LEARN © 2026
      </footer>
    </main>
  );
}

export default App;
