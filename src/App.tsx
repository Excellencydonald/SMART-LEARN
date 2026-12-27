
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
  BookMarked,
  CheckCircle2,
  BookOpenCheck,
  ArrowLeft,
  Home
} from "lucide-react";

type Theme = "light" | "dark";
type SchoolLevel = "Primary" | "JSS" | "SSS";

type Page =
  | "Dashboard"
  | "AI Tutor"
  | "Spelling Bee"
  | "Study Planner"
  | "Departments"
  | "Lesson Notes"
  | "Quiz & CBT"
  | "Flashcards"
  | "PDF Reader"
  | "My Learning";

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
  {
    title: "WAEC",
    image: "/waec.png",
    description: "Practice, revise and prepare."
  },
  {
    title: "NECO",
    image: "/neco.png",
    description: "Practice, revise and prepare."
  },
  {
    title: "JAMB",
    image: "/jamb.png",
    description: "Practice, revise and prepare."
  },
  {
    title: "NABTEB",
    image: "/nabteb.png",
    description: "Practice, revise and prepare."
  },
  {
    title: "GCE",
    image: null,
    description: "General Certificate of Education."
  }
];

const classes: Record<SchoolLevel, string[]> = {
  Primary: [
    "Primary 1",
    "Primary 2",
    "Primary 3",
    "Primary 4",
    "Primary 5",
    "Primary 6"
  ],
  JSS: ["JSS 1", "JSS 2", "JSS 3"],
  SSS: ["SSS 1", "SSS 2", "SSS 3"]
};

