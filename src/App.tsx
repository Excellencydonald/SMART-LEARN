
import { useEffect, useState } from "react";
import {
  BrainCircuit,
  SpellCheck,
  CalendarDays,
  GraduationCap,
  BookOpen,
  ClipboardCheck,
  Layers,
  FileText,
  Menu,
  X,
  Moon,
  Sun,
  ArrowRight,
  BookMarked
} from "lucide-react";

type Theme = "light" | "dark";

const learningModules = [
  {
    title: "AI Tutor",
    description: "Learn with intelligent assistance.",
    icon: BrainCircuit
  },
  {
    title: "Spelling Bee",
    description: "Improve your spelling and vocabulary.",
    icon: SpellCheck
  },
  {
    title: "Study Planner",
    description: "Organise your study activities.",
    icon: CalendarDays
  },
  {
    title: "Departments",
    description: "Explore classes and subjects.",
    icon: GraduationCap
  },
  {
    title: "Lesson Notes",
    description: "Read and understand your lessons.",
    icon: BookOpen
  },
  {
    title: "Quiz & CBT",
    description: "Test your knowledge and progress.",
    icon: ClipboardCheck
  },
  {
    title: "Flashcards",
    description: "Revise important learning topics.",
    icon: Layers
  },
  {
    title: "PDF Reader",
    description: "Read your study documents.",
    icon: FileText
  },
  {
    title: "My Learning",
    description: "Continue where you stopped.",
    icon: BookMarked
  }
];

const examinations = [
  { title: "WAEC", letter: "W", color: "#6536A5" },
  { title: "NECO", letter: "N", color: "#16834B" },
  { title: "JAMB", letter: "J", color: "#1765B1" },
  { title: "NABTEB", letter: "N", color: "#B7791F" },
  { title: "GCE", letter: "G", color: "#C04B65" }
];

function ExamSymbol({
  letter,
  color
}: {
  letter: string;
  color: string;
}) {
  return (
    <svg
      width="58"
      height="58"
      viewBox="0 0 58 58"
      role="img"
      aria-label={`${letter} examination symbol`}
    >
      <rect
        x="2"
        y="2"
        width="54"
        height="54"
        rx="16"
        fill={color}
      />
      <rect
        x="7"
        y="7"
        width="44"
        height="44"
        rx="12"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1.5"
        opacity="0.65"
      />
      <text
        x="29"
        y="39"
        textAnchor="middle"
        fontSize="32"
        fontWeight="800"
        fontFamily="Arial, sans-serif"
        fill="#FFFFFF"
      >
        {letter}
      </text>
    </svg>
  );
}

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
            {theme === "light" ? (
              <Moon size={20} />
            ) : (
              <Sun size={20} />
            )}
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
              <article className="feature-card" key={module.title}>
                <div className="feature-icon">
                  <Icon size={24} strokeWidth={1.9} />
                </div>

                <h3>{module.title}</h3>
                <p>{module.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section
        className="dashboard examination-section"
        id="examinations"
      >
        <h2>Examination Centre</h2>

        <p className="section-description">
          Prepare for your examinations with practice and revision.
        </p>

        <div className="feature-grid">
          {examinations.map(exam => (
            <article className="feature-card exam-card" key={exam.title}>
              <div className="exam-logo">
                <ExamSymbol
                  letter={exam.letter}
                  color={exam.color}
                />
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
