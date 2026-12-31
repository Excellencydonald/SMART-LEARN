
import { useEffect, useState } from "react";
import {
  BrainCircuit, SpellCheck, CalendarDays, GraduationCap,
  BookOpen, ClipboardCheck, Layers, FileText, Menu, X,
  Moon, Sun, ArrowRight, BookMarked, CheckCircle2,
  BookOpenCheck, ArrowLeft, Home, Users, Plus, Trash2,
  UserRound, ChevronDown, ChevronLeft, ChevronRight,
  RotateCw, Volume2, Send, Trophy, Clock, Target,
  Download, Upload, Pencil, CircleCheck, CircleX,
  Library, NotebookPen, GraduationCap as Cap
} from "lucide-react";

type Theme = "light" | "dark";
type SchoolLevel = "Primary" | "JSS" | "SSS";
type Page =
  | "Dashboard" | "AI Tutor" | "Spelling Bee" | "Study Planner"
  | "Departments" | "Lesson Notes" | "Quiz & CBT" | "Flashcards"
  | "PDF Reader" | "My Learning" | "Parent Review" | "Examination Centre";

type QuizResult = {
  subject: string;
  score: number;
  total: number;
  date: string;
};

type Flashcard = {
  id: string;
  front: string;
  back: string;
  mastered: boolean;
};

type PlannerTask = {
  id: string;
  title: string;
  subject: string;
  dueDate: string;
  completed: boolean;
};

type TutorMessage = {
  role: "user" | "assistant";
  content: string;
};

type Profile = {
  id: string;
  name: string;
  schoolLevel: SchoolLevel;
  selectedClass: string;
  selectedSubjectsByClass: Record<string, string[]>;
  completedLessons: string[];
  quizResults: QuizResult[];
  flashcards?: Flashcard[];
  plannerTasks?: PlannerTask[];
  spellingStats?: { correct: number; attempts: number };
  tutorMessages?: TutorMessage[];
  pdfHistory?: string[];
};

type Lesson = {
  id: string;
  subject: string;
  title: string;
  introduction: string;
  sections: { heading: string; content: string }[];
  keyPoints: string[];
};

type Question = {
  id: string;
  subject: string;
  difficulty: string;
  question: string;
  options: string[];
  answer: number;
  explanation: string;
};

const PROFILES_KEY = "sl-profiles-v1";
const LEGACY_SUBJECTS_KEY = "sl-subject-selections";
const THEME_KEY = "sl-theme";

const AI_ENDPOINT =
  "https://text.pollinations.ai/openai";
const classes: Record<SchoolLevel, string[]> = {
  Primary: ["Primary 1", "Primary 2", "Primary 3", "Primary 4", "Primary 5", "Primary 6"],
  JSS: ["JSS 1", "JSS 2", "JSS 3"],
  SSS: ["SSS 1", "SSS 2", "SSS 3"]
};

const subjects: Record<SchoolLevel, string[]> = {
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
    "English Language", "Mathematics", "Civic Education",
    "Computer Studies", "Biology", "Chemistry", "Physics",
    "Further Mathematics", "Agricultural Science", "Economics",
    "Geography", "Government", "Literature in English", "Commerce",
    "Accounting", "Christian Religious Studies", "Islamic Studies",
    "Visual Arts", "Technical Drawing", "Food and Nutrition", "History"
  ]
};

const lessonLibrary: Lesson[] = [
  {
    id: "math-numbers",
    subject: "Mathematics",
    title: "Understanding Numbers",
    introduction: "Numbers are symbols used to represent quantities. Mathematics uses numbers to help us count, measure and solve everyday problems.",
    sections: [
      { heading: "Types of numbers", content: "Natural numbers are counting numbers such as 1, 2, 3 and 4. Whole numbers include zero. Integers include positive and negative whole numbers." },
      { heading: "Place value", content: "The position of a digit determines its value. In 352, the digit 3 represents three hundreds, 5 represents five tens and 2 represents two units." },
      { heading: "Comparing numbers", content: "The symbols greater than (>), less than (<) and equal to (=) are used to compare numbers." }
    ],
    keyPoints: ["Numbers represent quantities.", "Place value depends on digit position.", "Zero is a whole number.", "Numbers can be compared using mathematical symbols."]
  },
  {
    id: "math-fractions",
    subject: "Mathematics",
    title: "Introduction to Fractions",
    introduction: "A fraction represents part of a whole. It is written using a numerator and a denominator.",
    sections: [
      { heading: "Numerator and denominator", content: "The numerator is the top number. It tells us how many parts are being considered. The denominator is the bottom number and tells us the total number of equal parts." },
      { heading: "Examples", content: "In 3/4, 3 is the numerator and 4 is the denominator. It means three out of four equal parts." },
      { heading: "Equivalent fractions", content: "Equivalent fractions have the same value. For example, 1/2 and 2/4 represent the same amount." }
    ],
    keyPoints: ["A fraction represents part of a whole.", "The numerator is above the fraction line.", "The denominator is below the fraction line.", "Equivalent fractions have equal values."]
  },
  {
    id: "english-parts",
    subject: "English Studies",
    title: "Parts of Speech",
    introduction: "Parts of speech are categories of words based on the jobs they perform in sentences.",
    sections: [
      { heading: "Nouns", content: "A noun names a person, place, animal or thing. Examples include teacher, Lagos, dog and book." },
      { heading: "Verbs", content: "A verb expresses an action or state. Examples include run, write, think and is." },
      { heading: "Adjectives and adverbs", content: "An adjective describes a noun, while an adverb often describes a verb, adjective or another adverb." },
      { heading: "Other parts of speech", content: "Pronouns replace nouns. Prepositions show relationships. Conjunctions join words or clauses. Interjections express sudden feelings." }
    ],
    keyPoints: ["Nouns name things.", "Verbs express actions or states.", "Adjectives describe nouns.", "Adverbs give more information about actions."]
  },
  {
    id: "english-sentences",
    subject: "English Studies",
    title: "Introduction to Sentences",
    introduction: "A sentence is a group of words that expresses a complete thought.",
    sections: [
      { heading: "Sentence structure", content: "Many simple sentences contain a subject and a predicate. The subject tells us who or what the sentence is about." },
      { heading: "Types of sentences", content: "A declarative sentence makes a statement. An interrogative sentence asks a question. An imperative sentence gives a command. An exclamatory sentence expresses strong feeling." },
      { heading: "Punctuation", content: "A full stop ends a statement. A question mark ends a direct question. An exclamation mark can show strong emotion." }
    ],
    keyPoints: ["A sentence expresses a complete thought.", "Sentences begin with capital letters.", "Punctuation marks help make meaning clear."]
  },
  {
    id: "english-language-parts",
    subject: "English Language",
    title: "Parts of Speech",
    introduction: "English words are grouped into classes according to their functions.",
    sections: [
      { heading: "Major word classes", content: "Nouns, verbs, adjectives, adverbs, pronouns, prepositions, conjunctions and interjections are common word classes." },
      { heading: "Using words correctly", content: "Words should be chosen according to their meaning and grammatical function in a sentence." }
    ],
    keyPoints: ["Words perform different grammatical functions.", "A word's function depends on how it is used."]
  },
  {
    id: "science-living",
    subject: "Basic Science",
    title: "Living and Non-living Things",
    introduction: "Things around us can be grouped into living and non-living things.",
    sections: [
      { heading: "Living things", content: "Living things carry out life processes. Examples include plants, animals and human beings." },
      { heading: "Characteristics of living things", content: "Living things generally feed, respire, grow, move, reproduce, excrete and respond to stimuli." },
      { heading: "Non-living things", content: "Non-living things do not carry out all the life processes. Examples include rocks, chairs and water." }
    ],
    keyPoints: ["Living things carry out life processes.", "Plants and animals are living things.", "Non-living things do not carry out all life processes."]
  },
  {
    id: "biology-cell",
    subject: "Biology",
    title: "The Cell",
    introduction: "The cell is the basic structural and functional unit of life.",
    sections: [
      { heading: "Cell structure", content: "Many cells contain a cell membrane, cytoplasm and genetic material. Plant cells usually also have a cell wall, chloroplasts and a large vacuole." },
      { heading: "Cell membrane", content: "The cell membrane controls the movement of substances into and out of the cell." },
      { heading: "Nucleus", content: "In many cells, the nucleus contains genetic material and helps control cell activities." }
    ],
    keyPoints: ["The cell is the basic unit of life.", "The cell membrane controls movement of substances.", "Plant cells have a cell wall."]
  },
  {
    id: "chemistry-matter",
    subject: "Chemistry",
    title: "States of Matter",
    introduction: "Matter is anything that has mass and occupies space.",
    sections: [
      { heading: "Solids", content: "Solids have a definite shape and volume. Their particles are closely packed." },
      { heading: "Liquids", content: "Liquids have a definite volume but take the shape of their container." },
      { heading: "Gases", content: "Gases have no fixed shape or volume and spread to fill available space." },
      { heading: "Changes of state", content: "Melting changes a solid into a liquid. Freezing changes a liquid into a solid. Evaporation changes a liquid into gas." }
    ],
    keyPoints: ["Matter has mass and occupies space.", "The common states are solid, liquid and gas.", "Heating and cooling can change the state of matter."]
  },
  {
    id: "physics-motion",
    subject: "Physics",
    title: "Introduction to Motion",
    introduction: "Motion occurs when an object's position changes with time relative to a reference point.",
    sections: [
      { heading: "Distance and displacement", content: "Distance is the total length of the path travelled. Displacement is the change in position in a particular direction." },
      { heading: "Speed", content: "Average speed is calculated by dividing total distance by total time taken." },
      { heading: "Examples", content: "If a student travels 100 metres in 20 seconds, the average speed is 5 metres per second." }
    ],
    keyPoints: ["Motion is a change in position.", "Speed = distance ÷ time.", "Distance and displacement are different."]
  },
  {
    id: "economics-intro",
    subject: "Economics",
    title: "Introduction to Economics",
    introduction: "Economics studies how people and societies make choices when resources are limited.",
    sections: [
      { heading: "Scarcity", content: "Scarcity means resources are limited while human wants are many." },
      { heading: "Choice", content: "Because resources are limited, individuals and societies must make choices." },
      { heading: "Opportunity cost", content: "Opportunity cost is the next best alternative given up when a choice is made." }
    ],
    keyPoints: ["Resources are limited.", "People make choices.", "Opportunity cost is the next best alternative forgone."]
  },
  {
    id: "computer-intro",
    subject: "Computer Studies",
    title: "Introduction to Computers",
    introduction: "A computer is an electronic device that accepts data, processes it and produces information.",
    sections: [
      { heading: "Input", content: "Input devices allow users to enter data. Examples include keyboards, mice and scanners." },
      { heading: "Processing", content: "The computer processes data according to instructions." },
      { heading: "Output", content: "Output devices present information. Examples include monitors, printers and speakers." },
      { heading: "Storage", content: "Storage devices keep data and information for future use." }
    ],
    keyPoints: ["Computers accept and process data.", "Input devices enter data.", "Output devices present information.", "Storage keeps data."]
  }
];

