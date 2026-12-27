
import { useEffect, useState } from "react";
import {
  BrainCircuit,
  SpellCheck,
  CalendarDays,
  GraduationCap,
  BookOpen,
  ClipboardCheck,
  FileText,
  Layers,
  Menu,
  X,
  Moon,
  Sun,
  ArrowRight
} from "lucide-react";

type Theme = "light" | "dark";

const learningModules = [
  {
    title: "AI Tutor",
    description: "Learn with intelligent assistance.",
    icon: BrainCircuit,
    id: "tutor"
  },
  {
    title: "Spelling Bee",
    description: "Build your spelling and vocabulary.",
    icon: SpellCheck,
    id: "spelling"
  },
  {
    title: "Study Planner",
    description: "Organise your study activities.",
    icon: CalendarDays,
    id: "planner"
  },
  {
    title: "Departments",
    description: "Explore classes and subjects.",
    icon: GraduationCap,
    id: "departments"
  },
  {
    title: "Lesson Notes",
    description: "Read and understand your lessons.",
    icon: BookOpen,
    id: "notes"
  },
  {
    title: "Quiz & CBT",
    description: "Test your knowledge and progress.",
    icon: ClipboardCheck,
    id: "quiz"
  },
  {
    title: "Flashcards",
    description: "Review important learning topics.",
    icon: Layers,
    id: "flashcards"
  },
  {
    title: "PDF Reader",
    description: "Read your study documents.",
    icon: FileText,
    id: "pdf"
  }
];

const examinations = [
  { title: "WAEC", logo: "/logos/waec.png" },
  { title: "NECO", logo: "/logos/neco.png" },
  { title: "JAMB", logo: "/logos/jamb.png" },
  { title: "NABTEB", logo: "/logos/nabteb.png" },
  { title: "GCE", logo: "/logos/gce.png" }
];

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
    setTheme(current =>
      current === "light" ? "dark" : "light"
    );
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
            aria-label="Toggle theme"
          >
            {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
          </button>

          <button
            className="menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      {menuOpen && (
        <nav className="mobile-menu">
          <a href="#dashboard" onClick={() => setMenuOpen(false)}>
            Dashboard
          </a>
          <a href="#learning" onClick={() => setMenuOpen(false)}>
            Learning Modules
          </a>
          <a href="#examinations" onClick={() => setMenuOpen(false)}>
            Examination Centre
          </a>
        </nav>
      )}

      <section className="welcome">
        <span className="eyebrow">WELCOME TO SMART LEARN</span>
        <h1>
          Learn at your <span>pace.</span>
        </h1>
        <p>Your journey to smarter learning starts here.</p>
        <a className="start-button" href="#dashboard">
          Start Learning <ArrowRight size={17} />
        </a>
      </section>

      <section className="dashboard" id="dashboard">
        <h2>Your Learning Dashboard</h2>
        <p className="section-description">
          Everything you need to make learning easier.
        </p>

        <div className="feature-grid" id="learning">
          {learningModules.map(module => {
            const Icon = module.icon;

            return (
              <article
                className="feature-card"
                key={module.id}
              >
                <div className="feature-icon">
                  <Icon size={23} strokeWidth={1.9} />
                </div>

                <h3>{module.title}</h3>
                <p>{module.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="dashboard examination-section" id="examinations">
        <h2>Examination Centre</h2>
        <p className="section-description">
          Prepare for your examinations with practice and revision.
        </p>

        <div className="feature-grid">
          {examinations.map(exam => (
            <article className="feature-card exam-card" key={exam.title}>
              <div className="exam-logo">
                <img
                  src={exam.logo}
                  alt={`${exam.title} logo`}
                  onError={event => {
                    event.currentTarget.style.display = "none";
                  }}
                />
                <span>{exam.title}</span>
              </div>

              <h3>{exam.title}</h3>
              <p>Practice, revise and prepare.</p>
            </article>
          ))}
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
