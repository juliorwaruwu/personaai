// ─────────────────────────────────────────────────────────────────────────────
// MBTI Engine — 60-question bank + scoring + 16-type profiles
// ─────────────────────────────────────────────────────────────────────────────

export type Dimension = "EI" | "SN" | "TF" | "JP";
export type MBTIType =
  | "INTJ" | "INTP" | "ENTJ" | "ENTP"
  | "INFJ" | "INFP" | "ENFJ" | "ENFP"
  | "ISTJ" | "ISFJ" | "ESTJ" | "ESFJ"
  | "ISTP" | "ISFP" | "ESTP" | "ESFP";

export interface MBTIQuestion {
  id: number;
  dimension: Dimension;
  /** Which pole does option index 0 (Strongly Agree) lean toward? */
  pole: "first" | "second"; // first = E/S/T/J; second = I/N/F/P
  text: string;
  options: string[];
}

// Scores map: option index → raw score for the "first" pole (E, S, T, J)
// Options are always a 5-point Likert scale
const LIKERT = ["Strongly Agree", "Agree", "Neutral", "Disagree", "Strongly Disagree"];
// first-pole weights: SA=2, A=1, N=0, D=-1, SD=-2
const LIKERT_WEIGHTS_FIRST = [2, 1, 0, -1, -2];

// ─── 40 QUESTIONS (10 per dimension) ─────────────────────────────────────────

export const mbtiQuestions: MBTIQuestion[] = [
  // ── E / I — 10 ────────────────────────────────────────────────────────────
  { id: 1,  dimension: "EI", pole: "first",  text: "You feel genuinely energized after spending time in a large group of people.", options: LIKERT },
  { id: 2,  dimension: "EI", pole: "second", text: "You need meaningful time alone to recharge after social events.", options: LIKERT },
  { id: 3,  dimension: "EI", pole: "first",  text: "You enjoy being at the center of attention in social gatherings.", options: LIKERT },
  { id: 4,  dimension: "EI", pole: "second", text: "You process your thoughts internally before sharing them with others.", options: LIKERT },
  { id: 5,  dimension: "EI", pole: "first",  text: "You naturally strike up conversations with people you've just met.", options: LIKERT },
  { id: 6,  dimension: "EI", pole: "second", text: "After a long week, you'd rather spend the evening alone than go out.", options: LIKERT },
  { id: 7,  dimension: "EI", pole: "first",  text: "You think best by talking through ideas with other people.", options: LIKERT },
  { id: 8,  dimension: "EI", pole: "second", text: "You prefer deep one-on-one conversations over larger group discussions.", options: LIKERT },
  { id: 9,  dimension: "EI", pole: "first",  text: "You thrive in team environments and collaborative workspaces.", options: LIKERT },
  { id: 10, dimension: "EI", pole: "second", text: "You find large social gatherings mentally draining over time.", options: LIKERT },

  // ── S / N — 10 ────────────────────────────────────────────────────────────
  { id: 11, dimension: "SN", pole: "first",  text: "You prefer dealing with concrete facts and proven, reliable methods.", options: LIKERT },
  { id: 12, dimension: "SN", pole: "second", text: "You're more drawn to ideas, patterns, and future possibilities than present realities.", options: LIKERT },
  { id: 13, dimension: "SN", pole: "first",  text: "You trust hands-on experience more than theoretical frameworks.", options: LIKERT },
  { id: 14, dimension: "SN", pole: "second", text: "You often find yourself imagining what could be rather than focusing on what is.", options: LIKERT },
  { id: 15, dimension: "SN", pole: "first",  text: "You are highly attentive to sensory details that others tend to miss.", options: LIKERT },
  { id: 16, dimension: "SN", pole: "second", text: "You naturally gravitate toward the big picture rather than specific details.", options: LIKERT },
  { id: 17, dimension: "SN", pole: "first",  text: "You prefer clear, step-by-step instructions when learning something new.", options: LIKERT },
  { id: 18, dimension: "SN", pole: "second", text: "You enjoy finding unexpected connections between unrelated concepts.", options: LIKERT },
  { id: 19, dimension: "SN", pole: "first",  text: "You value precision and prefer information that is specific and verifiable.", options: LIKERT },
  { id: 20, dimension: "SN", pole: "second", text: "You often think about the deeper meaning and long-term implications of events.", options: LIKERT },

  // ── T / F — 10 ────────────────────────────────────────────────────────────
  { id: 21, dimension: "TF", pole: "first",  text: "When making decisions, logic and objective analysis take priority over feelings.", options: LIKERT },
  { id: 22, dimension: "TF", pole: "second", text: "You carefully consider how your decisions will affect the people involved.", options: LIKERT },
  { id: 23, dimension: "TF", pole: "first",  text: "You believe honesty and accuracy matter more than protecting someone's feelings.", options: LIKERT },
  { id: 24, dimension: "TF", pole: "second", text: "You find it natural to empathize with others, even when you disagree with them.", options: LIKERT },
  { id: 25, dimension: "TF", pole: "first",  text: "You stay calm and objective even in emotionally charged situations.", options: LIKERT },
  { id: 26, dimension: "TF", pole: "second", text: "Maintaining harmony matters deeply to you — you'd rather avoid conflict than win an argument.", options: LIKERT },
  { id: 27, dimension: "TF", pole: "first",  text: "When giving feedback, accuracy is more important to you than how it lands emotionally.", options: LIKERT },
  { id: 28, dimension: "TF", pole: "second", text: "You feel a strong pull to support and comfort people who are struggling.", options: LIKERT },
  { id: 29, dimension: "TF", pole: "first",  text: "You can easily separate your personal emotions from your reasoning process.", options: LIKERT },
  { id: 30, dimension: "TF", pole: "second", text: "You are highly attuned to the emotional atmosphere of a room.", options: LIKERT },

  // ── J / P — 10 ────────────────────────────────────────────────────────────
  { id: 31, dimension: "JP", pole: "first",  text: "You prefer having a solid plan in place before starting a project.", options: LIKERT },
  { id: 32, dimension: "JP", pole: "second", text: "You prefer keeping your options open rather than locking in a fixed plan.", options: LIKERT },
  { id: 33, dimension: "JP", pole: "first",  text: "Disorganization and unpredictability make you uncomfortable.", options: LIKERT },
  { id: 34, dimension: "JP", pole: "second", text: "You enjoy spontaneity and often welcome last-minute changes of plan.", options: LIKERT },
  { id: 35, dimension: "JP", pole: "first",  text: "You prefer reaching a decision quickly rather than leaving things open-ended.", options: LIKERT },
  { id: 36, dimension: "JP", pole: "second", text: "You tend to delay decisions because you want to gather more information first.", options: LIKERT },
  { id: 37, dimension: "JP", pole: "first",  text: "Deadlines help you stay focused and productive.", options: LIKERT },
  { id: 38, dimension: "JP", pole: "second", text: "You find rigid schedules and strict routines stifling rather than helpful.", options: LIKERT },
  { id: 39, dimension: "JP", pole: "first",  text: "You make to-do lists regularly and feel satisfaction crossing items off.", options: LIKERT },
  { id: 40, dimension: "JP", pole: "second", text: "You prefer juggling multiple projects at once and switching between them freely.", options: LIKERT },
];

