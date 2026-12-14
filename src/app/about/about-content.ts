// Copy and data for the About page. Edit text here without touching the layout.

export const values = [
  {
    title: "Adaptive AI tutoring",
    text: "Lessons tailored to your pace and the topics you find hardest.",
    tone: "#E0F2FE",
    icon: "spark",
  },
  {
    title: "All-in-one study hub",
    text: "Notes, practice tests and progress synced together.",
    tone: "#EDE9FE",
    icon: "stack",
  },
  {
    title: "Deep conceptual clarity",
    text: "Step-by-step explanations instead of rote memorisation.",
    tone: "#CCFBF1",
    icon: "prism",
  },
] as const;

export const features = [
  {
    title: "Self-paced mastery",
    text: "Learn when curiosity strikes. Pause, rewind and return to any lesson whenever you are ready.",
    tone: "#E0F2FE",
    icon: "clock",
  },
  {
    title: "Smart progress tracking",
    text: "See completed lessons, weak spots and your next best step at a glance.",
    tone: "#EDE9FE",
    icon: "bars",
  },
  {
    title: "Interactive study files",
    text: "Worked examples, summaries and practice sheets sit right beside every lesson.",
    tone: "#E0E7FF",
    icon: "file",
  },
  {
    title: "24/7 AI mentorship",
    text: "Ask a question at midnight and get a clear, patient explanation in seconds.",
    tone: "#CCFBF1",
    icon: "burst",
  },
] as const;

export const journey = [
  {
    title: "Diagnostic & Goal Setup",
    text: "Start with a short diagnostic. SI Tutor maps what you already know, then sets a realistic goal and a study path that fits your timetable.",
    image: "/home/mathematics.jpg",
    imageAlt: "3D calculator surrounded by maths formulas",
  },
  {
    title: "Interactive AI Practice",
    text: "Work through bite-sized lessons and practice questions. Your AI tutor explains each step, checks your answers and adapts the next question to you.",
    image: "/catalog/brand-robot.jpg",
    imageAlt: "The friendly SI Tutor robot giving a thumbs up",
  },
  {
    title: "Mastery & Progress Insights",
    text: "Track your growth topic by topic. Clear insights show what you have mastered and what to review next, so every session counts.",
    image: "/about/si-learning-hub-crop.jpg",
    imageAlt: "Isometric 3D AI learning hub with books, graduation caps and progress charts",
  },
] as const;

// How the AI tutor works: three steps, shown beside the SI robot
export const howItWorks = [
  {
    title: "Ask anything",
    text: "Type a question about any lesson, any time. Stuck on a graph, a grammar rule or a wiring diagram, just ask.",
    icon: "ask",
  },
  {
    title: "Get it explained step by step",
    text: "Your AI tutor breaks the answer into small, clear steps, so you understand why, not just what.",
    icon: "explain",
  },
  {
    title: "Practise and check",
    text: "Try a similar question, check your answer and review the topics you find hardest until they click.",
    icon: "practise",
  },
] as const;

// Answers follow the Refund Policy and Terms and Conditions pages. Update both together.
export const faqs: { question: string; answer: string; link?: { href: string; label: string } }[] = [
  {
    question: "How long can I access a course?",
    answer: "Unless the offer says otherwise, access lasts three months from the date it is granted. You can study every lesson and study file as often as you like during that time.",
  },
  {
    question: "What happens when my access ends?",
    answer: "You can no longer open that course's lessons. You can buy it again, or choose a bundle if you need more time.",
    link: { href: "/pricing", label: "See plans" },
  },
  {
    question: "Can I get a refund?",
    answer: "Refunds are not given for a simple change of mind, but your rights under the Australian Consumer Law always apply. If a course is faulty, unavailable or not as described, contact us and we will help.",
    link: { href: "/refund-policy", label: "Read the Refund Policy" },
  },
  {
    question: "Can I study on my phone?",
    answer: "Yes. SI Tutor works in the browser on desktop, tablet and phone, and your progress is saved in the browser you study on.",
  },
  {
    question: "Is the AI tutor always right?",
    answer: "The AI tutor is there to support your learning and is usually very helpful, but like any tool it can make mistakes. Check important answers against your lesson materials, and ask us if something looks wrong.",
  },
];

// Placeholder reviews for the design preview. Replace with real, consented learner reviews before launch.
export const reviews = [
  { quote: "The AI tutor explained Writing Task 2 structure better than any book I tried. My band score finally moved.", name: "Ploy S.", track: "IELTS Candidate", avatar: "blue" },
  { quote: "I ask questions at 1 a.m. and still get a patient, step-by-step answer. It feels like a tutor who never gets tired.", name: "Daniel K.", track: "CS Student", avatar: "green" },
  { quote: "The study planner broke my HSC Maths revision into small daily goals. I stopped cramming.", name: "Mia T.", track: "High School Senior", avatar: "amber" },
  { quote: "Auto-graded practice shows exactly where I lose marks. I fix the weak topic instead of redoing everything.", name: "Arjun P.", track: "HSC Physics", avatar: "violet" },
  { quote: "The robotics track made machine learning click for me. The examples are practical, not just theory.", name: "Noah L.", track: "AI & Robotics Learner", avatar: "blue" },
  { quote: "Speaking practice with instant feedback gave me the confidence I needed before test day.", name: "Linh N.", track: "IELTS Candidate", avatar: "green" },
  { quote: "Lessons, notes and progress in one place. I always know what to study next.", name: "Sophie R.", track: "University Maths", avatar: "amber" },
  { quote: "Step-by-step explanations instead of memorising answers. Chemistry finally makes sense.", name: "Ethan W.", track: "High School Senior", avatar: "violet" },
] as const;
