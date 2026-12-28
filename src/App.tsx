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
  Home,
  UserRound,
  Users,
  Plus,
  LogOut,
  Trash2,
  ChevronRight,
  BarChart3,
  ChevronDown,
  ChevronUp,
  Award,
  BookCheck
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
  | "My Learning"
  | "Parent Review";

type Profile = {
  id: string;
  name: string;
  schoolLevel: SchoolLevel;
  selectedClass: string;
  selectedSubjectsByClass: Record<string, string[]>;
  completedLessons: string[];
  quizResults: {
    subject: string;
    score: number;
    total: number;
    date: string;
  }[];
};

type Lesson = {
  id: string;
  subject: string;
  title: string;
  introduction: string;
  sections: {
    heading: string;
    content: string;
  }[];
  keyPoints: string[];
};

const PROFILES_KEY = "sl-profiles-v1";
const LEGACY_SUBJECTS_KEY = "sl-subject-selections";

const learningModules = [
  { title: "AI Tutor", description: "Learn with intelligent assistance.", icon: BrainCircuit },
  { title: "Spelling Bee", description: "Improve your spelling and vocabulary.", icon: SpellCheck },
  { title: "Study Planner", description: "Organise your study activities.", icon: CalendarDays },
  { title: "Departments", description: "Explore classes and subjects.", icon: GraduationCap },
  { title: "Lesson Notes", description: "Read and understand your lessons.", icon: BookOpen },
  { title: "Quiz & CBT", description: "Test your knowledge and progress.", icon: ClipboardCheck },
  { title: "Flashcards", description: "Revise important learning topics.", icon: Layers },
  { title: "PDF Reader", description: "Read your study documents.", icon: FileText },
  { title: "My Learning", description: "Continue where you stopped.", icon: BookMarked }
];

const examinations = [
  { title: "WAEC", image: "/waec.png", description: "Practice, revise and prepare." },
  { title: "NECO", image: "/neco.png", description: "Practice, revise and prepare." },
  { title: "JAMB", image: "/jamb.png", description: "Practice, revise and prepare." },
  { title: "NABTEB", image: "/nabteb.png", description: "Practice, revise and prepare." },
  { title: "GCE", image: null, description: "General Certificate of Education." }
];

const classes: Record<SchoolLevel, string[]> = {
  Primary: ["Primary 1", "Primary 2", "Primary 3", "Primary 4", "Primary 5", "Primary 6"],
  JSS: ["JSS 1", "JSS 2", "JSS 3"],
  SSS: ["SSS 1", "SSS 2", "SSS 3"]
};

const subjectLists: Record<SchoolLevel, string[]> = {
  Primary: [
    "English Studies", "Mathematics", "Basic Science", "Basic Technology",
    "Social Studies", "Civic Education", "Computer Studies",
    "Agricultural Science", "Home Economics",
    "Physical and Health Education", "Creative Arts",
    "Religious Studies", "National Values"
  ],
  JSS: [
    "English Studies", "Mathematics", "Basic Science", "Basic Technology",
    "Business Studies", "Social Studies", "Civic Education",
    "Computer Studies", "Agricultural Science", "Home Economics",
    "Physical and Health Education", "Cultural and Creative Arts",
    "French", "Christian Religious Studies", "Islamic Religious Studies",
    "Security Education"
  ],
  SSS: [
    "English Language", "Mathematics", "Civic Education", "Computer Studies",
    "Biology", "Chemistry", "Physics", "Further Mathematics",
    "Agricultural Science", "Economics", "Geography", "Government",
    "Literature in English", "Commerce", "Accounting",
    "Christian Religious Studies", "Islamic Studies", "Visual Arts",
    "Technical Drawing", "Food and Nutrition", "History"
  ]
};

/* ---------------- LESSON LIBRARY ---------------- */