const questionBank: Question[] = [
  { id: "q1", subject: "Mathematics", difficulty: "Easy", question: "What is the place value of 5 in 352?", options: ["5", "50", "500", "5000"], answer: 1, explanation: "The digit 5 is in the tens position, so its value is 50." },
  { id: "q2", subject: "Mathematics", difficulty: "Easy", question: "Which of these is a whole number?", options: ["-2", "0", "1/2", "2.5"], answer: 1, explanation: "Whole numbers include zero and positive counting numbers." },
  { id: "q3", subject: "Mathematics", difficulty: "Medium", question: "What is 1/2 expressed as an equivalent fraction with denominator 4?", options: ["1/4", "2/4", "3/4", "4/4"], answer: 1, explanation: "Multiply the numerator and denominator by 2 to get 2/4." },
  { id: "q4", subject: "English Studies", difficulty: "Easy", question: "Which word is a noun?", options: ["Quickly", "Beautiful", "Teacher", "Run"], answer: 2, explanation: "Teacher names a person, so it is a noun." },
  { id: "q5", subject: "English Studies", difficulty: "Easy", question: "Which punctuation mark ends a direct question?", options: ["Full stop", "Comma", "Question mark", "Colon"], answer: 2, explanation: "A question mark is used at the end of a direct question." },
  { id: "q6", subject: "English Language", difficulty: "Easy", question: "Which word is an adjective?", options: ["Beautiful", "Slowly", "Jump", "Under"], answer: 0, explanation: "Beautiful describes a noun, so it is an adjective." },
  { id: "q7", subject: "Basic Science", difficulty: "Easy", question: "Which of these is a living thing?", options: ["Stone", "Chair", "Plant", "Bottle"], answer: 2, explanation: "A plant is living and carries out life processes." },
  { id: "q8", subject: "Basic Science", difficulty: "Medium", question: "Which is a characteristic of living things?", options: ["Rusting", "Growth", "Breaking", "Melting"], answer: 1, explanation: "Growth is one of the characteristics of living things." },
  { id: "q9", subject: "Biology", difficulty: "Easy", question: "What is the basic structural unit of life?", options: ["Organ", "Tissue", "Cell", "System"], answer: 2, explanation: "The cell is the basic structural and functional unit of life." },
  { id: "q10", subject: "Chemistry", difficulty: "Easy", question: "Which state of matter has a fixed shape?", options: ["Gas", "Liquid", "Solid", "Vapour"], answer: 2, explanation: "A solid has a definite shape and volume." },
  { id: "q11", subject: "Physics", difficulty: "Easy", question: "How is average speed calculated?", options: ["Time ÷ distance", "Distance ÷ time", "Distance × time", "Mass ÷ time"], answer: 1, explanation: "Average speed equals total distance divided by total time." },
  { id: "q12", subject: "Economics", difficulty: "Easy", question: "What does scarcity mean?", options: ["Unlimited resources", "Limited resources", "No human wants", "Free goods only"], answer: 1, explanation: "Scarcity means resources are limited compared with wants." },
  { id: "q13", subject: "Computer Studies", difficulty: "Easy", question: "Which is an input device?", options: ["Monitor", "Printer", "Keyboard", "Speaker"], answer: 2, explanation: "A keyboard is used to enter data into a computer." }
];

const spellingWords = [
  { word: "Education", meaning: "The process of teaching and learning." },
  { word: "Knowledge", meaning: "Information and understanding gained through learning." },
  { word: "Environment", meaning: "The surroundings in which people, plants and animals live." },
  { word: "Mathematics", meaning: "The study of numbers, shapes, patterns and quantities." },
  { word: "Responsible", meaning: "Being trusted to do what is expected or required." },
  { word: "Necessary", meaning: "Needed or required." },
  { word: "Achievement", meaning: "Something successfully completed through effort." },
  { word: "Technology", meaning: "The use of scientific knowledge for practical purposes." },
  { word: "Opportunity", meaning: "A suitable chance to do something." },
  { word: "Communication", meaning: "The exchange of information, ideas or messages." }
];

const learningModules = [
  { title: "AI Tutor", description: "Ask questions and learn with AI.", icon: BrainCircuit },
  { title: "Spelling Bee", description: "Practise spelling and vocabulary.", icon: SpellCheck },
  { title: "Study Planner", description: "Organise your study activities.", icon: CalendarDays },
  { title: "Departments", description: "Choose your class and subjects.", icon: GraduationCap },
  { title: "Lesson Notes", description: "Read lessons and track progress.", icon: BookOpen },
  { title: "Quiz & CBT", description: "Test your knowledge.", icon: ClipboardCheck },
  { title: "Flashcards", description: "Create cards to revise topics.", icon: Layers },
  { title: "PDF Reader", description: "Open your study PDF documents.", icon: FileText },
  { title: "My Learning", description: "View your learning progress.", icon: BookMarked }
];