export const TOTAL_QUESTIONS = mbtiQuestions.length; // 40

// ─── SCORING ─────────────────────────────────────────────────────────────────

export interface MBTIScores {
  /** % toward E (vs I). 0-100 */
  E: number;
  /** % toward S (vs N). 0-100 */
  S: number;
  /** % toward T (vs F). 0-100 */
  T: number;
  /** % toward J (vs P). 0-100 */
  J: number;
  mbti: MBTIType;
  confidence: number;
}

/**
 * @param answers Map of questionId → chosen option index (0-4)
 */
export function scoreAnswers(answers: Record<number, number>): MBTIScores {
  const dim: Record<Dimension, { first: number; total: number }> = {
    EI: { first: 0, total: 0 },
    SN: { first: 0, total: 0 },
    TF: { first: 0, total: 0 },
    JP: { first: 0, total: 0 },
  };

  for (const q of mbtiQuestions) {
    const optIndex = answers[q.id];
    if (optIndex === undefined) continue;

    const rawWeight = LIKERT_WEIGHTS_FIRST[optIndex]; // +2 to -2
    // If pole is "second" (I/N/F/P), flip the weight
    const firstPoleWeight = q.pole === "first" ? rawWeight : -rawWeight;
    dim[q.dimension].first += firstPoleWeight;
    dim[q.dimension].total += 1;
  }

  // Convert raw sums to 0-100 percentages for the "first" pole
  // Max possible raw per question = 2, so max sum = total * 2
  const toPercent = (d: { first: number; total: number }) => {
    if (d.total === 0) return 50;
    const maxPossible = d.total * 2;
    const clamped = Math.max(-maxPossible, Math.min(maxPossible, d.first));
    return Math.round(((clamped + maxPossible) / (maxPossible * 2)) * 100);
  };

  const E = toPercent(dim.EI); // % toward E
  const S = toPercent(dim.SN); // % toward S
  const T = toPercent(dim.TF); // % toward T
  const J = toPercent(dim.JP); // % toward J

  const mbti: MBTIType = `${E >= 50 ? "E" : "I"}${S >= 50 ? "S" : "N"}${T >= 50 ? "T" : "F"}${J >= 50 ? "J" : "P"}` as MBTIType;

  // Confidence = average distance of all 4 dimensions from 50
  const confidence = Math.round(
    ([E, S, T, J].reduce((acc, v) => acc + Math.abs(v - 50), 0) / 4 / 50) * 100
  );

  return { E, S, T, J, mbti, confidence };
}

// ─── 16 MBTI PROFILES ────────────────────────────────────────────────────────

export interface MBTIProfile {
  type: MBTIType;
  label: string;
  tagline: string;
  summary: string;
  /** Which traits go on the trait bars (shown with E/I %, S/N %, T/F %, J/P %) */
  strengths: { title: string; desc: string }[];
  weaknesses: { title: string; desc: string }[];
  bigFive: { trait: string; value: number; color: string }[];
  eq: { label: string; value: number }[];
  careers: { rank: number; title: string; match: number; icon: string }[];
}

const BF_COLORS = {
  openness: "var(--cat-self)",
  conscientiousness: "var(--cat-growth)",
  extraversion: "var(--cat-career)",
  agreeableness: "var(--cat-community)",
  neuroticism: "var(--danger)",
};