const lessonLibrary: Lesson[] = [
  {
    id: "math-numbers",
    subject: "Mathematics",
    title: "Understanding Numbers",
    introduction: "Numbers are used to count, measure and describe quantities.",
    sections: [
      {
        heading: "Types of numbers",
        content: "Whole numbers include 0, 1, 2, 3 and other counting numbers. Fractions represent parts of a whole, while decimals use a decimal point to show parts of a whole."
      },
      {
        heading: "Place value",
        content: "A digit's position determines its value. In 352, the digit 3 represents 300, the digit 5 represents 50, and the digit 2 represents 2."
      },
      {
        heading: "Comparing numbers",
        content: "The greater than symbol (>) means a value is larger. The less than symbol (<) means a value is smaller. The equal symbol (=) means two values are the same."
      }
    ],
    keyPoints: [
      "Numbers help us count and measure.",
      "Place value depends on a digit's position.",
      "The symbols >, < and = compare values."
    ]
  },
  {
    id: "math-fractions",
    subject: "Mathematics",
    title: "Introduction to Fractions",
    introduction: "A fraction represents an equal part of a whole.",
    sections: [
      {
        heading: "Parts of a fraction",
        content: "A fraction has a numerator at the top and a denominator at the bottom. The numerator tells us how many parts we have, while the denominator tells us the total number of equal parts."
      },
      {
        heading: "Examples",
        content: "In 3/4, the numerator is 3 and the denominator is 4. This means three out of four equal parts."
      },
      {
        heading: "Equivalent fractions",
        content: "Equivalent fractions have the same value. For example, 1/2 and 2/4 represent the same amount."
      }
    ],
    keyPoints: [
      "The numerator is the top number.",
      "The denominator is the bottom number.",
      "Equivalent fractions have equal values."
    ]
  },
  {
    id: "english-parts",
    subject: "English Studies",
    title: "Parts of Speech",
    introduction: "Parts of speech are categories that describe how words function in sentences.",
    sections: [
      {
        heading: "Nouns",
        content: "A noun names a person, place, animal or thing. Examples include teacher, Lagos, dog and book."
      },
      {
        heading: "Verbs",
        content: "A verb expresses an action or state. Examples include run, write, think and become."
      },
      {
        heading: "Adjectives and adverbs",
        content: "An adjective describes a noun, while an adverb often describes a verb, adjective or another adverb."
      }
    ],
    keyPoints: [
      "Nouns name people, places, animals and things.",
      "Verbs express actions or states.",
      "Adjectives describe nouns.",
      "Adverbs provide additional information."
    ]
  },
  {
    id: "english-sentences",
    subject: "English Studies",
    title: "Introduction to Sentences",
    introduction: "A sentence is a group of words that expresses a complete thought.",
    sections: [
      {
        heading: "Sentence structure",
        content: "Many basic sentences contain a subject and a predicate. The subject tells us who or what the sentence is about. The predicate tells us something about the subject."
      },
      {
        heading: "Capital letters",
        content: "A sentence normally begins with a capital letter. Names of people and places also begin with capital letters."
      },
      {
        heading: "Punctuation",
        content: "A full stop ends a statement. A question mark ends a direct question. An exclamation mark expresses strong feeling."
      }
    ],
    keyPoints: [
      "A sentence expresses a complete thought.",
      "Sentences begin with capital letters.",
      "Punctuation helps make writing clear."
    ]
  },
  {
    id: "english-language-grammar",
    subject: "English Language",
    title: "Parts of Speech",
    introduction: "Parts of speech explain the different functions words perform in sentences.",
    sections: [
      {
        heading: "Nouns and pronouns",
        content: "Nouns name people, places, things and ideas. Pronouns replace nouns to avoid unnecessary repetition."
      },
      {
        heading: "Verbs and adjectives",
        content: "Verbs express actions or states. Adjectives describe or give more information about nouns and pronouns."
      },
      {
        heading: "Adverbs and conjunctions",
        content: "Adverbs modify verbs, adjectives or other adverbs. Conjunctions connect words, phrases or clauses."
      }
    ],
    keyPoints: [
      "Nouns name things and ideas.",
      "Pronouns replace nouns.",
      "Verbs express actions or states.",
      "Conjunctions connect parts of language."
    ]
  },
  {
    id: "science-living-things",
    subject: "Basic Science",
    title: "Living and Non-living Things",
    introduction: "Things around us can be grouped into living and non-living things.",
    sections: [
      {
        heading: "Living things",
        content: "Living things carry out life processes such as nutrition, respiration, growth, movement, reproduction and excretion."
      },
      {
        heading: "Non-living things",
        content: "Non-living things do not carry out all the life processes. Examples include rocks, tables and water."
      },
      {
        heading: "Examples around us",
        content: "Plants, animals and humans are living things. A chair and a stone are non-living things."
      }
    ],
    keyPoints: [
      "Living things carry out life processes.",
      "Plants and animals are living things.",
      "Rocks and tables are non-living things."
    ]
  },
  {
    id: "biology-cell",
    subject: "Biology",
    title: "The Cell",
    introduction: "The cell is the basic structural and functional unit of life.",
    sections: [
      {
        heading: "Cell membrane",
        content: "The cell membrane surrounds the cell and controls the movement of substances into and out of it."
      },
      {
        heading: "Cytoplasm",
        content: "The cytoplasm is the material inside the cell where many chemical reactions take place."
      },
      {
        heading: "Nucleus",
        content: "The nucleus contains genetic material and helps control the activities of many cells."
      },
      {
        heading: "Plant and animal cells",
        content: "Plant cells generally have a cell wall, chloroplasts and a large permanent vacuole. Animal cells do not have a cell wall or chloroplasts."
      }
    ],
    keyPoints: [
      "The cell is the basic unit of life.",
      "The membrane controls movement of substances.",
      "The nucleus contains genetic material.",
      "Plant cells have a cell wall."
    ]
  },
  {
    id: "chemistry-matter",
    subject: "Chemistry",
    title: "States of Matter",
    introduction: "Matter is anything that has mass and occupies space.",
    sections: [
      {
        heading: "Solids",
        content: "Solids have a definite shape and volume. Their particles are closely packed and vibrate around fixed positions."
      },
      {
        heading: "Liquids",
        content: "Liquids have a definite volume but take the shape of their container. Their particles can move past one another."
      },
      {
        heading: "Gases",
        content: "Gases have no fixed shape or volume. Their particles move freely and spread to fill available space."
      }
    ],
    keyPoints: [
      "Matter has mass and occupies space.",
      "Solids have a fixed shape and volume.",
      "Liquids have a fixed volume.",
      "Gases spread to fill their container."
    ]
  },
  {
    id: "physics-motion",
    subject: "Physics",
    title: "Introduction to Motion",
    introduction: "Motion occurs when an object changes its position over time relative to a reference point.",
    sections: [
      {
        heading: "Distance",
        content: "Distance is the total length of the path travelled by an object. Its SI unit is the metre (m)."
      },
      {
        heading: "Speed",
        content: "Speed describes how quickly an object covers distance. Average speed is calculated by dividing total distance by total time."
      },
      {
        heading: "Time",
        content: "Time measures the duration of an event. The SI unit of time is the second (s)."
      }
    ],
    keyPoints: [
      "Motion is a change in position over time.",
      "Distance is measured in metres.",
      "Speed = distance ÷ time.",
      "Time is measured in seconds."
    ]
  },
  {
    id: "economics-scarcity",
    subject: "Economics",
    title: "Introduction to Economics",
    introduction: "Economics studies how people make choices when resources are limited.",
    sections: [
      {
        heading: "Scarcity",
        content: "Scarcity means resources are limited in relation to people's wants."
      },
      {
        heading: "Choice",
        content: "Because resources are limited, individuals and societies must make choices about how to use them."
      },
      {
        heading: "Opportunity cost",
        content: "Opportunity cost is the value of the next best alternative given up when a choice is made."
      }
    ],
    keyPoints: [
      "Resources are limited.",
      "People must make choices.",
      "Opportunity cost is the next best alternative given up."
    ]
  },
  {
    id: "computer-intro",
    subject: "Computer Studies",
    title: "Introduction to Computers",
    introduction: "A computer is an electronic device that processes data to produce information.",
    sections: [
      {
        heading: "Input",
        content: "Input devices allow data and instructions to enter a computer. Examples include keyboards, mice and microphones."
      },
      {
        heading: "Processing",
        content: "The computer processes data according to instructions. The central processing unit (CPU) performs many important processing tasks."
      },
      {
        heading: "Output",
        content: "Output devices present processed information. Examples include monitors, printers and speakers."
      }
    ],
    keyPoints: [
      "Computers process data into information.",
      "Keyboards and mice are input devices.",
      "The CPU performs processing tasks.",
      "Monitors and printers are output devices."
    ]
  }
];

/* ---------------- HELPER FUNCTIONS ---------------- */