const examinations = [
  { name: "WAEC", image: "/waec.png", description: "West African examinations" },
  { name: "NECO", image: "/neco.png", description: "National examinations" },
  { name: "JAMB", image: "/jamb.png", description: "Tertiary admission practice" },
  { name: "NABTEB", image: "/nabteb.png", description: "Technical and business examinations" },
  { name: "GCE", image: "", description: "General Certificate of Education" }
];

function createId() {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function newProfile(name: string): Profile {
  return {
    id: createId(),
    name,
    schoolLevel: "SSS",
    selectedClass: "SSS 1",
    selectedSubjectsByClass: {},
    completedLessons: [],
    quizResults: [],
    flashcards: [],
    plannerTasks: [],
    spellingStats: { correct: 0, attempts: 0 },
    tutorMessages: [],
    pdfHistory: []
  };
}

function loadProfiles(): Profile[] {
  try {
    const saved = localStorage.getItem(PROFILES_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length) {
        return parsed.map((p: Profile) => ({
          ...p,
          selectedSubjectsByClass: p.selectedSubjectsByClass || {},
          completedLessons: p.completedLessons || [],
          quizResults: p.quizResults || [],
          flashcards: p.flashcards || [],
          plannerTasks: p.plannerTasks || [],
          spellingStats: p.spellingStats || { correct: 0, attempts: 0 },
          tutorMessages: p.tutorMessages || [],
          pdfHistory: p.pdfHistory || []
        }));
      }
    }
    const profile = newProfile("Student");
    const legacy = localStorage.getItem(LEGACY_SUBJECTS_KEY);
    if (legacy) {
      try {
        profile.selectedSubjectsByClass = JSON.parse(legacy);
      } catch { /* Ignore old invalid data. */ }
    }
    return [profile];
  } catch {
    return [newProfile("Student")];
  }
}

function getSubjectKey(level: SchoolLevel, selectedClass: string) {
  return `${level}-${selectedClass}`;
}

const panelStyle = (dark: boolean): React.CSSProperties => ({
  background: dark ? "#162235" : "#FFFFFF",
  border: `1px solid ${dark ? "#26364d" : "#E2E8F0"}`,
  borderRadius: 16,
  padding: 18
});

