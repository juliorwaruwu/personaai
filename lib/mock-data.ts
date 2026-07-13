export const user = {
  name: "Julior",
  email: "julior@personaai.app",
  mbti: "INTJ",
  mbtiLabel: "Architect",
  confidence: 91,
  level: 12,
  xp: 1860,
  xpToNext: 2300,
  streakDays: 17,
};

export const traitBars = [
  { code: "I", label: "Introverted", value: 89, opposite: "E" },
  { code: "N", label: "Intuitive", value: 95, opposite: "S" },
  { code: "T", label: "Thinking", value: 92, opposite: "F" },
  { code: "J", label: "Judging", value: 87, opposite: "P" },
];

export const bigFive = [
  { trait: "Openness", value: 92, color: "var(--cat-self)" },
  { trait: "Conscientiousness", value: 85, color: "var(--cat-growth)" },
  { trait: "Extraversion", value: 23, color: "var(--cat-career)" },
  { trait: "Agreeableness", value: 44, color: "var(--cat-community)" },
  { trait: "Neuroticism", value: 36, color: "var(--danger)" },
];

export const radarData = [
  { axis: "Introverted", value: 89 },
  { axis: "Intuitive", value: 95 },
  { axis: "Thinking", value: 92 },
  { axis: "Judging", value: 87 },
  { axis: "Openness", value: 92 },
  { axis: "Conscientious", value: 85 },
];

export const strengths = [
  { title: "Strategic", desc: "Sees several moves ahead and plans accordingly." },
  { title: "Independent", desc: "Works well without needing constant direction." },
  { title: "Analytical", desc: "Breaks complex problems into clear, logical parts." },
  { title: "Visionary", desc: "Naturally drawn to long-term, big-picture thinking." },
  { title: "Determined", desc: "Follows through on goals once committed." },
];

export const weaknesses = [
  { title: "Overly Critical", desc: "Can be hard on yourself and others under pressure." },
  { title: "Dismissive of Emotions", desc: "May overlook feelings in favor of logic." },
  { title: "Impatient with Inefficiency", desc: "Low tolerance for disorganized processes." },
  { title: "Reluctant to Open Up", desc: "Prefers to process internally before sharing." },
];

export const aiSummary =
  "You are strategic, independent, and value long-term planning. You enjoy solving complex problems and prefer working in structured environments where your ideas can be executed with precision.";

export const mbtiQuestions = [
  {
    id: 15,
    text: "You enjoy working on complex problems.",
    options: ["Strongly Agree", "Agree", "Neutral", "Disagree", "Strongly Disagree"],
  },
  {
    id: 16,
    text: "You prefer having a detailed plan before starting a project.",
    options: ["Strongly Agree", "Agree", "Neutral", "Disagree", "Strongly Disagree"],
  },
  {
    id: 17,
    text: "Large social gatherings tend to drain your energy.",
    options: ["Strongly Agree", "Agree", "Neutral", "Disagree", "Strongly Disagree"],
  },
];
export const TOTAL_QUESTIONS = 40;

export const careers = [
  { rank: 1, title: "Software Engineer", match: 96, icon: "code" },
  { rank: 2, title: "Data Scientist", match: 93, icon: "chart" },
  { rank: 3, title: "AI Engineer", match: 91, icon: "cpu" },
  { rank: 4, title: "Product Manager", match: 87, icon: "layout" },
  { rank: 5, title: "Cyber Security Analyst", match: 83, icon: "shield" },
];

export const compatibility = {
  you: { name: "You", mbti: "INTJ", label: "Architect" },
  partner: { name: "Partner", mbti: "ENFP", label: "Campaigner" },
  score: 89,
  reasons: [
    "You balance each other well",
    "Great communication potential",
    "Support each other's growth",
    "Share similar core values",
  ],
};