const profiles: Record<MBTIType, MBTIProfile> = {
  INTJ: {
    type: "INTJ", label: "Architect", tagline: "Imaginative strategists with a plan for everything.",
    summary: "You are a strategic, independent thinker with a natural drive for efficiency and long-term vision. You excel at spotting patterns, constructing complex systems, and executing ambitious plans — often while working alone.",
    strengths: [
      { title: "Strategic", desc: "Sees several moves ahead and plans accordingly." },
      { title: "Independent", desc: "Works well without constant supervision or direction." },
      { title: "Analytical", desc: "Breaks complex problems into clear, logical parts." },
      { title: "Visionary", desc: "Naturally drawn to long-term, big-picture thinking." },
      { title: "Determined", desc: "Follows through on goals once committed." },
    ],
    weaknesses: [
      { title: "Overly Critical", desc: "Can be hard on yourself and others under pressure." },
      { title: "Dismissive of Emotions", desc: "May overlook feelings in favor of pure logic." },
      { title: "Impatient with Inefficiency", desc: "Low tolerance for disorganized processes." },
      { title: "Reluctant to Open Up", desc: "Prefers to process internally before sharing." },
    ],
    bigFive: [
      { trait: "Openness", value: 92, color: BF_COLORS.openness },
      { trait: "Conscientiousness", value: 85, color: BF_COLORS.conscientiousness },
      { trait: "Extraversion", value: 23, color: BF_COLORS.extraversion },
      { trait: "Agreeableness", value: 44, color: BF_COLORS.agreeableness },
      { trait: "Neuroticism", value: 36, color: BF_COLORS.neuroticism },
    ],
    eq: [
      { label: "Self Awareness", value: 78 },
      { label: "Self Regulation", value: 71 },
      { label: "Empathy", value: 52 },
      { label: "Social Skills", value: 58 },
    ],
    careers: [
      { rank: 1, title: "Software Engineer", match: 96, icon: "code" },
      { rank: 2, title: "Data Scientist", match: 93, icon: "chart" },
      { rank: 3, title: "AI Engineer", match: 91, icon: "cpu" },
      { rank: 4, title: "Product Manager", match: 87, icon: "layout" },
      { rank: 5, title: "Cyber Security Analyst", match: 83, icon: "shield" },
    ],
  },
  INTP: {
    type: "INTP", label: "Logician", tagline: "Innovative inventors with an unquenchable thirst for knowledge.",
    summary: "You are a creative and abstract thinker, always exploring new ideas and seeking to understand how everything works. You value intellectual freedom and tend to be highly flexible and open-minded.",
    strengths: [
      { title: "Inventive", desc: "Loves generating novel ideas and creative solutions." },
      { title: "Open-Minded", desc: "Considers all perspectives before forming a conclusion." },
      { title: "Objective", desc: "Analyzes things without emotional bias." },
      { title: "Enthusiastic", desc: "Gets deeply absorbed in topics of genuine interest." },
      { title: "Versatile", desc: "Adapts thinking across many different domains." },
    ],
    weaknesses: [
      { title: "Overthinking", desc: "Can get lost in analysis and delay action." },
      { title: "Insensitive", desc: "May disregard others' feelings in favor of logic." },
      { title: "Absent-Minded", desc: "Loses track of practical details when deep in thought." },
      { title: "Perfectionist", desc: "Never fully satisfied with any solution." },
    ],
    bigFive: [
      { trait: "Openness", value: 96, color: BF_COLORS.openness },
      { trait: "Conscientiousness", value: 52, color: BF_COLORS.conscientiousness },
      { trait: "Extraversion", value: 25, color: BF_COLORS.extraversion },
      { trait: "Agreeableness", value: 48, color: BF_COLORS.agreeableness },
      { trait: "Neuroticism", value: 42, color: BF_COLORS.neuroticism },
    ],
    eq: [
      { label: "Self Awareness", value: 72 },
      { label: "Self Regulation", value: 65 },
      { label: "Empathy", value: 48 },
      { label: "Social Skills", value: 52 },
    ],
    careers: [
      { rank: 1, title: "Research Scientist", match: 97, icon: "cpu" },
      { rank: 2, title: "Software Architect", match: 94, icon: "code" },
      { rank: 3, title: "Mathematician", match: 91, icon: "chart" },
      { rank: 4, title: "Philosopher / Ethicist", match: 88, icon: "shield" },
      { rank: 5, title: "Game Designer", match: 84, icon: "layout" },
    ],
  },
  ENTJ: {
    type: "ENTJ", label: "Commander", tagline: "Bold, imaginative leaders who always find a way.",
    summary: "You are a natural-born leader — decisive, ambitious, and deeply committed to efficiency. You command respect through confidence and drive results by setting clear goals and rallying others around a shared vision.",
    strengths: [
      { title: "Decisive", desc: "Makes confident, well-considered decisions quickly." },
      { title: "Strategic", desc: "Plans long-term with precision and foresight." },
      { title: "Charismatic", desc: "Naturally inspires others and commands attention." },
      { title: "Efficient", desc: "Maximizes productivity in yourself and others." },
      { title: "Confident", desc: "Moves forward boldly, even in uncertain situations." },
    ],
    weaknesses: [
      { title: "Domineering", desc: "Can overwhelm others with strong opinions." },
      { title: "Impatient", desc: "Struggles to slow down for those who work differently." },
      { title: "Intolerant", desc: "Low patience for perceived incompetence." },
      { title: "Cold", desc: "May prioritize results over people's wellbeing." },
    ],
    bigFive: [
      { trait: "Openness", value: 85, color: BF_COLORS.openness },
      { trait: "Conscientiousness", value: 90, color: BF_COLORS.conscientiousness },
      { trait: "Extraversion", value: 78, color: BF_COLORS.extraversion },
      { trait: "Agreeableness", value: 40, color: BF_COLORS.agreeableness },
      { trait: "Neuroticism", value: 28, color: BF_COLORS.neuroticism },
    ],
    eq: [
      { label: "Self Awareness", value: 80 },
      { label: "Self Regulation", value: 74 },
      { label: "Empathy", value: 55 },
      { label: "Social Skills", value: 82 },
    ],
    careers: [
      { rank: 1, title: "CEO / Executive", match: 98, icon: "layout" },
      { rank: 2, title: "Entrepreneur", match: 95, icon: "cpu" },
      { rank: 3, title: "Management Consultant", match: 91, icon: "chart" },
      { rank: 4, title: "Lawyer", match: 87, icon: "shield" },
      { rank: 5, title: "Investment Banker", match: 85, icon: "code" },
    ],
  },
  ENTP: {
    type: "ENTP", label: "Debater", tagline: "Smart and curious thinkers who cannot resist an intellectual challenge.",
    summary: "You are a quick-witted and intellectually curious person who thrives on debate and the exploration of ideas. You love challenging the status quo and find creative solutions where others see only problems.",
    strengths: [
      { title: "Quick Wit", desc: "Thinks on their feet and responds brilliantly under pressure." },
      { title: "Innovative", desc: "Comes up with breakthrough ideas by connecting dots creatively." },
      { title: "Charismatic", desc: "Naturally engaging and persuasive in conversation." },
      { title: "Adaptable", desc: "Pivots effortlessly when circumstances change." },
      { title: "Knowledgeable", desc: "Has a wide range of interests and a hunger for learning." },
    ],
    weaknesses: [
      { title: "Argumentative", desc: "Can be combative for the sake of debate." },
      { title: "Scattered", desc: "Starts many projects without finishing them." },
      { title: "Insensitive", desc: "May dismiss emotional concerns with logic." },
      { title: "Intolerant of Rules", desc: "Resists structure and authority." },
    ],
    bigFive: [
      { trait: "Openness", value: 94, color: BF_COLORS.openness },
      { trait: "Conscientiousness", value: 48, color: BF_COLORS.conscientiousness },
      { trait: "Extraversion", value: 72, color: BF_COLORS.extraversion },
      { trait: "Agreeableness", value: 42, color: BF_COLORS.agreeableness },
      { trait: "Neuroticism", value: 38, color: BF_COLORS.neuroticism },
    ],
    eq: [
      { label: "Self Awareness", value: 70 },
      { label: "Self Regulation", value: 60 },
      { label: "Empathy", value: 50 },
      { label: "Social Skills", value: 75 },
    ],
    careers: [
      { rank: 1, title: "Entrepreneur", match: 96, icon: "cpu" },
      { rank: 2, title: "Lawyer / Debater", match: 92, icon: "shield" },
      { rank: 3, title: "Startup Founder", match: 90, icon: "layout" },
      { rank: 4, title: "Marketing Strategist", match: 85, icon: "chart" },
      { rank: 5, title: "Creative Director", match: 82, icon: "code" },
    ],
  },
  INFJ: {
    type: "INFJ", label: "Advocate", tagline: "Quiet visionaries who live by their values and dream of a better world.",
    summary: "You are a deeply empathetic visionary with strong convictions and a rare combination of idealism and practicality. You quietly pursue your ideals and have a powerful ability to understand and inspire others.",
    strengths: [
      { title: "Empathetic", desc: "Deeply attuned to others' emotions and unspoken needs." },
      { title: "Insightful", desc: "Understands people and situations at a profound level." },
      { title: "Principled", desc: "Lives by deeply held values with great integrity." },
      { title: "Creative", desc: "Brings imagination to everything they do." },
      { title: "Inspiring", desc: "Motivates others with passion and vision." },
    ],
    weaknesses: [
      { title: "Perfectionist", desc: "Sets impossibly high standards for themselves." },
      { title: "Avoids Conflict", desc: "May suppress personal needs to maintain harmony." },
      { title: "Burnout-Prone", desc: "Gives too much of themselves to others." },
      { title: "Private", desc: "Rarely shares true feelings, even with close friends." },
    ],
    bigFive: [
      { trait: "Openness", value: 90, color: BF_COLORS.openness },
      { trait: "Conscientiousness", value: 80, color: BF_COLORS.conscientiousness },
      { trait: "Extraversion", value: 28, color: BF_COLORS.extraversion },
      { trait: "Agreeableness", value: 82, color: BF_COLORS.agreeableness },
      { trait: "Neuroticism", value: 55, color: BF_COLORS.neuroticism },
    ],
    eq: [
      { label: "Self Awareness", value: 88 },
      { label: "Self Regulation", value: 75 },
      { label: "Empathy", value: 92 },
      { label: "Social Skills", value: 68 },
    ],
    careers: [
      { rank: 1, title: "Counselor / Therapist", match: 97, icon: "shield" },
      { rank: 2, title: "Writer / Author", match: 93, icon: "code" },
      { rank: 3, title: "Social Worker", match: 90, icon: "chart" },
      { rank: 4, title: "UX Researcher", match: 85, icon: "layout" },
      { rank: 5, title: "Human Rights Advocate", match: 82, icon: "cpu" },
    ],
  },
  INFP: {
    type: "INFP", label: "Mediator", tagline: "Poetic, kind, and altruistic people seeking meaning and harmony.",
    summary: "You are a deeply idealistic individual driven by your core values and a desire to make the world more beautiful and compassionate. You are empathetic, creative, and fiercely authentic.",
    strengths: [
      { title: "Empathetic", desc: "Feels others' emotions with extraordinary depth." },
      { title: "Creative", desc: "Expresses profound ideas through art and imagination." },
      { title: "Authentic", desc: "Stays true to personal values no matter the cost." },
      { title: "Open-Minded", desc: "Accepts and appreciates diverse perspectives." },
      { title: "Passionate", desc: "Dedicates wholeheartedly to causes they believe in." },
    ],
    weaknesses: [
      { title: "Overly Idealistic", desc: "May set unrealistic expectations." },
      { title: "Impractical", desc: "Struggles with mundane details and logistics." },
      { title: "Self-Critical", desc: "Takes perceived failures deeply to heart." },
      { title: "Conflict-Averse", desc: "Goes to great lengths to avoid disagreement." },
    ],
    bigFive: [
      { trait: "Openness", value: 93, color: BF_COLORS.openness },
      { trait: "Conscientiousness", value: 45, color: BF_COLORS.conscientiousness },
      { trait: "Extraversion", value: 22, color: BF_COLORS.extraversion },
      { trait: "Agreeableness", value: 88, color: BF_COLORS.agreeableness },
      { trait: "Neuroticism", value: 62, color: BF_COLORS.neuroticism },
    ],
    eq: [
      { label: "Self Awareness", value: 85 },
      { label: "Self Regulation", value: 62 },
      { label: "Empathy", value: 94 },
      { label: "Social Skills", value: 60 },
    ],
    careers: [
      { rank: 1, title: "Writer / Poet", match: 97, icon: "code" },
      { rank: 2, title: "Psychologist", match: 92, icon: "shield" },
      { rank: 3, title: "Graphic Designer", match: 88, icon: "layout" },
      { rank: 4, title: "Educator", match: 84, icon: "chart" },
      { rank: 5, title: "Social Worker", match: 80, icon: "cpu" },
    ],
  },
  ENFJ: {
    type: "ENFJ", label: "Protagonist", tagline: "Charismatic and inspiring leaders who can mesmerize their listeners.",
    summary: "You are a natural-born leader with genuine care for others. You are deeply empathetic, articulate, and inspired by helping people realize their potential. People gravitate toward you for guidance and encouragement.",
    strengths: [
      { title: "Charismatic", desc: "Naturally draws people in with warmth and eloquence." },
      { title: "Empathetic", desc: "Genuinely understands others' needs and perspectives." },
      { title: "Organized", desc: "Plans and coordinates with impressive effectiveness." },
      { title: "Inspiring", desc: "Elevates and motivates those around them." },
      { title: "Reliable", desc: "Follows through on commitments with integrity." },
    ],
    weaknesses: [
      { title: "Over-Idealistic", desc: "May see people as they could be, not as they are." },
      { title: "Too Selfless", desc: "Neglects personal needs in service of others." },
      { title: "Preachy", desc: "Can over-share their ideals and values." },
      { title: "Sensitive to Criticism", desc: "Takes negative feedback personally." },
    ],
    bigFive: [
      { trait: "Openness", value: 87, color: BF_COLORS.openness },
      { trait: "Conscientiousness", value: 82, color: BF_COLORS.conscientiousness },
      { trait: "Extraversion", value: 80, color: BF_COLORS.extraversion },
      { trait: "Agreeableness", value: 90, color: BF_COLORS.agreeableness },
      { trait: "Neuroticism", value: 48, color: BF_COLORS.neuroticism },
    ],
    eq: [
      { label: "Self Awareness", value: 84 },
      { label: "Self Regulation", value: 77 },
      { label: "Empathy", value: 95 },
      { label: "Social Skills", value: 92 },
    ],
    careers: [
      { rank: 1, title: "Life Coach / Mentor", match: 97, icon: "shield" },
      { rank: 2, title: "Teacher / Professor", match: 94, icon: "chart" },
      { rank: 3, title: "HR Manager", match: 89, icon: "layout" },
      { rank: 4, title: "Non-Profit Director", match: 86, icon: "cpu" },
      { rank: 5, title: "Public Relations", match: 82, icon: "code" },
    ],
  },
  ENFP: {
    type: "ENFP", label: "Campaigner", tagline: "Enthusiastic, creative and sociable free spirits who can always find a reason to smile.",
    summary: "You are a free-spirited, imaginative person who sees life as full of exciting possibilities. Enthusiastic and expressive, you bring energy and optimism to every room and genuinely light up the lives of those around you.",
    strengths: [
      { title: "Enthusiastic", desc: "Brings infectious energy and positivity to any situation." },
      { title: "Creative", desc: "Generates creative ideas and inspires those around them." },
      { title: "Sociable", desc: "Connects easily and deeply with a wide variety of people." },
      { title: "Perceptive", desc: "Quickly reads the emotions and motivations of others." },
      { title: "Optimistic", desc: "Believes in the potential of people and ideas." },
    ],
    weaknesses: [
      { title: "Unfocused", desc: "Struggles to follow through on one idea at a time." },
      { title: "Overly Emotional", desc: "Emotions can cloud judgment and decision-making." },
      { title: "Approval-Seeking", desc: "Craves validation from others more than necessary." },
      { title: "Disorganized", desc: "Often loses track of structure and commitments." },
    ],
    bigFive: [
      { trait: "Openness", value: 95, color: BF_COLORS.openness },
      { trait: "Conscientiousness", value: 44, color: BF_COLORS.conscientiousness },
      { trait: "Extraversion", value: 85, color: BF_COLORS.extraversion },
      { trait: "Agreeableness", value: 86, color: BF_COLORS.agreeableness },
      { trait: "Neuroticism", value: 52, color: BF_COLORS.neuroticism },
    ],
    eq: [
      { label: "Self Awareness", value: 80 },
      { label: "Self Regulation", value: 58 },
      { label: "Empathy", value: 90 },
      { label: "Social Skills", value: 88 },
    ],
    careers: [
      { rank: 1, title: "Content Creator", match: 95, icon: "layout" },
      { rank: 2, title: "Journalist / Writer", match: 92, icon: "code" },
      { rank: 3, title: "Marketing Manager", match: 88, icon: "chart" },
      { rank: 4, title: "Counselor", match: 84, icon: "shield" },
      { rank: 5, title: "Entrepreneur", match: 82, icon: "cpu" },
    ],
  },
  ISTJ: {
    type: "ISTJ", label: "Logistician", tagline: "Practical and fact-minded individuals whose reliability cannot be doubted.",
    summary: "You are the backbone of any organization — dependable, thorough, and principled. You take your responsibilities seriously and are known for your exceptional reliability, attention to detail, and quiet competence.",
    strengths: [
      { title: "Reliable", desc: "Always delivers on commitments, no matter what." },
      { title: "Thorough", desc: "Pays meticulous attention to every detail." },
      { title: "Responsible", desc: "Takes duties seriously and follows through." },
      { title: "Calm", desc: "Maintains composure under pressure." },
      { title: "Honest", desc: "Straightforward and deeply trustworthy." },
    ],
    weaknesses: [
      { title: "Inflexible", desc: "Reluctant to deviate from established procedures." },
      { title: "Stubborn", desc: "Has difficulty accepting new ideas without proof." },
      { title: "Insensitive", desc: "Can overlook others' emotional needs." },
      { title: "Resistant to Change", desc: "Prefers the tried-and-true over the novel." },
    ],
    bigFive: [
      { trait: "Openness", value: 42, color: BF_COLORS.openness },
      { trait: "Conscientiousness", value: 95, color: BF_COLORS.conscientiousness },
      { trait: "Extraversion", value: 32, color: BF_COLORS.extraversion },
      { trait: "Agreeableness", value: 58, color: BF_COLORS.agreeableness },
      { trait: "Neuroticism", value: 28, color: BF_COLORS.neuroticism },
    ],
    eq: [
      { label: "Self Awareness", value: 72 },
      { label: "Self Regulation", value: 85 },
      { label: "Empathy", value: 55 },
      { label: "Social Skills", value: 60 },
    ],
    careers: [
      { rank: 1, title: "Accountant / Auditor", match: 96, icon: "chart" },
      { rank: 2, title: "Project Manager", match: 92, icon: "layout" },
      { rank: 3, title: "Military Officer", match: 90, icon: "shield" },
      { rank: 4, title: "Database Administrator", match: 86, icon: "code" },
      { rank: 5, title: "Supply Chain Manager", match: 82, icon: "cpu" },
    ],
  },
  ISFJ: {
    type: "ISFJ", label: "Defender", tagline: "Very dedicated and warm protectors, always ready to defend their loved ones.",
    summary: "You are one of the most considerate and committed personality types — a true protector. You care deeply for others and consistently go above and beyond to ensure the wellbeing of those around you, often quietly and without recognition.",
    strengths: [
      { title: "Supportive", desc: "Puts others' needs first with genuine care." },
      { title: "Reliable", desc: "Exceptionally dependable and follows through." },
      { title: "Patient", desc: "Shows remarkable patience in difficult situations." },
      { title: "Observant", desc: "Notices the small details that matter most." },
      { title: "Loyal", desc: "Deeply committed to the people and causes they care about." },
    ],
    weaknesses: [
      { title: "Overloaded", desc: "Takes on too much out of a desire to help." },
      { title: "Represses Feelings", desc: "Doesn't express their own needs openly." },
      { title: "Resistant to Change", desc: "Prefers stability and tradition." },
      { title: "Too Humble", desc: "Rarely takes credit for their contributions." },
    ],
    bigFive: [
      { trait: "Openness", value: 45, color: BF_COLORS.openness },
      { trait: "Conscientiousness", value: 90, color: BF_COLORS.conscientiousness },
      { trait: "Extraversion", value: 34, color: BF_COLORS.extraversion },
      { trait: "Agreeableness", value: 92, color: BF_COLORS.agreeableness },
      { trait: "Neuroticism", value: 50, color: BF_COLORS.neuroticism },
    ],
    eq: [
      { label: "Self Awareness", value: 75 },
      { label: "Self Regulation", value: 78 },
      { label: "Empathy", value: 90 },
      { label: "Social Skills", value: 72 },
    ],
    careers: [
      { rank: 1, title: "Nurse / Doctor", match: 96, icon: "shield" },
      { rank: 2, title: "Teacher", match: 93, icon: "chart" },
      { rank: 3, title: "Social Worker", match: 89, icon: "layout" },
      { rank: 4, title: "HR Specialist", match: 84, icon: "cpu" },
      { rank: 5, title: "Administrative Manager", match: 80, icon: "code" },
    ],
  },
  ESTJ: {
    type: "ESTJ", label: "Executive", tagline: "Excellent administrators with unmatched ability to manage things and people.",
    summary: "You are a natural organizer and an authority on procedure. You bring order to chaos, take charge confidently, and expect the same dedication from those around you. You value tradition, loyalty, and hard work.",
    strengths: [
      { title: "Organized", desc: "Creates efficient systems and upholds order." },
      { title: "Dedicated", desc: "Sees tasks through to completion with full effort." },
      { title: "Strong-Willed", desc: "Confident in decisions and not easily swayed." },
      { title: "Loyal", desc: "Deeply committed to family, community, and tradition." },
      { title: "Honest", desc: "Values directness and clear communication." },
    ],
    weaknesses: [
      { title: "Rigid", desc: "Struggles to adapt when rules and plans change." },
      { title: "Judgmental", desc: "Can be quick to dismiss unconventional thinking." },
      { title: "Bossy", desc: "May come across as controlling to others." },
      { title: "Emotionally Closed", desc: "Finds it hard to express or discuss feelings." },
    ],
    bigFive: [
      { trait: "Openness", value: 40, color: BF_COLORS.openness },
      { trait: "Conscientiousness", value: 94, color: BF_COLORS.conscientiousness },
      { trait: "Extraversion", value: 72, color: BF_COLORS.extraversion },
      { trait: "Agreeableness", value: 52, color: BF_COLORS.agreeableness },
      { trait: "Neuroticism", value: 25, color: BF_COLORS.neuroticism },
    ],
    eq: [
      { label: "Self Awareness", value: 65 },
      { label: "Self Regulation", value: 80 },
      { label: "Empathy", value: 50 },
      { label: "Social Skills", value: 78 },
    ],
    careers: [
      { rank: 1, title: "Operations Manager", match: 97, icon: "layout" },
      { rank: 2, title: "Financial Analyst", match: 93, icon: "chart" },
      { rank: 3, title: "Lawyer", match: 89, icon: "shield" },
      { rank: 4, title: "Military / Police Officer", match: 86, icon: "cpu" },
      { rank: 5, title: "School Principal", match: 82, icon: "code" },
    ],
  },
  ESFJ: {
    type: "ESFJ", label: "Consul", tagline: "Extraordinarily caring, social and popular people, always eager to help.",
    summary: "You are warm, caring, and wonderfully social. You thrive on creating harmony and are deeply invested in the wellbeing of those around you. You take pride in your relationships and your ability to bring people together.",
    strengths: [
      { title: "Caring", desc: "Genuinely invests in the happiness of others." },
      { title: "Loyal", desc: "Stands by friends and family unconditionally." },
      { title: "Warm", desc: "Creates an inclusive and welcoming environment." },
      { title: "Practical", desc: "Helps others with tangible, real-world support." },
      { title: "Social", desc: "Thrives in community and builds strong bonds." },
    ],
    weaknesses: [
      { title: "Needy for Approval", desc: "Struggles if they feel unappreciated." },
      { title: "Inflexible", desc: "Has difficulty with sudden changes to plans." },
      { title: "Conflict-Averse", desc: "Avoids necessary confrontation." },
      { title: "Vulnerable to Criticism", desc: "Takes negative feedback to heart." },
    ],
    bigFive: [
      { trait: "Openness", value: 44, color: BF_COLORS.openness },
      { trait: "Conscientiousness", value: 86, color: BF_COLORS.conscientiousness },
      { trait: "Extraversion", value: 82, color: BF_COLORS.extraversion },
      { trait: "Agreeableness", value: 92, color: BF_COLORS.agreeableness },
      { trait: "Neuroticism", value: 55, color: BF_COLORS.neuroticism },
    ],
    eq: [
      { label: "Self Awareness", value: 70 },
      { label: "Self Regulation", value: 68 },
      { label: "Empathy", value: 88 },
      { label: "Social Skills", value: 90 },
    ],
    careers: [
      { rank: 1, title: "Event Coordinator", match: 95, icon: "layout" },
      { rank: 2, title: "Nurse / Healthcare Worker", match: 92, icon: "shield" },
      { rank: 3, title: "Teacher", match: 88, icon: "chart" },
      { rank: 4, title: "Office Manager", match: 84, icon: "cpu" },
      { rank: 5, title: "Sales Representative", match: 80, icon: "code" },
    ],
  },
  ISTP: {
    type: "ISTP", label: "Virtuoso", tagline: "Bold and practical experimenters, masters of all kinds of tools.",
    summary: "You are a highly capable problem-solver with a calm, analytical approach and a love for hands-on experience. You understand how systems work at a fundamental level and can improvise brilliant solutions in high-pressure situations.",
    strengths: [
      { title: "Practical", desc: "Solves problems with hands-on expertise." },
      { title: "Calm Under Pressure", desc: "Stays cool in crisis situations." },
      { title: "Optimistic", desc: "Approaches challenges with quiet confidence." },
      { title: "Creative", desc: "Finds innovative solutions to mechanical problems." },
      { title: "Direct", desc: "Communicates clearly without unnecessary words." },
    ],
    weaknesses: [
      { title: "Private", desc: "Rarely shares feelings or deeper thoughts." },
      { title: "Insensitive", desc: "May be blunt to the point of seeming callous." },
      { title: "Risk-Prone", desc: "Drawn to thrills in ways that can backfire." },
      { title: "Easily Bored", desc: "Loses interest once the challenge is gone." },
    ],
    bigFive: [
      { trait: "Openness", value: 65, color: BF_COLORS.openness },
      { trait: "Conscientiousness", value: 55, color: BF_COLORS.conscientiousness },
      { trait: "Extraversion", value: 28, color: BF_COLORS.extraversion },
      { trait: "Agreeableness", value: 42, color: BF_COLORS.agreeableness },
      { trait: "Neuroticism", value: 28, color: BF_COLORS.neuroticism },
    ],
    eq: [
      { label: "Self Awareness", value: 65 },
      { label: "Self Regulation", value: 72 },
      { label: "Empathy", value: 50 },
      { label: "Social Skills", value: 55 },
    ],
    careers: [
      { rank: 1, title: "Mechanical / Software Engineer", match: 96, icon: "code" },
      { rank: 2, title: "Pilot / Racer", match: 92, icon: "cpu" },
      { rank: 3, title: "Forensic Scientist", match: 88, icon: "shield" },
      { rank: 4, title: "Athlete", match: 84, icon: "chart" },
      { rank: 5, title: "Technical Specialist", match: 80, icon: "layout" },
    ],
  },
  ISFP: {
    type: "ISFP", label: "Adventurer", tagline: "Flexible and charming artists, always ready to explore something new.",
    summary: "You are a gentle, artistic soul with a deep appreciation for beauty and an easygoing nature that draws others in. You live in the present, express yourself through creativity, and value authenticity above all else.",
    strengths: [
      { title: "Artistic", desc: "Exceptional sense of aesthetics and creative expression." },
      { title: "Charming", desc: "Warm and easygoing with a quiet charisma." },
      { title: "Imaginative", desc: "Brings originality and freshness to their work." },
      { title: "Open-Minded", desc: "Embraces diverse lifestyles and ways of thinking." },
      { title: "Passionate", desc: "Deeply committed to causes and people they love." },
    ],
    weaknesses: [
      { title: "Unpredictable", desc: "May shift directions without warning." },
      { title: "Avoids Confrontation", desc: "Struggles to address conflict head-on." },
      { title: "Overly Competitive", desc: "Can become insecure when comparing themselves to others." },
      { title: "Self-Critical", desc: "Internally harsh on themselves when they fall short." },
    ],
    bigFive: [
      { trait: "Openness", value: 88, color: BF_COLORS.openness },
      { trait: "Conscientiousness", value: 48, color: BF_COLORS.conscientiousness },
      { trait: "Extraversion", value: 38, color: BF_COLORS.extraversion },
      { trait: "Agreeableness", value: 85, color: BF_COLORS.agreeableness },
      { trait: "Neuroticism", value: 58, color: BF_COLORS.neuroticism },
    ],
    eq: [
      { label: "Self Awareness", value: 78 },
      { label: "Self Regulation", value: 60 },
      { label: "Empathy", value: 85 },
      { label: "Social Skills", value: 65 },
    ],
    careers: [
      { rank: 1, title: "Visual Artist / Designer", match: 96, icon: "layout" },
      { rank: 2, title: "Musician / Performer", match: 93, icon: "code" },
      { rank: 3, title: "Photographer", match: 90, icon: "cpu" },
      { rank: 4, title: "Fashion Designer", match: 86, icon: "chart" },
      { rank: 5, title: "Therapist", match: 80, icon: "shield" },
    ],
  },
  ESTP: {
    type: "ESTP", label: "Entrepreneur", tagline: "Smart, energetic and very perceptive people who truly enjoy living on the edge.",
    summary: "You are a bold, action-oriented individual who thrives in fast-moving, high-stakes environments. You have an uncanny ability to read people and situations and are at your best when improvising in real-time.",
    strengths: [
      { title: "Bold", desc: "Takes risks and charges into challenging situations." },
      { title: "Rational", desc: "Focuses on facts and immediate results." },
      { title: "Original", desc: "Brings a unique, energetic spark to everything." },
      { title: "Perceptive", desc: "Reads rooms and people instantly." },
      { title: "Sociable", desc: "Charismatic and deeply engaging in any setting." },
    ],
    weaknesses: [
      { title: "Insensitive", desc: "Can be blunt or inconsiderate of emotions." },
      { title: "Impatient", desc: "Struggles with long-term, slow-moving tasks." },
      { title: "Risk-Addicted", desc: "Thrives on excitement in potentially reckless ways." },
      { title: "Unstructured", desc: "Resists planning and long-term commitment." },
    ],
    bigFive: [
      { trait: "Openness", value: 70, color: BF_COLORS.openness },
      { trait: "Conscientiousness", value: 45, color: BF_COLORS.conscientiousness },
      { trait: "Extraversion", value: 88, color: BF_COLORS.extraversion },
      { trait: "Agreeableness", value: 45, color: BF_COLORS.agreeableness },
      { trait: "Neuroticism", value: 30, color: BF_COLORS.neuroticism },
    ],
    eq: [
      { label: "Self Awareness", value: 65 },
      { label: "Self Regulation", value: 55 },
      { label: "Empathy", value: 60 },
      { label: "Social Skills", value: 88 },
    ],
    careers: [
      { rank: 1, title: "Entrepreneur / Trader", match: 97, icon: "chart" },
      { rank: 2, title: "Sales Manager", match: 93, icon: "layout" },
      { rank: 3, title: "Detective / Investigator", match: 89, icon: "shield" },
      { rank: 4, title: "Marketing Executive", match: 85, icon: "cpu" },
      { rank: 5, title: "Sports Coach", match: 81, icon: "code" },
    ],
  },
  ESFP: {
    type: "ESFP", label: "Entertainer", tagline: "Spontaneous, energetic and enthusiastic people — life is never boring around them.",
    summary: "You are the life of the party — vivacious, spontaneous, and full of warmth. You love people, love fun, and have a natural talent for making others feel seen and celebrated. Life is your stage.",
    strengths: [
      { title: "Energetic", desc: "Brings fun and enthusiasm to any environment." },
      { title: "Warm", desc: "Makes everyone around them feel included and valued." },
      { title: "Spontaneous", desc: "Lives fully in the moment with joy and freedom." },
      { title: "Practical", desc: "Takes immediate action to solve problems." },
      { title: "Observant", desc: "Keenly aware of others' feelings and moods." },
    ],
    weaknesses: [
      { title: "Easily Bored", desc: "Struggles with long, routine, or abstract tasks." },
      { title: "Sensitive", desc: "Takes criticism personally and deeply." },
      { title: "Poor Long-Term Planning", desc: "Lives in the moment at the expense of the future." },
      { title: "Unfocused", desc: "Easily distracted by new and exciting things." },
    ],
    bigFive: [
      { trait: "Openness", value: 78, color: BF_COLORS.openness },
      { trait: "Conscientiousness", value: 40, color: BF_COLORS.conscientiousness },
      { trait: "Extraversion", value: 92, color: BF_COLORS.extraversion },
      { trait: "Agreeableness", value: 90, color: BF_COLORS.agreeableness },
      { trait: "Neuroticism", value: 58, color: BF_COLORS.neuroticism },
    ],
    eq: [
      { label: "Self Awareness", value: 72 },
      { label: "Self Regulation", value: 52 },
      { label: "Empathy", value: 88 },
      { label: "Social Skills", value: 92 },
    ],
    careers: [
      { rank: 1, title: "Entertainer / Actor", match: 97, icon: "layout" },
      { rank: 2, title: "Event Planner", match: 93, icon: "chart" },
      { rank: 3, title: "Public Relations", match: 89, icon: "cpu" },
      { rank: 4, title: "Fashion / Lifestyle Blogger", match: 85, icon: "code" },
      { rank: 5, title: "Tour Guide", match: 81, icon: "shield" },
    ],
  },
};