function createId() {
  return crypto.randomUUID?.() ||
    `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function loadProfiles(): Profile[] {
  try {
    const saved = localStorage.getItem(PROFILES_KEY);

    if (saved) {
      const parsed = JSON.parse(saved);

      if (Array.isArray(parsed)) {
        return parsed.map(profile => ({
          ...profile,
          selectedSubjectsByClass: profile.selectedSubjectsByClass || {},
          completedLessons: Array.isArray(profile.completedLessons)
            ? profile.completedLessons
            : [],
          quizResults: Array.isArray(profile.quizResults)
            ? profile.quizResults
            : []
        }));
      }
    }

    const oldSubjects = localStorage.getItem(LEGACY_SUBJECTS_KEY);

    if (oldSubjects) {
      const parsedSubjects = JSON.parse(oldSubjects);

      if (
        parsedSubjects &&
        typeof parsedSubjects === "object" &&
        Object.keys(parsedSubjects).length > 0
      ) {
        return [{
          id: createId(),
          name: "Student 1",
          schoolLevel: "Primary",
          selectedClass: "Primary 1",
          selectedSubjectsByClass: parsedSubjects,
          completedLessons: [],
          quizResults: []
        }];
      }
    }

    return [];
  } catch {
    return [];
  }
}

function getLessonKey(lesson: Lesson) {
  return `${lesson.subject}: ${lesson.title}`;
}

/* ---------------- MAIN APP ---------------- */

function App() {
  const [theme, setTheme] = useState<Theme>(() =>
    localStorage.getItem("sl-theme") === "dark" ? "dark" : "light"
  );

  const [profiles, setProfiles] = useState<Profile[]>(loadProfiles);
  const [activeProfileId, setActiveProfileId] = useState<string | null>(null);
  const [activePage, setActivePage] = useState<Page>("Dashboard");

  const [menuOpen, setMenuOpen] = useState(false);
  const [showAddProfile, setShowAddProfile] = useState(false);
  const [newProfileName, setNewProfileName] = useState("");
  const [expandedReviewId, setExpandedReviewId] = useState<string | null>(null);

  const [selectedLessonSubject, setSelectedLessonSubject] = useState("");
  const [activeLessonId, setActiveLessonId] = useState<string | null>(null);

  const activeProfile = profiles.find(
    profile => profile.id === activeProfileId
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("sl-theme", theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem(PROFILES_KEY, JSON.stringify(profiles));
  }, [profiles]);

  const toggleTheme = () => {
    setTheme(current => current === "light" ? "dark" : "light");
  };

  const navigateTo = (page: Page) => {
    setActivePage(page);
    setMenuOpen(false);

    if (page !== "Lesson Notes") {
      setActiveLessonId(null);
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const selectProfile = (id: string) => {
    setActiveProfileId(id);
    setActivePage("Dashboard");
    setShowAddProfile(false);
    setMenuOpen(false);
    setSelectedLessonSubject("");
    setActiveLessonId(null);
  };

  const switchUser = () => {
    setActiveProfileId(null);
    setActivePage("Dashboard");
    setMenuOpen(false);
    setShowAddProfile(false);
    setNewProfileName("");
    setExpandedReviewId(null);
    setSelectedLessonSubject("");
    setActiveLessonId(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const addProfile = () => {
    const name = newProfileName.trim();
    if (!name) return;

    const newProfile: Profile = {
      id: createId(),
      name,
      schoolLevel: "Primary",
      selectedClass: "Primary 1",
      selectedSubjectsByClass: {},
      completedLessons: [],
      quizResults: []
    };

    setProfiles(previous => [...previous, newProfile]);
    setNewProfileName("");
    setShowAddProfile(false);
    selectProfile(newProfile.id);
  };

  const deleteProfile = (id: string) => {
    const profile = profiles.find(item => item.id === id);
    if (!profile) return;

    const confirmed = window.confirm(
      `Delete the profile for ${profile.name}? Their locally saved learning data will also be deleted.`
    );

    if (!confirmed) return;

    setProfiles(previous => previous.filter(item => item.id !== id));

    if (activeProfileId === id) {
      setActiveProfileId(null);
    }

    if (expandedReviewId === id) {
      setExpandedReviewId(null);
    }
  };

  const updateActiveProfile = (updates: Partial<Profile>) => {
    if (!activeProfileId) return;

    setProfiles(previous =>
      previous.map(profile =>
        profile.id === activeProfileId
          ? { ...profile, ...updates }
          : profile
      )
    );
  };

  const changeLevel = (level: SchoolLevel) => {
    updateActiveProfile({
      schoolLevel: level,
      selectedClass: classes[level][0]
    });
  };

  const selectedLevel = activeProfile?.schoolLevel || "Primary";
  const selectedClass = activeProfile?.selectedClass || "Primary 1";
  const classKey = `${selectedLevel}-${selectedClass}`;

  const selectedSubjects =
    activeProfile?.selectedSubjectsByClass?.[classKey] || [];

  const availableSubjects = subjectLists[selectedLevel];

  const toggleSubject = (subject: string) => {
    if (!activeProfile) return;

    const current =
      activeProfile.selectedSubjectsByClass[classKey] || [];

    const updated = current.includes(subject)
      ? current.filter(item => item !== subject)
      : [...current, subject];

    updateActiveProfile({
      selectedSubjectsByClass: {
        ...activeProfile.selectedSubjectsByClass,
        [classKey]: updated
      }
    });
  };

  const removeAllSubjects = () => {
    if (!activeProfile) return;

    updateActiveProfile({
      selectedSubjectsByClass: {
        ...activeProfile.selectedSubjectsByClass,
        [classKey]: []
      }
    });
  };

  /* ---------------- LESSON NOTES LOGIC ---------------- */

  const profileLessons = lessonLibrary.filter(lesson =>
    selectedSubjects.includes(lesson.subject)
  );

  const lessonSubjects = Array.from(
    new Set(profileLessons.map(lesson => lesson.subject))
  );

  const visibleLessons = profileLessons.filter(
    lesson =>
      !selectedLessonSubject ||
      lesson.subject === selectedLessonSubject
  );

  const activeLesson = lessonLibrary.find(
    lesson => lesson.id === activeLessonId
  );

  const completedLessons = activeProfile?.completedLessons || [];

  const isLessonCompleted = (lesson: Lesson) =>
    completedLessons.includes(getLessonKey(lesson));

  const toggleLessonCompletion = (lesson: Lesson) => {
    const key = getLessonKey(lesson);
    const current = activeProfile?.completedLessons || [];

    const updated = current.includes(key)
      ? current.filter(item => item !== key)
      : [...current, key];

    updateActiveProfile({ completedLessons: updated });
  };

  const openLessonNotes = () => {
    setSelectedLessonSubject("");
    setActiveLessonId(null);
    navigateTo("Lesson Notes");
  };

  /* ---------------- PROFILE SELECTION ---------------- */

  const renderProfileSelection = () => (
    <section className="dashboard" style={{
      maxWidth: "850px",
      margin: "0 auto",
      paddingTop: "55px",
      paddingBottom: "60px"
    }}>
      <div style={{ textAlign: "center", marginBottom: "32px" }}>
        <div className="brand-icon" style={{
          margin: "0 auto 18px",
          width: "65px",
          height: "65px",
          fontSize: "30px"
        }}>
          S
        </div>

        <span className="eyebrow">WELCOME TO SMART LEARN</span>
        <h1 style={{ marginTop: "12px" }}>Choose Profile</h1>
        <p className="section-description">Who is learning today?</p>
      </div>

      {profiles.length > 0 && (
        <div className="feature-grid">
          {profiles.map(profile => (
            <article
              className="feature-card"
              key={profile.id}
              onClick={() => selectProfile(profile.id)}
              style={{ cursor: "pointer", position: "relative" }}
            >
              <div className="feature-icon">
                <UserRound size={27} />
              </div>

              <h3>{profile.name}</h3>
              <p>{profile.schoolLevel} · {profile.selectedClass}</p>

              <div style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginTop: "16px"
              }}>
                <span style={{
                  color: "var(--accent, #2563eb)",
                  fontWeight: 700,
                  fontSize: "13px"
                }}>
                  Select profile
                </span>
                <ChevronRight size={18} />
              </div>

              <button
                aria-label={`Delete ${profile.name} profile`}
                title="Delete profile"
                onClick={event => {
                  event.stopPropagation();
                  deleteProfile(profile.id);
                }}
                style={{
                  position: "absolute",
                  top: "12px",
                  right: "12px",
                  border: "none",
                  background: "transparent",
                  color: "#dc4545",
                  cursor: "pointer",
                  padding: "7px"
                }}
              >
                <Trash2 size={17} />
              </button>
            </article>
          ))}
        </div>
      )}

      {profiles.length === 0 && !showAddProfile && (
        <div className="feature-card" style={{
          textAlign: "center",
          marginBottom: "18px"
        }}>
          <Users size={35} />
          <h3>No profiles yet</h3>
          <p>Create a student profile to get started.</p>
        </div>
      )}

      {showAddProfile ? (
        <div className="feature-card" style={{ marginTop: "20px" }}>
          <h3>Create Student Profile</h3>
          <p>Enter the student's name to create their learning space.</p>

          <input
            autoFocus
            type="text"
            value={newProfileName}
            onChange={event => setNewProfileName(event.target.value)}
            onKeyDown={event => {
              if (event.key === "Enter") addProfile();
            }}
            placeholder="Enter student's name"
            maxLength={50}
            style={{
              width: "100%",
              boxSizing: "border-box",
              padding: "14px",
              marginTop: "12px",
              borderRadius: "10px",
              border: "1px solid var(--border, #dbe2ea)",
              background: "var(--card-bg, #ffffff)",
              color: "var(--text-color, inherit)",
              fontSize: "15px"
            }}
          />

          <div style={{
            display: "flex",
            gap: "10px",
            flexWrap: "wrap",
            marginTop: "14px"
          }}>
            <button
              onClick={addProfile}
              disabled={!newProfileName.trim()}
              style={{
                padding: "12px 18px",
                border: "none",
                borderRadius: "10px",
                background: "var(--accent, #2563eb)",
                color: "white",
                fontWeight: 700,
                cursor: "pointer",
                opacity: newProfileName.trim() ? 1 : 0.5
              }}
            >
              Create Profile
            </button>

            <button
              onClick={() => {
                setShowAddProfile(false);
                setNewProfileName("");
              }}
              style={{
                padding: "12px 18px",
                border: "1px solid var(--border, #dbe2ea)",
                borderRadius: "10px",
                background: "var(--card-bg, #ffffff)",
                color: "var(--text-color, inherit)",
                fontWeight: 700,
                cursor: "pointer"
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setShowAddProfile(true)}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "10px",
            width: "100%",
            padding: "17px",
            marginTop: "20px",
            borderRadius: "13px",
            border: "1px dashed var(--accent, #2563eb)",
            background: "var(--card-bg, #ffffff)",
            color: "var(--accent, #2563eb)",
            fontSize: "15px",
            fontWeight: 700,
            cursor: "pointer"
          }}
        >
          <Plus size={20} />
          Add Profile
        </button>
      )}

      <p style={{
        textAlign: "center",
        fontSize: "12px",
        opacity: 0.65,
        marginTop: "25px"
      }}>
        Profiles and learning information are saved on this device.
      </p>
    </section>
  );

  /* ---------------- DEPARTMENTS ---------------- */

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
              <CheckCircle2 size={15} style={{
                display: "inline",
                marginLeft: "5px",
                verticalAlign: "middle"
              }} />
            )}
          </button>
        ))}
      </div>

      <div style={{ marginTop: "24px" }}>
        <label htmlFor="class-select" style={{
          display: "block",
          fontWeight: 700,
          marginBottom: "10px"
        }}>
          Choose your class
        </label>

        <select
          id="class-select"
          value={selectedClass}
          onChange={event =>
            updateActiveProfile({ selectedClass: event.target.value })
          }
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

        {selectedSubjects.length > 0 && (
          <button
            onClick={openLessonNotes}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              width: "100%",
              marginTop: "20px",
              padding: "13px",
              border: "none",
              borderRadius: "10px",
              background: "var(--accent, #2563eb)",
              color: "#ffffff",
              fontWeight: 700,
              cursor: "pointer"
            }}
          >
            Open Lesson Notes <ArrowRight size={17} />
          </button>
        )}
      </div>
    </section>
  );

  /* ---------------- LESSON NOTES ---------------- */

  const renderLessonNotes = () => {
    if (!activeProfile) return null;

    if (selectedSubjects.length === 0) {
      return (
        <section className="dashboard">
          <div className="feature-card" style={{ textAlign: "center" }}>
            <BookOpen size={36} />
            <h2>Choose your subjects first</h2>
            <p>
              Visit Departments and select the subjects you want to study.
              Your lesson library will be organised around those subjects.
            </p>
            <button
              onClick={() => navigateTo("Departments")}
              style={{
                marginTop: "15px",
                padding: "13px 18px",
                border: "none",
                borderRadius: "10px",
                background: "var(--accent, #2563eb)",
                color: "#ffffff",
                fontWeight: 700,
                cursor: "pointer"
              }}
            >
              Choose Subjects <ArrowRight size={17} />
            </button>
          </div>
        </section>
      );
    }

    if (activeLesson) {
      const completed = isLessonCompleted(activeLesson);

      return (
        <section className="dashboard">
          <button
            onClick={() => setActiveLessonId(null)}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "11px 15px",
              borderRadius: "10px",
              border: "1px solid var(--border, #dbe2ea)",
              background: "var(--card-bg, #ffffff)",
              color: "var(--text-color, inherit)",
              fontWeight: 700,
              cursor: "pointer",
              marginBottom: "20px"
            }}
          >
            <ArrowLeft size={17} /> Back to lessons
          </button>

          <div className="feature-card">
            <span className="eyebrow">{activeLesson.subject}</span>

            <h2 style={{
              fontSize: "clamp(23px, 5vw, 32px)",
              marginTop: "12px"
            }}>
              {activeLesson.title}
            </h2>

            <p style={{
              fontSize: "15px",
              lineHeight: 1.8,
              marginTop: "14px"
            }}>
              {activeLesson.introduction}
            </p>

            <div style={{
              marginTop: "25px",
              display: "grid",
              gap: "20px"
            }}>
              {activeLesson.sections.map((section, index) => (
                <div key={section.heading}>
                  <h3 style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "9px",
                    fontSize: "17px"
                  }}>
                    <span style={{
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      width: "28px",
                      height: "28px",
                      borderRadius: "8px",
                      background: "var(--selected-bg, #eaf2ff)",
                      color: "var(--accent, #2563eb)",
                      fontSize: "13px"
                    }}>
                      {index + 1}
                    </span>
                    {section.heading}
                  </h3>

                  <p style={{
                    lineHeight: 1.85,
                    fontSize: "14px",
                    marginTop: "9px"
                  }}>
                    {section.content}
                  </p>
                </div>
              ))}
            </div>

            <div style={{
              marginTop: "28px",
              padding: "17px",
              borderRadius: "12px",
              background: "var(--selected-bg, #eaf2ff)"
            }}>
              <h3 style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                marginTop: 0
              }}>
                <CheckCircle2 size={19} />
                Key Points to Remember
              </h3>

              <ul style={{
                paddingLeft: "20px",
                marginBottom: 0
              }}>
                {activeLesson.keyPoints.map(point => (
                  <li key={point} style={{
                    fontSize: "14px",
                    lineHeight: 1.8,
                    marginBottom: "7px"
                  }}>
                    {point}
                  </li>
                ))}
              </ul>
            </div>

            <button
              onClick={() => toggleLessonCompletion(activeLesson)}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "9px",
                width: "100%",
                marginTop: "24px",
                padding: "15px",
                border: "none",
                borderRadius: "11px",
                background: completed
                  ? "#15803d"
                  : "var(--accent, #2563eb)",
                color: "#ffffff",
                fontWeight: 700,
                fontSize: "14px",
                cursor: "pointer"
              }}
            >
              <CheckCircle2 size={19} />
              {completed ? "Completed — Undo" : "Mark Lesson as Completed"}
            </button>

            <p style={{
              textAlign: "center",
              fontSize: "12px",
              opacity: 0.65,
              marginTop: "12px"
            }}>
              Your progress is saved in {activeProfile.name}'s profile on this device.
            </p>
          </div>
        </section>
      );
    }

    return (
      <section className="dashboard">
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: "12px"
        }}>
          <BookOpen size={27} />
          <h2>Lesson Notes</h2>
        </div>

        <p className="section-description">
          Choose a subject to explore its available lessons.
        </p>

        <div style={{
          marginTop: "18px",
          padding: "15px",
          borderRadius: "12px",
          background: "var(--selected-bg, #eaf2ff)",
          display: "flex",
          alignItems: "center",
          gap: "10px"
        }}>
          <UserRound size={19} />
          <span style={{ fontSize: "13px" }}>
            Learning as <strong>{activeProfile.name}</strong> · {selectedClass}
          </span>
        </div>

        <div style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "9px",
          marginTop: "22px"
        }}>
          <button
            onClick={() => setSelectedLessonSubject("")}
            style={{
              padding: "10px 14px",
              borderRadius: "22px",
              border: selectedLessonSubject === ""
                ? "2px solid var(--accent, #2563eb)"
                : "1px solid var(--border, #dbe2ea)",
              background: selectedLessonSubject === ""
                ? "var(--selected-bg, #eaf2ff)"
                : "var(--card-bg, #ffffff)",
              color: "var(--text-color, inherit)",
              fontWeight: 700,
              cursor: "pointer"
            }}
          >
            All subjects
          </button>

          {lessonSubjects.map(subject => (
            <button
              key={subject}
              onClick={() => setSelectedLessonSubject(subject)}
              style={{
                padding: "10px 14px",
                borderRadius: "22px",
                border: selectedLessonSubject === subject
                  ? "2px solid var(--accent, #2563eb)"
                  : "1px solid var(--border, #dbe2ea)",
                background: selectedLessonSubject === subject
                  ? "var(--selected-bg, #eaf2ff)"
                  : "var(--card-bg, #ffffff)",
                color: "var(--text-color, inherit)",
                fontWeight: 700,
                cursor: "pointer"
              }}
            >
              {subject}
            </button>
          ))}
        </div>

        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "10px",
          marginTop: "27px",
          marginBottom: "14px"
        }}>
          <h3 style={{ margin: 0 }}>Available lessons</h3>
          <span style={{
            fontSize: "12px",
            opacity: 0.7
          }}>
            {visibleLessons.length} lessons
          </span>
        </div>

        {visibleLessons.length > 0 ? (
          <div style={{
            display: "grid",
            gap: "12px"
          }}>
            {visibleLessons.map(lesson => {
              const completed = isLessonCompleted(lesson);

              return (
                <article
                  className="feature-card"
                  key={lesson.id}
                  onClick={() => setActiveLessonId(lesson.id)}
                  style={{
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: "13px"
                  }}
                >
                  <div className="feature-icon" style={{ flexShrink: 0 }}>
                    {completed
                      ? <CheckCircle2 size={23} />
                      : <BookOpen size={23} />}
                  </div>

                  <div style={{ flex: 1, minWidth: 0 }}>
                    <span style={{
                      fontSize: "11px",
                      color: "var(--accent, #2563eb)",
                      fontWeight: 700
                    }}>
                      {lesson.subject}
                    </span>

                    <h3 style={{
                      margin: "5px 0",
                      fontSize: "16px"
                    }}>
                      {lesson.title}
                    </h3>

                    <p style={{
                      fontSize: "12px",
                      margin: 0
                    }}>
                      {completed ? "Completed" : "Not completed"}
                    </p>
                  </div>

                  <ChevronRight size={20} />
                </article>
              );
            })}
          </div>
        ) : (
          <div className="feature-card" style={{ textAlign: "center" }}>
            <BookOpen size={32} />
            <h3>No prepared lessons yet</h3>
            <p>
              We haven't added notes for this subject yet.
              More lessons will be added to the library.
            </p>
          </div>
        )}

        <div className="feature-card" style={{ marginTop: "24px" }}>
          <h3>Your lesson progress</h3>

          <p>
            {completedLessons.length} lesson
            {completedLessons.length === 1 ? "" : "s"} completed in this profile.
          </p>

          <div style={{
            height: "9px",
            borderRadius: "10px",
            background: "var(--border, #dbe2ea)",
            overflow: "hidden",
            marginTop: "12px"
          }}>
            <div style={{
              height: "100%",
              width: `${
                profileLessons.length
                  ? Math.min(
                      100,
                      (profileLessons.filter(isLessonCompleted).length /
                        profileLessons.length) * 100
                    )
                  : 0
              }%`,
              background: "var(--accent, #2563eb)",
              borderRadius: "10px"
            }} />
          </div>

          <p style={{
            fontSize: "12px",
            marginTop: "9px"
          }}>
            {profileLessons.filter(isLessonCompleted).length} of {profileLessons.length} available lessons completed.
          </p>
        </div>
      </section>
    );
  };

  /* ---------------- PARENT REVIEW ---------------- */

  const renderParentReview = () => {
    const totalQuizzes = profiles.reduce(
      (total, profile) => total + (profile.quizResults?.length || 0),
      0
    );

    const totalLessons = profiles.reduce(
      (total, profile) => total + (profile.completedLessons?.length || 0),
      0
    );

    const totalSubjects = profiles.reduce(
      (total, profile) =>
        total +
        Object.values(profile.selectedSubjectsByClass || {})
          .reduce(
            (count, subjects) =>
              count + (Array.isArray(subjects) ? subjects.length : 0),
            0
          ),
      0
    );

    return (
      <section className="dashboard">
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
          marginBottom: "10px"
        }}>
          <Users size={28} />
          <h2>Parent Review</h2>
        </div>

        <p className="section-description">
          Review each student's subjects, completed lessons and recorded quiz performance.
        </p>

        <div className="feature-card" style={{ marginTop: "22px" }}>
          <div className="feature-icon">
            <BarChart3 size={25} />
          </div>

          <h3>Family overview</h3>
          <p>
            Summary of the learning information currently saved on this device.
          </p>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
            gap: "10px",
            marginTop: "18px"
          }}>
            {[
              { label: "Students", value: profiles.length },
              { label: "Subjects", value: totalSubjects },
              { label: "Lessons", value: totalLessons },
              { label: "Quizzes", value: totalQuizzes }
            ].map(item => (
              <div key={item.label} style={{
                padding: "14px 8px",
                textAlign: "center",
                borderRadius: "11px",
                background: "var(--selected-bg, #eaf2ff)"
              }}>
                <strong style={{
                  display: "block",
                  fontSize: "22px"
                }}>
                  {item.value}
                </strong>
                <span style={{ fontSize: "12px", opacity: 0.75 }}>
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        <h3 style={{ marginTop: "28px", marginBottom: "14px" }}>
          Individual student reports
        </h3>

        {profiles.length === 0 ? (
          <div className="feature-card">
            <Users size={30} />
            <h3>No student profiles</h3>
            <p>Create a profile to begin reviewing learning information.</p>
          </div>
        ) : (
          profiles.map(profile => {
            const subjectsByClass = profile.selectedSubjectsByClass || {};
            const lessonList = profile.completedLessons || [];
            const quizList = profile.quizResults || [];

            const subjectCount = Object.values(subjectsByClass)
              .reduce(
                (count, subjects) =>
                  count + (Array.isArray(subjects) ? subjects.length : 0),
                0
              );

            const validResults = quizList.filter(
              result =>
                Number.isFinite(result.score) &&
                Number.isFinite(result.total) &&
                result.total > 0
            );

            const percentages = validResults.map(
              result => (result.score / result.total) * 100
            );

            const averageScore = percentages.length
              ? percentages.reduce((sum, value) => sum + value, 0) /
                percentages.length
              : null;

            const bestScore = percentages.length
              ? Math.max(...percentages)
              : null;

            const isExpanded = expandedReviewId === profile.id;

            return (
              <article
                className="feature-card"
                key={profile.id}
                style={{ marginTop: "14px" }}
              >
                <div style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "12px"
                }}>
                  <div style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    minWidth: 0
                  }}>
                    <div className="feature-icon">
                      <UserRound size={23} />
                    </div>

                    <div>
                      <h3 style={{ margin: 0 }}>{profile.name}</h3>
                      <p style={{ margin: "5px 0 0" }}>
                        {profile.schoolLevel} · {profile.selectedClass}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() =>
                      setExpandedReviewId(isExpanded ? null : profile.id)
                    }
                    aria-label={
                      isExpanded
                        ? `Close ${profile.name} report`
                        : `Open ${profile.name} report`
                    }
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "5px",
                      padding: "9px",
                      border: "1px solid var(--border, #dbe2ea)",
                      borderRadius: "9px",
                      background: "var(--card-bg, #ffffff)",
                      color: "var(--text-color, inherit)",
                      cursor: "pointer"
                    }}
                  >
                    {isExpanded
                      ? <ChevronUp size={19} />
                      : <ChevronDown size={19} />}
                  </button>
                </div>

                <div style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                  gap: "8px",
                  marginTop: "20px"
                }}>
                  {[
                    { label: "Subjects", value: subjectCount },
                    { label: "Lessons", value: lessonList.length },
                    { label: "Quizzes", value: quizList.length }
                  ].map(item => (
                    <div key={item.label} style={{
                      padding: "12px 5px",
                      textAlign: "center",
                      borderRadius: "10px",
                      background: "var(--selected-bg, #eaf2ff)"
                    }}>
                      <strong style={{
                        display: "block",
                        fontSize: "20px"
                      }}>
                        {item.value}
                      </strong>
                      <span style={{
                        fontSize: "11px",
                        opacity: 0.75
                      }}>
                        {item.label}
                      </span>
                    </div>
                  ))}
                </div>

                {isExpanded && (
                  <div style={{
                    marginTop: "22px",
                    paddingTop: "20px",
                    borderTop: "1px solid var(--border, #dbe2ea)"
                  }}>
                    <h3 style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      fontSize: "16px"
                    }}>
                      <BarChart3 size={19} />
                      Learning summary
                    </h3>

                    <div style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                      gap: "10px",
                      marginTop: "13px"
                    }}>
                      <div style={{
                        padding: "13px",
                        borderRadius: "10px",
                        background: "var(--selected-bg, #eaf2ff)"
                      }}>
                        <span style={{ fontSize: "12px", opacity: 0.75 }}>
                          Average quiz score
                        </span>
                        <strong style={{
                          display: "block",
                          fontSize: "20px",
                          marginTop: "5px"
                        }}>
                          {averageScore === null
                            ? "—"
                            : `${averageScore.toFixed(1)}%`}
                        </strong>
                      </div>

                      <div style={{
                        padding: "13px",
                        borderRadius: "10px",
                        background: "var(--selected-bg, #eaf2ff)"
                      }}>
                        <span style={{ fontSize: "12px", opacity: 0.75 }}>
                          Best quiz score
                        </span>
                        <strong style={{
                          display: "block",
                          fontSize: "20px",
                          marginTop: "5px"
                        }}>
                          {bestScore === null
                            ? "—"
                            : `${bestScore.toFixed(1)}%`}
                        </strong>
                      </div>
                    </div>

                    <div style={{ marginTop: "22px" }}>
                      <h4 style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        marginBottom: "12px"
                      }}>
                        <GraduationCap size={18} />
                        Selected subjects by class
                      </h4>

                      {Object.entries(subjectsByClass).filter(
                        ([, subjects]) =>
                          Array.isArray(subjects) && subjects.length > 0
                      ).length === 0 ? (
                        <p style={{ fontSize: "13px", opacity: 0.7 }}>
                          No subjects have been selected yet.
                        </p>
                      ) : (
                        Object.entries(subjectsByClass).map(([className, subjects]) => {
                          if (!Array.isArray(subjects) || subjects.length === 0) {
                            return null;
                          }

                          return (
                            <div key={className} style={{
                              marginBottom: "14px",
                              padding: "13px",
                              borderRadius: "10px",
                              border: "1px solid var(--border, #dbe2ea)"
                            }}>
                              <strong style={{ fontSize: "13px" }}>
                                {className}
                              </strong>

                              <div style={{
                                display: "flex",
                                flexWrap: "wrap",
                                gap: "7px",
                                marginTop: "10px"
                              }}>
                                {subjects.map(subject => (
                                  <span key={subject} style={{
                                    padding: "7px 10px",
                                    borderRadius: "18px",
                                    background: "var(--selected-bg, #eaf2ff)",
                                    fontSize: "12px"
                                  }}>
                                    {subject}
                                  </span>
                                ))}
                              </div>
                            </div>
                          );
                        })
                      )}
                    </div>

                    <div style={{ marginTop: "22px" }}>
                      <h4 style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        marginBottom: "12px"
                      }}>
                        <BookCheck size={18} />
                        Completed lessons
                      </h4>

                      {lessonList.length === 0 ? (
                        <p style={{ fontSize: "13px", opacity: 0.7 }}>
                          No completed lessons have been recorded yet.
                        </p>
                      ) : (
                        <div style={{
                          display: "grid",
                          gap: "8px"
                        }}>
                          {lessonList.map((lesson, index) => (
                            <div key={`${lesson}-${index}`} style={{
                              display: "flex",
                              alignItems: "center",
                              gap: "9px",
                              padding: "10px",
                              borderRadius: "9px",
                              background: "var(--selected-bg, #eaf2ff)",
                              fontSize: "13px"
                            }}>
                              <CheckCircle2 size={17} />
                              <span>{lesson}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <div style={{ marginTop: "22px" }}>
                      <h4 style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        marginBottom: "12px"
                      }}>
                        <Award size={18} />
                        Quiz history
                      </h4>

                      {quizList.length === 0 ? (
                        <p style={{ fontSize: "13px", opacity: 0.7 }}>
                          No quiz results have been recorded yet.
                        </p>
                      ) : (
                        <div style={{
                          display: "grid",
                          gap: "10px"
                        }}>
                          {quizList.map((result, index) => {
                            const validTotal =
                              Number.isFinite(result.total) && result.total > 0;

                            const percentage = validTotal
                              ? (result.score / result.total) * 100
                              : null;

                            return (
                              <div key={`${result.subject}-${result.date}-${index}`} style={{
                                padding: "13px",
                                borderRadius: "10px",
                                border: "1px solid var(--border, #dbe2ea)"
                              }}>
                                <div style={{
                                  display: "flex",
                                  justifyContent: "space-between",
                                  gap: "10px",
                                  flexWrap: "wrap"
                                }}>
                                  <strong style={{ fontSize: "13px" }}>
                                    {result.subject}
                                  </strong>

                                  <strong style={{
                                    fontSize: "13px",
                                    color: "var(--accent, #2563eb)"
                                  }}>
                                    {result.score}/{result.total}
                                  </strong>
                                </div>

                                {percentage !== null && (
                                  <div style={{
                                    height: "7px",
                                    borderRadius: "10px",
                                    background: "var(--border, #dbe2ea)",
                                    overflow: "hidden",
                                    marginTop: "10px"
                                  }}>
                                    <div style={{
                                      height: "100%",
                                      width: `${Math.max(0, Math.min(100, percentage))}%`,
                                      borderRadius: "10px",
                                      background: "var(--accent, #2563eb)"
                                    }} />
                                  </div>
                                )}

                                <div style={{
                                  display: "flex",
                                  justifyContent: "space-between",
                                  gap: "8px",
                                  marginTop: "8px",
                                  fontSize: "12px",
                                  opacity: 0.7
                                }}>
                                  <span>{result.date || "Date not recorded"}</span>
                                  <span>
                                    {percentage === null
                                      ? "Percentage unavailable"
                                      : `${percentage.toFixed(1)}%`}
                                  </span>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>

                    <p style={{
                      fontSize: "12px",
                      opacity: 0.65,
                      marginTop: "20px"
                    }}>
                      CBT results and study-time reports will appear here
                      when those activities are implemented and begin saving data.
                    </p>
                  </div>
                )}

                <button
                  onClick={() =>
                    setExpandedReviewId(isExpanded ? null : profile.id)
                  }
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "8px",
                    width: "100%",
                    marginTop: "18px",
                    padding: "12px",
                    borderRadius: "10px",
                    border: "1px solid var(--border, #dbe2ea)",
                    background: "var(--card-bg, #ffffff)",
                    color: "var(--text-color, inherit)",
                    fontWeight: 700,
                    cursor: "pointer"
                  }}
                >
                  {isExpanded ? "Close student report" : "View full student report"}
                  {isExpanded ? <ChevronUp size={17} /> : <ArrowRight size={17} />}
                </button>
              </article>
            );
          })
        )}

        <p style={{
          fontSize: "12px",
          opacity: 0.65,
          marginTop: "20px"
        }}>
          Parent Review is available to anyone who can use this device.
          It does not have a password or PIN.
        </p>
      </section>
    );
  };

  /* ---------------- OTHER MODULES ---------------- */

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

        {activePage === "My Learning" ? (
          <>
            <div className="feature-card" style={{ marginTop: "22px" }}>
              <h3>Your current subjects</h3>
              <p>{selectedClass}</p>

              {selectedSubjects.length === 0 ? (
                <p>No subjects selected yet.</p>
              ) : (
                <div style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "8px",
                  marginTop: "12px"
                }}>
                  {selectedSubjects.map(subject => (
                    <span key={subject} style={{
                      padding: "8px 11px",
                      borderRadius: "18px",
                      background: "var(--selected-bg, #eaf2ff)",
                      fontSize: "13px"
                    }}>
                      {subject}
                    </span>
                  ))}
                </div>
              )}

              <button
                onClick={() => navigateTo("Departments")}
                style={{
                  marginTop: "17px",
                  padding: "11px 14px",
                  border: "1px solid var(--border, #dbe2ea)",
                  borderRadius: "9px",
                  background: "var(--card-bg, #ffffff)",
                  color: "var(--text-color, inherit)",
                  fontWeight: 700,
                  cursor: "pointer"
                }}
              >
                Manage Subjects
              </button>
            </div>

            <div className="feature-card" style={{ marginTop: "15px" }}>
              <h3>Completed lessons</h3>
              <p>{completedLessons.length} lessons completed.</p>
              <button
                onClick={openLessonNotes}
                style={{
                  marginTop: "12px",
                  padding: "12px 15px",
                  border: "none",
                  borderRadius: "9px",
                  background: "var(--accent, #2563eb)",
                  color: "#ffffff",
                  fontWeight: 700,
                  cursor: "pointer"
                }}
              >
                Continue Learning <ArrowRight size={16} />
              </button>
            </div>
          </>
        ) : (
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
              We will connect its actual functionality as we build each module.
            </p>
          </div>
        )}
      </section>
    );
  };

  /* ---------------- MAIN DISPLAY ---------------- */

  return (
    <main>
      <header className="topbar">
        <div
          className="brand"
          onClick={() => {
            if (activeProfile) navigateTo("Dashboard");
          }}
          style={{ cursor: "pointer" }}
        >
          <div className="brand-icon">S</div>
          <div>
            <h2>SMART LEARN</h2>
            <p>Learn at your pace.</p>
          </div>
        </div>

        <div className="header-actions">
          {activeProfile && (
            <button
              className="theme-button"
              onClick={switchUser}
              aria-label="Switch user"
              title="Switch User"
            >
              <Users size={19} />
            </button>
          )}

          <button
            className="theme-button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
          >
            {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
          </button>

          {activeProfile && (
            <button
              className="menu-button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          )}
        </div>
      </header>

      {menuOpen && activeProfile && (
        <nav className="mobile-menu">
          <a href="#" onClick={event => {
            event.preventDefault();
            navigateTo("Dashboard");
          }}>
            Dashboard
          </a>

          {learningModules.map(module => (
            <a
              href="#"
              key={module.title}
              onClick={event => {
                event.preventDefault();
                navigateTo(module.title as Page);
              }}
            >
              {module.title}
            </a>
          ))}

          <a href="#" onClick={event => {
            event.preventDefault();
            navigateTo("Parent Review");
          }}>
            Parent Review
          </a>

          <a href="#" onClick={event => {
            event.preventDefault();
            switchUser();
          }}>
            Switch User
          </a>

          <a
            href="#"
            onClick={event => {
              event.preventDefault();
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

      {!activeProfile ? (
        renderProfileSelection()
      ) : (
        <>
          <div style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "12px",
            flexWrap: "wrap",
            padding: "12px 5%",
            borderBottom: "1px solid var(--border, #dbe2ea)"
          }}>
            <div style={{
              display: "flex",
              alignItems: "center",
              gap: "9px"
            }}>
              <UserRound size={18} />
              <span style={{ fontSize: "13px" }}>
                Learning as <strong>{activeProfile.name}</strong>
              </span>
            </div>

            <button
              onClick={switchUser}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "7px",
                border: "1px solid var(--border, #dbe2ea)",
                background: "var(--card-bg, #ffffff)",
                color: "var(--text-color, inherit)",
                borderRadius: "9px",
                padding: "9px 12px",
                fontWeight: 700,
                cursor: "pointer"
              }}
            >
              <LogOut size={16} />
              Switch User
            </button>
          </div>

          {activePage === "Dashboard" ? (
            <>
              <section className="welcome">
                <span className="eyebrow">WELCOME TO SMART LEARN</span>

                <h1>
                  Learn at your <span>pace.</span>
                </h1>

                <p>
                  Welcome, {activeProfile.name}. Your learning journey starts here.
                </p>

                <a
                  className="start-button"
                  href="#dashboard"
                  onClick={event => {
                    event.preventDefault();
                    document.getElementById("dashboard")?.scrollIntoView({
                      behavior: "smooth"
                    });
                  }}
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
                      </article>
                    );
                  })}
                </div>

                <div
                  className="feature-card"
                  onClick={() => navigateTo("Parent Review")}
                  style={{
                    marginTop: "22px",
                    cursor: "pointer"
                  }}
                >
                  <div className="feature-icon">
                    <Users size={25} />
                  </div>

                  <h3>Parent Review</h3>
                  <p>Review learning profiles and their recorded progress.</p>

                  <span style={{
                    color: "var(--accent, #2563eb)",
                    fontSize: "13px",
                    fontWeight: 700
                  }}>
                    Open Parent Review <ArrowRight size={14} />
                  </span>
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
                : activePage === "Parent Review"
                  ? renderParentReview()
                  : activePage === "Lesson Notes"
                    ? renderLessonNotes()
                    : renderModulePage()}
            </>
          )}
        </>
      )}

      <footer>
        SMART LEARN © 2026
      </footer>
    </main>
  );
}

export default App;