export const growth = {
  goal: "Become Backend Engineer",
  progress: 75,
  week: [
    { day: "Mon", done: true },
    { day: "Tue", done: true },
    { day: "Wed", done: true },
    { day: "Thu", done: true },
    { day: "Fri", done: false },
    { day: "Sat", done: false },
    { day: "Sun", done: false },
  ],
  habits: [
    { name: "Coding Practice", freq: "5/7 days", color: "var(--cat-growth)" },
    { name: "Read Book", freq: "4/7 days", color: "var(--cat-career)" },
    { name: "Exercise", freq: "3/7 days", color: "var(--brand-pink)" },
  ],
};

export const timeline = [
  { date: "May 2024", type: "INFP", label: "Mediator" },
  { date: "Nov 2024", type: "INTJ", label: "Architect" },
  { date: "May 2025", type: "INTJ", label: "Architect" },
];

export const communityPosts = [
  {
    author: "Alex Chen",
    time: "2h ago",
    title: "How do you deal with overthinking?",
    body: "INTJs always thinking too much...",
    likes: 124,
    comments: 23,
  },
  {
    author: "Sam Rivera",
    time: "5h ago",
    title: "Best productivity tips for INTJ?",
    body: "Share your best tips!",
    likes: 98,
    comments: 15,
  },
];

export const coachMessages = [
  { from: "user" as const, text: "I don't know what career should I choose." },
  {
    from: "ai" as const,
    text: "Based on your INTJ profile, you are best suited for roles that involve strategy, problem solving, and independent work. Here are my top recommendations for you...",
  },
];

export const adminStats = [
  { label: "Users", value: "12,540", delta: "+12.5%" },
  { label: "Tests Today", value: "1,254", delta: "+8.2%" },
  { label: "Active Users", value: "8,321", delta: "+11.3%" },
  { label: "Revenue", value: "$12,540", delta: "+16.7%" },
];

export const mbtiDistribution = [
  { name: "INTJ", value: 24, color: "#7c5cf0" },
  { name: "ENFP", value: 18, color: "#ec4899" },
  { name: "INFJ", value: 16, color: "#3b82f6" },
  { name: "ISTP", value: 14, color: "#14b88a" },
  { name: "Others", value: 28, color: "#3a3f52" },
];

export const topCountries = [
  { name: "Indonesia", pct: 45 },
  { name: "United States", pct: 22 },
  { name: "India", pct: 10 },
  { name: "Malaysia", pct: 8 },
  { name: "Others", pct: 15 },
];

export const landingStats = [
  { value: "1,250,000+", label: "Tests Completed" },
  { value: "95%", label: "Accuracy" },
  { value: "16", label: "Personality Types" },
  { value: "500+", label: "Career Matches" },
];

export const featureCategories = [
  {
    key: "self",
    title: "Self Discovery",
    color: "var(--cat-self)",
    items: [
      "Learning Style",
      "Productivity Recommendation",
      "Strength & Weakness",
      "Emotional Intelligence",
      "Mood & Journal",
      "Personality Timeline",
      "Life Score",
    ],
  },
  {
    key: "career",
    title: "Career",
    color: "var(--cat-career)",
    items: [
      "Career Recommendation",
      "Career Detail",
      "Roadmap",
      "Resume Analyzer",
      "Interview Coach",
      "AI Career Coach",
    ],
  },
  {
    key: "relationship",
    title: "Relationship",
    color: "var(--cat-relationship)",
    items: [
      "Love Compatibility",
      "Friendship Compatibility",
      "Team Analyzer",
      "Relationship Advice",
    ],
  },
  {
    key: "growth",
    title: "Growth System",
    color: "var(--cat-growth)",
    items: [
      "Goal Planner",
      "Habit Tracker",
      "Daily Challenge",
      "Achievement",
      "XP & Level",
      "Progress Tracking",
    ],
  },
  {
    key: "community",
    title: "Community",
    color: "var(--cat-community)",
    items: [
      "Community Forum",
      "Find Friends",
      "Anonymous Chat",
      "Share Result",
      "Leaderboards",
    ],
  },
  {
    key: "content",
    title: "Content & Fun",
    color: "var(--cat-content)",
    items: [
      "Famous People",
      "Anime / Movie Match",
      "Book Recommendation",
      "Playlist Recommendation",
    ],
  },
];