export default function App() {
  const [theme, setTheme] = useState<Theme>(() =>
    (localStorage.getItem(THEME_KEY) as Theme) || "light"
  );
  const [profiles, setProfiles] = useState<Profile[]>(loadProfiles);
  const [activeProfileId, setActiveProfileId] = useState(() =>
    localStorage.getItem("sl-active-profile") || ""
  );
  const [page, setPage] = useState<Page>("Dashboard");
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileMenu, setProfileMenu] = useState(false);
  const [newName, setNewName] = useState("");
  const [showAddProfile, setShowAddProfile] = useState(false);
  const [reviewId, setReviewId] = useState("");
  const [lessonSubject, setLessonSubject] = useState("All");
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  const [examName, setExamName] = useState("WAEC");

  const dark = theme === "dark";
  const bg = dark ? "#0B1220" : "#F8FAFC";
  const text = dark ? "#F1F5F9" : "#0F172A";
  const muted = dark ? "#A6B4C7" : "#64748B";
  const accent = dark ? "#38BDF8" : "#2563EB";
  const border = dark ? "#26364d" : "#E2E8F0";

  const activeProfile =
    profiles.find(p => p.id === activeProfileId) || profiles[0];

  useEffect(() => {
    localStorage.setItem(PROFILES_KEY, JSON.stringify(profiles));
  }, [profiles]);

  useEffect(() => {
    localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  useEffect(() => {
    if (activeProfile) {
      localStorage.setItem("sl-active-profile", activeProfile.id);
    }
  }, [activeProfile]);

  const updateProfile = (changes: Partial<Profile>) => {
    if (!activeProfile) return;
    setProfiles(old => old.map(p =>
      p.id === activeProfile.id ? { ...p, ...changes } : p
    ));
  };

  const go = (next: Page) => {
    setPage(next);
    setMenuOpen(false);
    setActiveLesson(null);
  };

  const selectedSubjects =
    activeProfile?.selectedSubjectsByClass?.[
      getSubjectKey(activeProfile.schoolLevel, activeProfile.selectedClass)
    ] || [];

  const buttonStyle: React.CSSProperties = {
    border: "none",
    borderRadius: 10,
    padding: "11px 15px",
    background: accent,
    color: "#FFFFFF",
    fontWeight: 700,
    cursor: "pointer",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 7
  };

  const secondaryStyle: React.CSSProperties = {
    border: `1px solid ${border}`,
    borderRadius: 10,
    padding: "10px 13px",
    background: dark ? "#1e2d42" : "#FFFFFF",
    color: text,
    cursor: "pointer",
    display: "inline-flex",
    alignItems: "center",
    gap: 7
  };

  const inputStyle: React.CSSProperties = {
    width: "100%",
    boxSizing: "border-box",
    padding: 12,
    borderRadius: 10,
    border: `1px solid ${border}`,
    background: dark ? "#0B1728" : "#FFFFFF",
    color: text,
    fontSize: 15
  };

  const card = (children: React.ReactNode, style?: React.CSSProperties) => (
    <div style={{ ...panelStyle(dark), ...style }}>{children}</div>
  );

  const heading = (title: string, description?: string) => (
    <div style={{ marginBottom: 20 }}>
      <h2 style={{ margin: "0 0 6px", fontSize: 24 }}>{title}</h2>
      {description && <p style={{ color: muted, margin: 0 }}>{description}</p>}
    </div>
  );

  const renderDashboard = () => (
    <>
      <div style={{
        background: dark ? "linear-gradient(135deg,#14243b,#12365a)" : "linear-gradient(135deg,#DBEAFE,#EFF6FF)",
        color: dark ? "#F1F5F9" : "#0F172A",
        borderRadius: 18,
        padding: 23,
        marginBottom: 22
      }}>
        <p style={{ fontWeight: 800, letterSpacing: 2, margin: "0 0 8px" }}>SMART LEARN</p>
        <h2 style={{ fontSize: 27, margin: "0 0 8px" }}>
          Learn at your pace.
        </h2>
        <p style={{ margin: "0 0 17px", opacity: .85 }}>
          Your journey to smarter learning starts here.
        </p>
        <button style={{ ...buttonStyle, background: dark ? "#38BDF8" : "#2563EB" }}
          onClick={() => go("Departments")}>
          Start Learning <ArrowRight size={17} />
        </button>
      </div>

      <h2 style={{ fontSize: 20, marginBottom: 13 }}>Learning Modules</h2>
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit,minmax(145px,1fr))",
        gap: 12
      }}>
        {learningModules.map(module => {
          const Icon = module.icon;
          return (
            <button key={module.title} onClick={() => go(module.title as Page)}
              style={{
                ...panelStyle(dark),
                color: text,
                textAlign: "left",
                cursor: "pointer",
                minHeight: 130
              }}>
              <div style={{
                width: 40, height: 40, borderRadius: 12,
                background: dark ? "#1e3a56" : "#EFF6FF",
                color: accent, display: "grid", placeItems: "center",
                marginBottom: 12
              }}>
                <Icon size={22} />
              </div>
              <strong>{module.title}</strong>
              <p style={{ color: muted, fontSize: 12, marginBottom: 0 }}>
                {module.description}
              </p>
            </button>
          );
        })}
      </div>

      <div style={{ marginTop: 18 }}>
        <button onClick={() => go("Parent Review")}
          style={{ ...secondaryStyle, width: "100%", justifyContent: "center" }}>
          <Users size={18} /> Parent Review
        </button>
      </div>

      <h2 style={{ fontSize: 20, margin: "25px 0 13px" }}>Examination Centre</h2>
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit,minmax(125px,1fr))",
        gap: 12
      }}>
        {examinations.map(exam => (
          <button key={exam.name} onClick={() => {
            setExamName(exam.name);
            go("Examination Centre");
          }} style={{
            ...panelStyle(dark),
            color: text,
            cursor: "pointer",
            textAlign: "center"
          }}>
            {exam.image ? (
              <img src={exam.image} alt={`${exam.name} logo`}
                style={{ width: 65, height: 55, objectFit: "contain", margin: "0 auto 8px" }}
                onError={e => { e.currentTarget.style.display = "none"; }} />
            ) : (
              <div style={{ fontSize: 26, fontWeight: 900, color: accent, margin: "10px 0" }}>
                GCE
              </div>
            )}
            <strong>{exam.name}</strong>
            <p style={{ fontSize: 11, color: muted }}>{exam.description}</p>
          </button>
        ))}
      </div>
    </>
  );

  const renderDepartments = () => {
    const level = activeProfile.schoolLevel;
    const availableClasses = classes[level];
    const availableSubjects = subjects[level];
    const current = activeProfile.selectedSubjectsByClass[
      getSubjectKey(level, activeProfile.selectedClass)
    ] || [];

    return (
      <>
        {heading("Departments", "Choose your school level, class and subjects.")}
        {card(
          <>
            <label style={{ fontWeight: 700 }}>School level</label>
            <select style={{ ...inputStyle, margin: "8px 0 16px" }}
              value={level}
              onChange={e => {
                const newLevel = e.target.value as SchoolLevel;
                updateProfile({
                  schoolLevel: newLevel,
                  selectedClass: classes[newLevel][0]
                });
              }}>
              {Object.keys(classes).map(x => <option key={x}>{x}</option>)}
            </select>
            <label style={{ fontWeight: 700 }}>Class</label>
            <select style={{ ...inputStyle, margin: "8px 0 16px" }}
              value={activeProfile.selectedClass}
              onChange={e => updateProfile({ selectedClass: e.target.value })}>
              {availableClasses.map(x => <option key={x}>{x}</option>)}
            </select>
            <h3>Select your subjects</h3>
            <div style={{ display: "grid", gap: 9 }}>
              {availableSubjects.map(subject => (
                <label key={subject} style={{
                  display: "flex", gap: 10, alignItems: "center",
                  padding: 10, border: `1px solid ${border}`, borderRadius: 9
                }}>
                  <input type="checkbox" checked={current.includes(subject)}
                    onChange={e => {
                      const updated = e.target.checked
                        ? [...current, subject]
                        : current.filter(s => s !== subject);
                      updateProfile({
                        selectedSubjectsByClass: {
                          ...activeProfile.selectedSubjectsByClass,
                          [getSubjectKey(level, activeProfile.selectedClass)]: updated
                        }
                      });
                    }} />
                  {subject}
                </label>
              ))}
            </div>
            <p style={{ color: muted, fontSize: 13 }}>
              {current.length} subject(s) selected.
            </p>
            <button style={buttonStyle} onClick={() => go("Lesson Notes")}>
              Continue to Lesson Notes <ArrowRight size={16} />
            </button>
          </>
        )}
      </>
    );
  };

  const renderLessons = () => {
    const filtered = lessonLibrary.filter(l =>
      (lessonSubject === "All" || l.subject === lessonSubject) &&
      (selectedSubjects.length === 0 || selectedSubjects.includes(l.subject))
    );

    if (activeLesson) {
      const key = `${activeLesson.subject}: ${activeLesson.title}`;
      const completed = activeProfile.completedLessons.includes(key);
      return (
        <>
          <button style={secondaryStyle} onClick={() => setActiveLesson(null)}>
            <ArrowLeft size={16} /> Back to lessons
          </button>
          <div style={{ marginTop: 17 }}>
            {heading(activeLesson.title, activeLesson.subject)}
            {card(
              <>
                <h3>Introduction</h3>
                <p style={{ lineHeight: 1.8 }}>{activeLesson.introduction}</p>
                {activeLesson.sections.map(section => (
                  <section key={section.heading} style={{ marginTop: 22 }}>
                    <h3>{section.heading}</h3>
                    <p style={{ lineHeight: 1.8 }}>{section.content}</p>
                  </section>
                ))}
                <h3 style={{ marginTop: 24 }}>Key Points</h3>
                <ul style={{ lineHeight: 1.9 }}>
                  {activeLesson.keyPoints.map(point => <li key={point}>{point}</li>)}
                </ul>
                <button style={buttonStyle} onClick={() => {
                  updateProfile({
                    completedLessons: completed
                      ? activeProfile.completedLessons.filter(x => x !== key)
                      : [...activeProfile.completedLessons, key]
                  });
                }}>
                  <CheckCircle2 size={17} />
                  {completed ? "Mark as not completed" : "Mark as completed"}
                </button>
              </>
            )}
          </div>
        </>
      );
    }

    return (
      <>
        {heading("Lesson Notes", "Read lessons and record your learning progress.")}
        <select style={{ ...inputStyle, marginBottom: 14 }}
          value={lessonSubject}
          onChange={e => setLessonSubject(e.target.value)}>
          <option value="All">All available subjects</option>
          {Array.from(new Set(lessonLibrary.map(l => l.subject))).map(s =>
            <option key={s}>{s}</option>
          )}
        </select>
        <div style={{ display: "grid", gap: 12 }}>
          {filtered.map(lesson => {
            const done = activeProfile.completedLessons.includes(
              `${lesson.subject}: ${lesson.title}`
            );
            return (
              <button key={lesson.id} onClick={() => setActiveLesson(lesson)}
                style={{ ...panelStyle(dark), color: text, textAlign: "left", cursor: "pointer" }}>
                <div style={{ display: "flex", justifyContent: "space-between", gap: 10 }}>
                  <div>
                    <strong>{lesson.title}</strong>
                    <p style={{ color: muted, margin: "6px 0 0", fontSize: 13 }}>
                      {lesson.subject}
                    </p>
                  </div>
                  {done && <CheckCircle2 color="#16A34A" />}
                </div>
              </button>
            );
          })}
          {filtered.length === 0 && card(
            <p style={{ color: muted }}>
              No lesson is available for this selection yet. More lessons can be added to the content library.
            </p>
          )}
        </div>
      </>
    );
  };

  const [quizSubject, setQuizSubject] = useState("Mathematics");
  const [quizDifficulty, setQuizDifficulty] = useState("All");
  const [quizCount, setQuizCount] = useState("5");
  const [quizQuestions, setQuizQuestions] = useState<Question[]>([]);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [quizSaved, setQuizSaved] = useState(false);

  const availableQuizQuestions = questionBank.filter(q =>
    q.subject === quizSubject &&
    (quizDifficulty === "All" || q.difficulty === quizDifficulty)
  );

  const startQuiz = () => {
    const selected = availableQuizQuestions.slice(0, Number(quizCount));
    if (!selected.length) return;
    setQuizQuestions(selected);
    setQuizAnswers({});
    setQuizIndex(0);
    setQuizFinished(false);
    setQuizSaved(false);
  };

  const finishQuiz = () => {
    if (quizFinished || !quizQuestions.length) return;
    setQuizFinished(true);
    if (!quizSaved) {
      const score = quizQuestions.filter(q => quizAnswers[q.id] === q.answer).length;
      updateProfile({
        quizResults: [
          ...activeProfile.quizResults,
          { subject: quizSubject, score, total: quizQuestions.length, date: new Date().toLocaleDateString() }
        ]
      });
      setQuizSaved(true);
    }
  };

  const renderQuiz = () => (
    <>
      {heading("Quiz & CBT", "Practise with questions and review your answers.")}
      {!quizQuestions.length ? card(
        <>
          <label>Subject</label>
          <select style={{ ...inputStyle, margin: "7px 0 14px" }}
            value={quizSubject} onChange={e => setQuizSubject(e.target.value)}>
            {Array.from(new Set(questionBank.map(q => q.subject))).map(s =>
              <option key={s}>{s}</option>
            )}
          </select>
          <label>Difficulty</label>
          <select style={{ ...inputStyle, margin: "7px 0 14px" }}
            value={quizDifficulty} onChange={e => setQuizDifficulty(e.target.value)}>
            <option>All</option><option>Easy</option><option>Medium</option><option>Hard</option>
          </select>
          <label>Number of questions</label>
          <select style={{ ...inputStyle, margin: "7px 0 14px" }}
            value={quizCount} onChange={e => setQuizCount(e.target.value)}>
            <option value="5">5 questions</option>
            <option value="10">10 questions</option>
            <option value="20">20 questions</option>
          </select>
          <p style={{ color: muted, fontSize: 13 }}>
            {availableQuizQuestions.length} practice question(s) available for this selection.
          </p>
          <button style={buttonStyle} disabled={!availableQuizQuestions.length}
            onClick={startQuiz}>
            Start Quiz <ArrowRight size={16} />
          </button>
          {!availableQuizQuestions.length && (
            <p style={{ color: muted }}>Question bank coming soon for this selection.</p>
          )}
        </>
      ) : quizFinished ? (
        <>
          <h2>Quiz completed!</h2>
          <h1 style={{ fontSize: 38, color: accent }}>
            {quizQuestions.filter(q => quizAnswers[q.id] === q.answer).length}
            /{quizQuestions.length}
          </h1>
          <p>Your result has been added to My Learning and Parent Review.</p>
          {quizQuestions.map((q, i) => (
            <div key={q.id} style={{ borderTop: `1px solid ${border}`, padding: "13px 0" }}>
              <strong>{i + 1}. {q.question}</strong>
              <p style={{ color: quizAnswers[q.id] === q.answer ? "#16A34A" : "#DC2626" }}>
                Your answer: {q.options[quizAnswers[q.id]] ?? "Not answered"}
              </p>
              <p style={{ color: muted }}>Correct answer: {q.options[q.answer]}</p>
              <p>{q.explanation}</p>
            </div>
          ))}
          <button style={buttonStyle} onClick={() => {
            setQuizQuestions([]);
            setQuizFinished(false);
            setQuizAnswers({});
          }}>Back to quiz setup</button>
        </>
      ) : (
        <>
          <p style={{ color: muted }}>
            Question {quizIndex + 1} of {quizQuestions.length}
          </p>
          <div style={{ height: 7, background: border, borderRadius: 8, marginBottom: 20 }}>
            <div style={{ width: `${((quizIndex + 1) / quizQuestions.length) * 100}%`, height: "100%", background: accent, borderRadius: 8 }} />
          </div>
          <h3>{quizQuestions[quizIndex].question}</h3>
          <div style={{ display: "grid", gap: 10 }}>
            {quizQuestions[quizIndex].options.map((option, i) => (
              <button key={option} onClick={() =>
                setQuizAnswers(old => ({ ...old, [quizQuestions[quizIndex].id]: i }))
              } style={{
                ...secondaryStyle,
                borderColor: quizAnswers[quizQuestions[quizIndex].id] === i ? accent : border,
                background: quizAnswers[quizQuestions[quizIndex].id] === i
                  ? dark ? "#15344c" : "#DBEAFE" : dark ? "#162235" : "#FFFFFF",
                textAlign: "left"
              }}>
                <strong>{String.fromCharCode(65 + i)}.</strong> {option}
              </button>
            ))}
          </div>
          <div style={{ display: "flex", gap: 9, marginTop: 20, flexWrap: "wrap" }}>
            <button style={secondaryStyle} disabled={quizIndex === 0}
              onClick={() => setQuizIndex(i => i - 1)}>
              <ChevronLeft size={16} /> Previous
            </button>
            {quizIndex < quizQuestions.length - 1 ? (
              <button style={buttonStyle} onClick={() => setQuizIndex(i => i + 1)}>
                Next <ChevronRight size={16} />
              </button>
            ) : (
              <button style={buttonStyle} onClick={finishQuiz}>Submit Quiz</button>
            )}
          </div>
        </>
            )}
    </>
  );

  const [flashFront, setFlashFront] = useState("");
  const [flashBack, setFlashBack] = useState("");
  const [flashIndex, setFlashIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const flashcards = activeProfile.flashcards || [];

  const renderFlashcards = () => (
    <>
      {heading("Flashcards", "Create revision cards and test your memory.")}
      {card(
        <>
          <h3>Create a flashcard</h3>
          <input style={{ ...inputStyle, marginBottom: 9 }}
            placeholder="Question or front of card"
            value={flashFront} onChange={e => setFlashFront(e.target.value)} />
          <textarea style={{ ...inputStyle, minHeight: 75 }}
            placeholder="Answer or back of card"
            value={flashBack} onChange={e => setFlashBack(e.target.value)} />
          <button style={{ ...buttonStyle, marginTop: 10 }}
            disabled={!flashFront.trim() || !flashBack.trim()}
            onClick={() => {
              updateProfile({
                flashcards: [...flashcards, {
                  id: createId(), front: flashFront.trim(),
                  back: flashBack.trim(), mastered: false
                }]
              });
              setFlashFront("");
              setFlashBack("");
            }}>
            <Plus size={16} /> Add card
          </button>
        </>
      )}
      <p style={{ color: muted }}>
        {flashcards.length} cards · {flashcards.filter(c => c.mastered).length} mastered
      </p>
      {flashcards.length > 0 && (
        <>
          <button onClick={() => setFlipped(v => !v)}
            style={{
              ...panelStyle(dark), color: text, width: "100%",
              minHeight: 180, cursor: "pointer", marginBottom: 12
            }}>
            <p style={{ color: muted, fontSize: 12 }}>
              {flipped ? "ANSWER" : "QUESTION"} · Tap to flip
            </p>
            <h2>{flipped ? flashcards[flashIndex]?.back : flashcards[flashIndex]?.front}</h2>
            <RotateCw color={accent} />
          </button>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <button style={secondaryStyle}
              onClick={() => { setFlashIndex(i => (i - 1 + flashcards.length) % flashcards.length); setFlipped(false); }}>
              <ChevronLeft size={16} /> Previous
            </button>
            <button style={secondaryStyle}
              onClick={() => { setFlashIndex(i => (i + 1) % flashcards.length); setFlipped(false); }}>
              Next <ChevronRight size={16} />
            </button>
            <button style={buttonStyle} onClick={() => {
              const id = flashcards[flashIndex].id;
              updateProfile({ flashcards: flashcards.map(c =>
                c.id === id ? { ...c, mastered: !c.mastered } : c
              ) });
            }}>
              {flashcards[flashIndex].mastered ? "Review again" : "I know this"}
            </button>
          </div>
        </>
      )}
      {flashcards.map(f => (
        <div key={f.id} style={{ ...panelStyle(dark), marginTop: 10 }}>
          <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
            <div>
              <strong>{f.front}</strong>
              <p style={{ color: muted, marginBottom: 0 }}>{f.mastered ? "Mastered" : "Needs revision"}</p>
            </div>
            <button style={secondaryStyle} onClick={() =>
              updateProfile({ flashcards: flashcards.filter(x => x.id !== f.id) })
            }><Trash2 size={16} /></button>
          </div>
        </div>
      ))}
    </>
  );

  const [taskTitle, setTaskTitle] = useState("");
  const [taskSubject, setTaskSubject] = useState("");
  const [taskDate, setTaskDate] = useState("");
  const tasks = activeProfile.plannerTasks || [];

  const renderPlanner = () => (
    <>
      {heading("Study Planner", "Plan your learning activities and keep track of them.")}
      {card(
        <>
          <h3>Add a study task</h3>
          <input style={{ ...inputStyle, marginBottom: 9 }}
            placeholder="What do you want to study?"
            value={taskTitle} onChange={e => setTaskTitle(e.target.value)} />
          <input style={{ ...inputStyle, marginBottom: 9 }}
            placeholder="Subject (optional)"
            value={taskSubject} onChange={e => setTaskSubject(e.target.value)} />
          <label>Due date</label>
          <input type="date" style={{ ...inputStyle, margin: "7px 0 12px" }}
            value={taskDate} onChange={e => setTaskDate(e.target.value)} />
          <button style={buttonStyle} disabled={!taskTitle.trim()}
            onClick={() => {
              updateProfile({ plannerTasks: [...tasks, {
                id: createId(), title: taskTitle.trim(),
                subject: taskSubject, dueDate: taskDate, completed: false
              }] });
              setTaskTitle("");
              setTaskSubject("");
              setTaskDate("");
            }}>
            <Plus size={16} /> Add task
          </button>
        </>
      )}
      <h3 style={{ marginTop: 20 }}>Your tasks</h3>
      {tasks.length === 0 && <p style={{ color: muted }}>No study tasks yet.</p>}
      {tasks.map(task => (
        <div key={task.id} style={{ ...panelStyle(dark), marginBottom: 10 }}>
          <div style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
            <input type="checkbox" checked={task.completed}
              onChange={e => updateProfile({
                plannerTasks: tasks.map(t =>
                  t.id === task.id ? { ...t, completed: e.target.checked } : t
                )
              })} />
            <div style={{ flex: 1 }}>
              <strong style={{ textDecoration: task.completed ? "line-through" : "none" }}>
                {task.title}
              </strong>
              <p style={{ color: muted, fontSize: 13, margin: "5px 0 0" }}>
                {task.subject || "General study"} {task.dueDate ? `· Due ${task.dueDate}` : ""}
              </p>
            </div>
            <button style={secondaryStyle} onClick={() =>
              updateProfile({ plannerTasks: tasks.filter(t => t.id !== task.id) })
            }><Trash2 size={15} /></button>
          </div>
        </div>
      ))}
    </>
  );

  const [wordIndex, setWordIndex] = useState(0);
  const [spellingAnswer, setSpellingAnswer] = useState("");
  const [spellingChecked, setSpellingChecked] = useState(false);
  const [spellingCorrect, setSpellingCorrect] = useState(false);

  const speakWord = () => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(spellingWords[wordIndex].word);
      utterance.lang = "en-GB";
      window.speechSynthesis.speak(utterance);
    }
  };

  const renderSpelling = () => (
    <>
      {heading("Spelling Bee", "Listen to a word, spell it and check your answer.")}
      {card(
        <>
          <p style={{ color: muted }}>Word {wordIndex + 1} of {spellingWords.length}</p>
          <div style={{ textAlign: "center", padding: "20px 0" }}>
            <Volume2 size={42} color={accent} />
            <h2>Listen to the word</h2>
            <button style={buttonStyle} onClick={speakWord}>
              <Volume2 size={17} /> Play word
            </button>
          </div>
          <input style={inputStyle}
            placeholder="Type the spelling here"
            value={spellingAnswer}
            disabled={spellingChecked}
            onChange={e => setSpellingAnswer(e.target.value)} />
          {!spellingChecked ? (
            <button style={{ ...buttonStyle, marginTop: 12 }}
              disabled={!spellingAnswer.trim()}
              onClick={() => {
                const correct = spellingAnswer.trim().toLowerCase() ===
                  spellingWords[wordIndex].word.toLowerCase();
                setSpellingCorrect(correct);
                setSpellingChecked(true);
                updateProfile({
                  spellingStats: {
                    correct: (activeProfile.spellingStats?.correct || 0) + (correct ? 1 : 0),
                    attempts: (activeProfile.spellingStats?.attempts || 0) + 1
                  }
                });
              }}>Check spelling</button>
          ) : (
            <div style={{ marginTop: 15 }}>
              <h3 style={{ color: spellingCorrect ? "#16A34A" : "#DC2626" }}>
                {spellingCorrect ? "Correct!" : "Not quite. The correct spelling is " + spellingWords[wordIndex].word}
              </h3>
              <p>{spellingWords[wordIndex].meaning}</p>
              <button style={buttonStyle} onClick={() => {
                setWordIndex(i => (i + 1) % spellingWords.length);
                setSpellingAnswer("");
                setSpellingChecked(false);
              }}>Next word <ArrowRight size={16} /></button>
            </div>
          )}
          <p style={{ color: muted, fontSize: 13 }}>
            Correct: {activeProfile.spellingStats?.correct || 0} /
            {activeProfile.spellingStats?.attempts || 0} attempts
          </p>
        </>
      )}
    </>
  );

  const [tutorQuestion, setTutorQuestion] = useState("");
  const [tutorSubject, setTutorSubject] = useState("");
  const [tutorLoading, setTutorLoading] = useState(false);
  const [tutorError, setTutorError] = useState("");
  const tutorMessages = activeProfile.tutorMessages || [];

  const askTutor = async () => {
  if (!tutorQuestion.trim() || tutorLoading) return;

  const question = tutorQuestion.trim();
  const subject = tutorSubject || selectedSubjects[0] || "General";

  const updatedMessages: TutorMessage[] = [
    ...tutorMessages,
    { role: "user", content: question }
  ];

  updateProfile({ tutorMessages: updatedMessages.slice(-30) });
  setTutorQuestion("");
  setTutorLoading(true);
  setTutorError("");

  try {
    const response = await fetch(AI_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "openai",
        messages: [
          {
            role: "system",
            content: `You are SMART LEARN AI Tutor.
Teach clearly and patiently.
Subject: ${subject}.
School level: ${activeProfile.schoolLevel}.
Class: ${activeProfile.selectedClass}.
Use simple explanations, examples and step-by-step teaching.
Help the student understand, not just memorize.
Keep responses appropriate for school students.`
          },
          ...updatedMessages.slice(-10).map(message => ({
            role: message.role,
            content: message.content
          }))
        ],
        temperature: 0.4,
        max_tokens: 1000
      })
    });

    const data = await response.json();

    if (!response.ok) {
      const errorMessage =
        data?.error?.message ||
        data?.error ||
        data?.message ||
        `Request failed (${response.status})`;

      throw new Error(
        typeof errorMessage === "string"
          ? errorMessage
          : JSON.stringify(errorMessage)
      );
    }

    const answer = data?.choices?.[0]?.message?.content;

    if (!answer || typeof answer !== "string") {
      throw new Error("The AI service returned no answer. Please try again.");
    }

    updateProfile({
      tutorMessages: [
        ...updatedMessages,
        { role: "assistant", content: answer }
      ].slice(-30)
    });

  } catch (error) {
    setTutorError(
      error instanceof Error
        ? error.message
        : "Unable to reach the AI Tutor. Please try again."
    );
  } finally {
    setTutorLoading(false);
  }
};
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || data.message || `Request failed (${response.status})`);
      }
      if (!data.answer || typeof data.answer !== "string") {
        throw new Error("The AI service returned no answer. Please try again.");
      }
      updateProfile({
        tutorMessages: [
          ...updatedMessages,
          { role: "assistant", content: data.answer }
        ].slice(-30)
      });
    } catch (error) {
      setTutorError(error instanceof Error ? error.message : "Unable to reach the AI Tutor.");
    } finally {
      setTutorLoading(false);
    }
  };

  const renderTutor = () => (
    <>
      {heading("AI Tutor", "Ask questions and get explanations for your schoolwork.")}
      <div style={{ ...panelStyle(dark), minHeight: 260, marginBottom: 12 }}>
        {tutorMessages.length === 0 && (
          <div style={{ textAlign: "center", padding: 25, color: muted }}>
            <BrainCircuit size={42} color={accent} />
            <h3>What would you like to learn?</h3>
            <p>Ask a question about a topic you are studying.</p>
          </div>
        )}
        {tutorMessages.map((message, i) => (
          <div key={i} style={{
            background: message.role === "user"
              ? dark ? "#1d4160" : "#DBEAFE"
              : dark ? "#0e1a2a" : "#F1F5F9",
            padding: 13, borderRadius: 12, marginBottom: 10,
            marginLeft: message.role === "user" ? 20 : 0
          }}>
            <strong style={{ fontSize: 12, color: accent }}>
              {message.role === "user" ? "YOU" : "SMART LEARN TUTOR"}
            </strong>
            <p style={{ whiteSpace: "pre-wrap", lineHeight: 1.7, marginBottom: 0 }}>
              {message.content}
            </p>
          </div>
        ))}
        {tutorLoading && <p style={{ color: muted }}>Tutor is preparing an answer...</p>}
      </div>
      {tutorError && (
        <p style={{ color: "#DC2626", fontSize: 13 }}>
          {tutorError}
        </p>
      )}
      <label>Subject</label>
      <select style={{ ...inputStyle, margin: "7px 0 10px" }}
        value={tutorSubject} onChange={e => setTutorSubject(e.target.value)}>
        <option value="">Choose automatically</option>
        {Array.from(new Set([...selectedSubjects, ...subjects[activeProfile.schoolLevel]])).map(s =>
          <option key={s}>{s}</option>
        )}
      </select>
      <textarea style={{ ...inputStyle, minHeight: 85 }}
        placeholder="Ask your question..."
        value={tutorQuestion}
        onChange={e => setTutorQuestion(e.target.value)} />
      <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
        <button style={buttonStyle} disabled={!tutorQuestion.trim() || tutorLoading}
          onClick={askTutor}>
          <Send size={16} /> {tutorLoading ? "Sending..." : "Ask Tutor"}
        </button>
        <button style={secondaryStyle} onClick={() => {
          updateProfile({ tutorMessages: [] });
          setTutorError("");
        }}>Clear chat</button>
      </div>
      <p style={{ color: muted, fontSize: 12, marginTop: 12 }}>
        Check important information with your teacher or textbook. AI answers can sometimes be incorrect.
      </p>
    </>
  );

  const [pdfUrl, setPdfUrl] = useState("");
  const [pdfName, setPdfName] = useState("");
  const [pdfError, setPdfError] = useState("");

  useEffect(() => {
    return () => {
      if (pdfUrl) URL.revokeObjectURL(pdfUrl);
    };
  }, [pdfUrl]);

  const renderPdf = () => (
    <>
      {heading("PDF Reader", "Open a PDF document stored on your device.")}
      {card(
        <>
          <label style={{ ...buttonStyle, cursor: "pointer" }}>
            <Upload size={17} /> Choose PDF
            <input type="file" accept="application/pdf" hidden
              onChange={e => {
                const file = e.target.files?.[0];
                if (!file) return;
                if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) {
                  setPdfError("Please select a PDF document.");
                  return;
                }
                if (pdfUrl) URL.revokeObjectURL(pdfUrl);
                setPdfUrl(URL.createObjectURL(file));
                setPdfName(file.name);
                setPdfError("");
                updateProfile({
                  pdfHistory: [file.name, ...(activeProfile.pdfHistory || []).filter(n => n !== file.name)].slice(0, 10)
                });
              }} />
          </label>
          {pdfError && <p style={{ color: "#DC2626" }}>{pdfError}</p>}
          {pdfName && <p style={{ color: muted }}>{pdfName}</p>}
        </>
      )}
      {pdfUrl && (
        <div style={{ marginTop: 14 }}>
          <iframe title="PDF document" src={pdfUrl}
            style={{ width: "100%", height: "65vh", border: `1px solid ${border}`, borderRadius: 10 }} />
        </div>
      )}
      {(activeProfile.pdfHistory || []).length > 0 && (
        <>
          <h3>Recently opened</h3>
          {(activeProfile.pdfHistory || []).map(name => (
            <p key={name} style={{ color: muted, fontSize: 13 }}>{name}</p>
          ))}
          <p style={{ color: muted, fontSize: 12 }}>
            Select the file again to reopen it. The app remembers its name, not the PDF file itself.
          </p>
        </>
      )}
    </>
  );

  const renderMyLearning = () => {
    const totalLessons = lessonLibrary.filter(l =>
      selectedSubjects.length === 0 || selectedSubjects.includes(l.subject)
    ).length;
    const completed = activeProfile.completedLessons.length;
    const results = activeProfile.quizResults;
    const average = results.length
      ? Math.round(results.reduce((sum, r) => sum + (r.total ? r.score / r.total * 100 : 0), 0) / results.length)
      : 0;
    return (
      <>
        {heading("My Learning", "Your personal learning activity and progress.")}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2,minmax(0,1fr))", gap: 10 }}>
          {[
            ["Subjects", selectedSubjects.length],
            ["Lessons completed", completed],
            ["Quizzes taken", results.length],
            ["Average quiz score", `${average}%`]
          ].map(([label, value]) => card(
            <>
              <p style={{ color: muted, fontSize: 12, margin: 0 }}>{label}</p>
              <h2 style={{ margin: "7px 0 0", color: accent }}>{value}</h2>
            </>
          ))}
        </div>
        <div style={{ ...panelStyle(dark), marginTop: 14 }}>
          <h3>Lesson progress</h3>
          <div style={{ height: 9, background: border, borderRadius: 9 }}>
            <div style={{
              width: `${totalLessons ? Math.min(100, completed / totalLessons * 100) : 0}%`,
              height: "100%", background: accent, borderRadius: 9
            }} />
          </div>
          <p style={{ color: muted, fontSize: 13 }}>
            {completed} completed lesson(s) out of {totalLessons} available in the library.
          </p>
        </div>
        <div style={{ ...panelStyle(dark), marginTop: 14 }}>
          <h3>Selected subjects</h3>
          {selectedSubjects.length
            ? selectedSubjects.map(s => <p key={s}>• {s}</p>)
            : <p style={{ color: muted }}>Choose subjects in Departments to see them here.</p>}
        </div>
        <div style={{ ...panelStyle(dark), marginTop: 14 }}>
          <h3>Recent quiz results</h3>
          {results.length ? [...results].reverse().slice(0, 10).map((r, i) => (
            <div key={i} style={{ padding: "9px 0", borderBottom: `1px solid ${border}` }}>
              <strong>{r.subject}</strong>
              <p style={{ color: muted, margin: "4px 0 0", fontSize: 13 }}>
                {r.score}/{r.total} · {r.date}
              </p>
            </div>
          )) : <p style={{ color: muted }}>No quiz results yet.</p>}
        </div>
        <div style={{ ...panelStyle(dark), marginTop: 14 }}>
          <h3>Achievements</h3>
          <p>{completed >= 1 ? "🏅 First lesson completed" : "📖 Complete a lesson to earn your first achievement."}</p>
          <p>{results.length >= 1 ? "🎯 First quiz completed" : "✏️ Complete a quiz to earn another achievement."}</p>
          <p>{flashcards.length >= 5 ? "🧠 Created five flashcards" : "🗂️ Create five flashcards to earn another achievement."}</p>
        </div>
      </>
    );
  };

  const renderParentReview = () => (
    <>
      {heading("Parent Review", "Review the learning activity saved on this device.")}
      <div style={{ ...panelStyle(dark), marginBottom: 14 }}>
        <h3>Family overview</h3>
        <p>Profiles: {profiles.length}</p>
        <p>Total completed lessons: {profiles.reduce((n, p) => n + p.completedLessons.length, 0)}</p>
        <p>Total quizzes: {profiles.reduce((n, p) => n + p.quizResults.length, 0)}</p>
      </div>
      {profiles.map(profile => {
        const expanded = reviewId === profile.id;
        const results = profile.quizResults || [];
        const average = results.length
          ? Math.round(results.reduce((sum, r) => sum + (r.total ? r.score / r.total * 100 : 0), 0) / results.length)
          : 0;
        return (
          <div key={profile.id} style={{ ...panelStyle(dark), marginBottom: 12 }}>
            <button onClick={() => setReviewId(expanded ? "" : profile.id)}
              style={{ width: "100%", border: 0, background: "transparent", color: text, textAlign: "left", cursor: "pointer" }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <div>
                  <strong>{profile.name}</strong>
                  <p style={{ color: muted, margin: "5px 0 0", fontSize: 12 }}>
                    {profile.schoolLevel} · {profile.selectedClass}
                  </p>
                </div>
                <ChevronDown />
              </div>
            </button>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 12, fontSize: 13 }}>
              <span>Lessons: {profile.completedLessons.length}</span>
              <span>Quizzes: {results.length}</span>
              <span>Average: {average}%</span>
            </div>
            {expanded && (
              <div style={{ marginTop: 15, borderTop: `1px solid ${border}`, paddingTop: 12 }}>
                <h4>Subjects by class</h4>
                {Object.entries(profile.selectedSubjectsByClass || {}).map(([key, list]) => (
                  <p key={key} style={{ fontSize: 13 }}>
                    <strong>{key}:</strong> {list.join(", ") || "None"}
                  </p>
                ))}
                <h4>Completed lessons</h4>
                {profile.completedLessons.length
                  ? profile.completedLessons.map(x => <p key={x} style={{ fontSize: 13 }}>✓ {x}</p>)
                  : <p style={{ color: muted }}>No completed lessons.</p>}
                <h4>Quiz history</h4>
                {results.length
                  ? results.map((r, i) => <p key={i} style={{ fontSize: 13 }}>{r.subject}: {r.score}/{r.total} · {r.date}</p>)
                  : <p style={{ color: muted }}>No quiz history.</p>}
              </div>
            )}
          </div>
        );
      })}
      <p style={{ color: muted, fontSize: 12 }}>
        Parent Review is stored locally on this device. It does not provide a separate online parent account.
      </p>
    </>
  );

  const renderExamCentre = () => (
    <>
      {heading("Examination Centre", "Choose an examination to explore practice preparation.")}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 15 }}>
        {examinations.map(exam => (
          <button key={exam.name} style={{
            ...(examName === exam.name ? buttonStyle : secondaryStyle)
          }} onClick={() => setExamName(exam.name)}>
            {exam.name}
          </button>
        ))}
      </div>
      {card(
        <>
          <div style={{ textAlign: "center", padding: 12 }}>
            <GraduationCap size={45} color={accent} />
            <h2>{examName} Preparation</h2>
            <p style={{ color: muted }}>
              Prepare by reviewing your subjects, studying lessons and practising questions.
            </p>
          </div>
          <h3>Recommended steps</h3>
          <ol style={{ lineHeight: 2 }}>
            <li>Choose your school subjects in Departments.</li>
            <li>Study the available Lesson Notes.</li>
            <li>Practise using Quiz & CBT.</li>
            <li>Use Flashcards to revise important ideas.</li>
          </ol>
          <p style={{ color: muted, fontSize: 12 }}>
            The current quiz bank contains general practice questions, not official past questions or official examination papers.
          </p>
          <button style={buttonStyle} onClick={() => go("Quiz & CBT")}>
            Open practice quiz <ArrowRight size={16} />
          </button>
        </>
      )}
    </>
  );

  const renderPage = () => {
    switch (page) {
      case "Dashboard": return renderDashboard();
      case "Departments": return renderDepartments();
      case "Lesson Notes": return renderLessons();
      case "Quiz & CBT": return renderQuiz();
      case "Flashcards": return renderFlashcards();
      case "Study Planner": return renderPlanner();
      case "Spelling Bee": return renderSpelling();
      case "AI Tutor": return renderTutor();
      case "PDF Reader": return renderPdf();
      case "My Learning": return renderMyLearning();
      case "Parent Review": return renderParentReview();
      case "Examination Centre": return renderExamCentre();
      default: return renderDashboard();
    }
  };

  if (!activeProfile) return <div style={{ padding: 20 }}>Loading profile...</div>;

  return (
    <div style={{
      minHeight: "100vh", background: bg, color: text,
      fontFamily: "Arial, sans-serif", transition: "background .2s"
    }}>
      <header style={{
        position: "sticky", top: 0, zIndex: 10,
        background: dark ? "#111D2E" : "#FFFFFF",
        borderBottom: `1px solid ${border}`,
        padding: "11px 15px",
        display: "flex", alignItems: "center",
        justifyContent: "space-between", gap: 10
      }}>
        <button onClick={() => go("Dashboard")}
          style={{ border: 0, background: "transparent", color: text, textAlign: "left", cursor: "pointer" }}>
          <strong style={{ color: accent, letterSpacing: 1 }}>SMART LEARN</strong>
          <div style={{ fontSize: 10, color: muted }}>Learn at your pace.</div>
        </button>
        <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
          <button style={secondaryStyle} onClick={() => setProfileMenu(v => !v)}>
            <UserRound size={16} />
            <span style={{ maxWidth: 75, overflow: "hidden", textOverflow: "ellipsis" }}>
              {activeProfile.name}
            </span>
            <ChevronDown size={14} />
          </button>
          <button style={secondaryStyle} aria-label="Toggle theme"
            onClick={() => setTheme(dark ? "light" : "dark")}>
            {dark ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <button style={secondaryStyle} aria-label="Open menu"
            onClick={() => setMenuOpen(v => !v)}>
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </header>

      {profileMenu && (
        <div style={{
          position: "sticky", top: 61, zIndex: 9,
          background: dark ? "#162235" : "#FFFFFF",
          borderBottom: `1px solid ${border}`, padding: 15
        }}>
          <strong>Switch profile</strong>
          {profiles.map(profile => (
            <button key={profile.id} onClick={() => {
              setActiveProfileId(profile.id);
              setProfileMenu(false);
              go("Dashboard");
            }} style={{
              ...secondaryStyle, width: "100%", justifyContent: "flex-start",
              marginTop: 8,
              borderColor: profile.id === activeProfile.id ? accent : border
            }}>
              <UserRound size={16} /> {profile.name}
              {profile.id === activeProfile.id && <CheckCircle2 size={16} />}
            </button>
          ))}
          <button style={{ ...buttonStyle, width: "100%", marginTop: 10 }}
            onClick={() => { setShowAddProfile(true); setProfileMenu(false); }}>
            <Plus size={16} /> Add profile
          </button>
          {showAddProfile && (
            <div style={{ marginTop: 12 }}>
              <input style={inputStyle} placeholder="Enter student's name"
                value={newName} onChange={e => setNewName(e.target.value)} />
              <button style={{ ...buttonStyle, marginTop: 8 }}
                disabled={!newName.trim()}
                onClick={() => {
                  const profile = newProfile(newName.trim());
                  setProfiles(old => [...old, profile]);
                  setActiveProfileId(profile.id);
                  setNewName("");
                  setShowAddProfile(false);
                  go("Dashboard");
                }}>Create profile</button>
              <button style={{ ...secondaryStyle, margin: "8px 0 0 8px" }}
                onClick={() => setShowAddProfile(false)}>Cancel</button>
            </div>
          )}
        </div>
      )}

      {menuOpen && (
        <nav style={{
          position: "sticky", top: 61, zIndex: 9,
          background: dark ? "#162235" : "#FFFFFF",
          borderBottom: `1px solid ${border}`, padding: 12,
          display: "grid", gridTemplateColumns: "repeat(2,minmax(0,1fr))", gap: 8
        }}>
          {(["Dashboard", ...learningModules.map(m => m.title), "Parent Review", "Examination Centre"] as Page[]).map(item => (
            <button key={item} onClick={() => go(item)}
              style={{
                ...secondaryStyle, justifyContent: "flex-start",
                borderColor: page === item ? accent : border
              }}>{item}</button>
          ))}
        </nav>
      )}

      <main style={{
        maxWidth: 850, margin: "0 auto",
        padding: "20px 14px 35px"
      }}>
        {page !== "Dashboard" && (
          <div style={{ display: "flex", gap: 8, marginBottom: 18 }}>
            <button style={secondaryStyle} onClick={() => go("Dashboard")}>
              <ArrowLeft size={16} /> Back
            </button>
            <button style={secondaryStyle} onClick={() => go("Dashboard")}>
              <Home size={16} /> Home
            </button>
          </div>
        )}
        {renderPage()}
      </main>

      <footer style={{
        textAlign: "center", padding: 20,
        borderTop: `1px solid ${border}`,
        color: muted, fontSize: 12
      }}>
        SMART LEARN • Education for everyone
      </footer>
    </div>
  );
}