const subjectLists: Record<SchoolLevel, string[]> = {
  Primary: [
    "English Studies",
    "Mathematics",
    "Basic Science",
    "Basic Technology",
    "Social Studies",
    "Civic Education",
    "Computer Studies",
    "Agricultural Science",
    "Home Economics",
    "Physical and Health Education",
    "Creative Arts",
    "Religious Studies",
    "National Values"
  ],

  JSS: [
    "English Studies",
    "Mathematics",
    "Basic Science",
    "Basic Technology",
    "Business Studies",
    "Social Studies",
    "Civic Education",
    "Computer Studies",
    "Agricultural Science",
    "Home Economics",
    "Physical and Health Education",
    "Cultural and Creative Arts",
    "French",
    "Christian Religious Studies",
    "Islamic Religious Studies",
    "Security Education"
  ],

  SSS: [
    "English Language",
    "Mathematics",
    "Civic Education",
    "Computer Studies",
    "Biology",
    "Chemistry",
    "Physics",
    "Further Mathematics",
    "Agricultural Science",
    "Economics",
    "Geography",
    "Government",
    "Literature in English",
    "Commerce",
    "Accounting",
    "Christian Religious Studies",
    "Islamic Studies",
    "Visual Arts",
    "Technical Drawing",
    "Food and Nutrition",
    "History"
  ]
};

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activePage, setActivePage] = useState<Page>("Dashboard");

  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem("sl-theme");
    return saved === "dark" ? "dark" : "light";
  });

  const [selectedLevel, setSelectedLevel] =
    useState<SchoolLevel>("Primary");

  const [selectedClass, setSelectedClass] =
    useState("Primary 1");

  const [selectedSubjectsByClass, setSelectedSubjectsByClass] =
    useState<Record<string, string[]>>(() => {
      try {
        const saved = localStorage.getItem("sl-subject-selections");
        return saved ? JSON.parse(saved) : {};
      } catch {
        return {};
      }
    });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("sl-theme", theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem(
      "sl-subject-selections",
      JSON.stringify(selectedSubjectsByClass)
    );
  }, [selectedSubjectsByClass]);

  const toggleTheme = () => {
    setTheme(current =>
      current === "light" ? "dark" : "light"
    );
  };

  const navigateTo = (page: Page) => {
    setActivePage(page);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const changeLevel = (level: SchoolLevel) => {
    setSelectedLevel(level);
    setSelectedClass(classes[level][0]);
  };

  const classKey = `${selectedLevel}-${selectedClass}`;

  const selectedSubjects =
    selectedSubjectsByClass[classKey] || [];

  const availableSubjects = subjectLists[selectedLevel];

  const toggleSubject = (subject: string) => {
    setSelectedSubjectsByClass(previous => {
      const current = previous[classKey] || [];

      const updated = current.includes(subject)
        ? current.filter(item => item !== subject)
        : [...current, subject];

      return {
        ...previous,
        [classKey]: updated
      };
    });
  };

  const removeAllSubjects = () => {
    setSelectedSubjectsByClass(previous => ({
      ...previous,
      [classKey]: []
    }));
  };

  const renderDepartments = () => (
    <section className="dashboard">
      <div style={{
        display: "flex",
        alignItems: "center",
        gap: "12px",
        marginBottom: "8px"
      }}>
        <GraduationCap size={28} />
        <h2>Departments & Subjects</h2>
      </div>

      <p className="section-description">
        Choose your education level, class and the subjects you want to study.
      </p>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
        gap: "10px",
        marginTop: "22px"
      }}>
        {(["Primary", "JSS", "SSS"] as SchoolLevel[]).map(level => (
          <button
            key={level}
            onClick={() => changeLevel(level)}
            style={{
              padding: "14px 8px",
              borderRadius: "12px",
              border: selectedLevel === level
                ? "2px solid var(--accent, #2563eb)"
                : "1px solid var(--border, #dbe2ea)",
              background: selectedLevel === level
                ? "var(--selected-bg, #eaf2ff)"
                : "var(--card-bg, #ffffff)",
              color: "var(--text-color, inherit)",
              fontWeight: 700,
              cursor: "pointer",
              fontSize: "14px"
            }}
          >
            {level}
            {selectedLevel === level && (
              <CheckCircle2
                size={15}
                style={{
                  display: "inline",
                  marginLeft: "5px",
                  verticalAlign: "middle"
                }}
              />
            )}
          </button>
        ))}
      </div>

      <div style={{ marginTop: "24px" }}>
        <label
          htmlFor="class-select"
          style={{
            display: "block",
            fontWeight: 700,
            marginBottom: "10px"
          }}
        >
          Choose your class
        </label>

        <select
          id="class-select"
          value={selectedClass}
          onChange={event => setSelectedClass(event.target.value)}
          style={{
            width: "100%",
            padding: "14px",
            borderRadius: "10px",
            border: "1px solid var(--border, #dbe2ea)",
            background: "var(--card-bg, #ffffff)",
            color: "var(--text-color, #111827)",
            fontSize: "15px"
          }}
        >
          {classes[selectedLevel].map(schoolClass => (
            <option key={schoolClass} value={schoolClass}>
              {schoolClass}
            </option>
          ))}
        </select>
      </div>

      <div style={{ marginTop: "28px" }}>
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "10px",
          flexWrap: "wrap"
        }}>
          <div>
            <h3 style={{ margin: 0 }}>Available Subjects</h3>
            <p style={{
              margin: "6px 0 0",
              fontSize: "13px",
              opacity: 0.7
            }}>
              Select all the subjects you want to study.
            </p>
          </div>

          <span style={{
            fontSize: "13px",
            fontWeight: 700,
            color: "var(--accent, #2563eb)"
          }}>
            {selectedSubjects.length} selected
          </span>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(145px, 1fr))",
          gap: "10px",
          marginTop: "18px"
        }}>
          {availableSubjects.map(subject => {
            const isSelected = selectedSubjects.includes(subject);

            return (
              <label
                key={subject}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "9px",
                  padding: "13px 10px",
                  borderRadius: "10px",
                  border: isSelected
                    ? "1px solid var(--accent, #2563eb)"
                    : "1px solid var(--border, #dbe2ea)",
                  background: isSelected
                    ? "var(--selected-bg, #eaf2ff)"
                    : "var(--card-bg, #ffffff)",
                  cursor: "pointer",
                  fontSize: "13px",
                  fontWeight: isSelected ? 700 : 500
                }}
              >
                <input
                  type="checkbox"
                  checked={isSelected}
                  onChange={() => toggleSubject(subject)}
                  style={{
                    width: "17px",
                    height: "17px",
                    accentColor: "var(--accent, #2563eb)",
                    flexShrink: 0
                  }}
                />
                <span>{subject}</span>
              </label>
            );
          })}
        </div>
      </div>

      <div style={{
        marginTop: "28px",
        padding: "18px",
        borderRadius: "14px",
        border: "1px solid var(--border, #dbe2ea)",
        background: "var(--card-bg, #ffffff)"
      }}>
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "10px",
          flexWrap: "wrap"
        }}>
          <div>
            <h3 style={{
              margin: 0,
              display: "flex",
              alignItems: "center",
              gap: "8px"
            }}>
              <BookOpenCheck size={19} />
              My Selected Subjects
            </h3>

            <p style={{
              fontSize: "13px",
              opacity: 0.7,
              margin: "6px 0 0"
            }}>
              {selectedClass} · Saved on this device
            </p>
          </div>

          {selectedSubjects.length > 0 && (
            <button
              onClick={removeAllSubjects}
              style={{
                border: "none",
                background: "transparent",
                color: "#dc4545",
                fontWeight: 700,
                cursor: "pointer",
                padding: "8px"
              }}
            >
              Clear all
            </button>
          )}
        </div>

        {selectedSubjects.length === 0 ? (
          <p style={{
            marginTop: "18px",
            fontSize: "14px",
            opacity: 0.7
          }}>
            You haven't selected any subjects for this class yet.
          </p>
        ) : (
          <div style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "8px",
            marginTop: "16px"
          }}>
            {selectedSubjects.map(subject => (
              <span
                key={subject}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "7px",
                  padding: "8px 11px",
                  borderRadius: "20px",
                  background: "var(--selected-bg, #eaf2ff)",
                  fontSize: "13px",
                  fontWeight: 600
                }}
              >
                {subject}
                <button
                  onClick={() => toggleSubject(subject)}
                  aria-label={`Remove ${subject}`}
                  style={{
                    border: "none",
                    background: "transparent",
                    color: "inherit",
                    fontWeight: 800,
                    cursor: "pointer",
                    padding: 0
                  }}
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        )}

        <p style={{
          fontSize: "12px",
          opacity: 0.65,
          marginTop: "18px",
          marginBottom: 0
        }}>
          Your selections are saved automatically on this device.
        </p>
      </div>
    </section>
  );

  const renderModulePage = () => {
    const currentModule = learningModules.find(
      module => module.title === activePage
    );

    if (!currentModule) return null;

    const Icon = currentModule.icon;

    const descriptions: Record<string, string> = {
      "AI Tutor": "Get help understanding subjects, asking questions and learning new concepts.",
      "Spelling Bee": "Practise spelling, improve your vocabulary and learn the meanings of words.",
      "Study Planner": "Organise your study activities and keep track of your learning tasks.",
      "Lesson Notes": "Access lesson materials and study notes for your selected subjects.",
      "Quiz & CBT": "Test your understanding with quizzes and computer-based practice.",
      "Flashcards": "Create and review flashcards to help you remember important information.",
      "PDF Reader": "Open and read your learning documents in one place.",
      "My Learning": "Keep track of your selected subjects and continue your learning journey."
    };

    return (
      <section className="dashboard">
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: "14px",
          marginBottom: "20px"
        }}>
          <div className="feature-icon">
            <Icon size={27} />
          </div>

          <div>
            <h2 style={{ margin: 0 }}>{activePage}</h2>
            <p style={{
              margin: "5px 0 0",
              fontSize: "13px",
              opacity: 0.7
            }}>
              SMART LEARN
            </p>
          </div>
        </div>

        <p className="section-description">
          {descriptions[activePage]}
        </p>

        <div className="feature-card" style={{
          marginTop: "24px",
          cursor: "default"
        }}>
          <div className="feature-icon">
            <Icon size={30} />
          </div>

          <h3>{activePage} workspace</h3>

          <p>
            This page is ready for its dedicated learning features.
            We will build and connect its actual functionality step by step.
          </p>
        </div>
      </section>
    );
  };

  return (
    <main>
      <header className="topbar">
        <div
          className="brand"
          onClick={() => navigateTo("Dashboard")}
          style={{ cursor: "pointer" }}
        >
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
          <a href="#" onClick={() => navigateTo("Dashboard")}>
            Dashboard
          </a>

          {learningModules.map(module => (
            <a
              href="#"
              key={module.title}
              onClick={() => navigateTo(module.title as Page)}
            >
              {module.title}
            </a>
          ))}

          <a
            href="#"
            onClick={() => {
              navigateTo("Dashboard");
              setTimeout(() => {
                document.getElementById("examinations")?.scrollIntoView({
                  behavior: "smooth"
                });
              }, 100);
            }}
          >
            Examination Centre
          </a>
        </nav>
      )}

      {activePage === "Dashboard" ? (
        <>
          <section className="welcome">
            <span className="eyebrow">WELCOME TO SMART LEARN</span>

            <h1>
              Learn at your <span>pace.</span>
            </h1>

            <p>Your journey to smarter learning starts here.</p>

            <a
              className="start-button"
              href="#dashboard"
              onClick={() => navigateTo("Dashboard")}
            >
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
                    key={module.title}
                    onClick={() => navigateTo(module.title as Page)}
                    style={{ cursor: "pointer" }}
                  >
                    <div className="feature-icon">
                      <Icon size={24} strokeWidth={1.9} />
                    </div>

                    <h3>{module.title}</h3>
                    <p>{module.description}</p>

                    <span style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "5px",
                      marginTop: "8px",
                      color: "var(--accent, #2563eb)",
                      fontSize: "13px",
                      fontWeight: 600
                    }}>
                      Open module <ArrowRight size={14} />
                    </span>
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
                <article
                  className="feature-card exam-card"
                  key={exam.title}
                >
                  <div className="exam-logo">
                    {exam.image ? (
                      <img
                        src={exam.image}
                        alt={`${exam.title} official logo`}
                        className="exam-logo-image"
                        loading="lazy"
                        onError={event => {
                          event.currentTarget.style.display = "none";
                        }}
                      />
                    ) : (
                      <div className="gce-text-logo">
                        <GraduationCap size={32} />
                        <strong>GCE</strong>
                      </div>
                    )}
                  </div>

                  <h3>{exam.title}</h3>
                  <p>{exam.description}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="closing">
            <h2>Keep learning. Keep growing.</h2>
            <p>SMART LEARN • Education for everyone</p>
          </section>
        </>
      ) : (
        <>
          <div style={{
            padding: "20px 5%",
            maxWidth: "1100px",
            margin: "0 auto"
          }}>
            <button
              onClick={() => navigateTo("Dashboard")}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "11px 16px",
                borderRadius: "10px",
                border: "1px solid var(--border, #dbe2ea)",
                background: "var(--card-bg, #ffffff)",
                color: "var(--text-color, inherit)",
                fontWeight: 700,
                cursor: "pointer"
              }}
            >
              <ArrowLeft size={18} />
              Back to Dashboard
            </button>

            <button
              onClick={() => navigateTo("Dashboard")}
              aria-label="Home"
              style={{
                float: "right",
                display: "inline-flex",
                alignItems: "center",
                gap: "7px",
                padding: "11px 14px",
                borderRadius: "10px",
                border: "1px solid var(--border, #dbe2ea)",
                background: "var(--card-bg, #ffffff)",
                color: "var(--text-color, inherit)",
                fontWeight: 700,
                cursor: "pointer"
              }}
            >
              <Home size={17} />
              Home
            </button>
          </div>

          {activePage === "Departments"
            ? renderDepartments()
            : renderModulePage()}
        </>
      )}

      <footer>
        SMART LEARN © 2026
      </footer>
    </main>
  );
}

export default App;