export function getMBTIProfile(type: MBTIType): MBTIProfile {
  return profiles[type] ?? profiles["INTJ"];
}

/** Derive trait bars from scores (% toward first pole) */
export function getTraitBars(scores: MBTIScores) {
  return [
    {
      code: scores.E >= 50 ? "E" : "I",
      label: scores.E >= 50 ? "Extroverted" : "Introverted",
      value: scores.E >= 50 ? scores.E : 100 - scores.E,
      opposite: scores.E >= 50 ? "I" : "E",
    },
    {
      code: scores.S >= 50 ? "S" : "N",
      label: scores.S >= 50 ? "Sensing" : "Intuitive",
      value: scores.S >= 50 ? scores.S : 100 - scores.S,
      opposite: scores.S >= 50 ? "N" : "S",
    },
    {
      code: scores.T >= 50 ? "T" : "F",
      label: scores.T >= 50 ? "Thinking" : "Feeling",
      value: scores.T >= 50 ? scores.T : 100 - scores.T,
      opposite: scores.T >= 50 ? "F" : "T",
    },
    {
      code: scores.J >= 50 ? "J" : "P",
      label: scores.J >= 50 ? "Judging" : "Perceiving",
      value: scores.J >= 50 ? scores.J : 100 - scores.J,
      opposite: scores.J >= 50 ? "P" : "J",
    },
  ];
}

export const DIMENSION_LABELS: Record<Dimension, { name: string; poles: string }> = {
  EI: { name: "Energy", poles: "E / I" },
  SN: { name: "Information", poles: "S / N" },
  TF: { name: "Decisions", poles: "T / F" },
  JP: { name: "Lifestyle", poles: "J / P" },
};
