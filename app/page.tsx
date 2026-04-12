"use client"

import { useState, useEffect, useRef } from "react"

const BRAND = {
  pink: "#E8415A",
  purple: "#9B5DE5",
  grad: "linear-gradient(135deg, #E8415A 0%, #C0447C 40%, #9B5DE5 100%)",
  gradBar: "linear-gradient(90deg, #E8415A, #9B5DE5)",
  dark: "#ffffff",
  card: "#f8f7fc",
  cardBorder: "rgba(155,93,229,0.18)",
  text: "#1a1225",
  muted: "rgba(26,18,37,0.5)",
}

const UPI_ID = "saarv.global@upi"
const PRICE = "₹1,999"

const PURPOSES = [
  { id: "career", label: "Career Guidance", icon: "🎯" },
  { id: "higher_ed", label: "Higher Education Planning", icon: "🎓" },
  { id: "self", label: "Self Development", icon: "🌱" },
  { id: "corporate", label: "Corporate / HR Assessment", icon: "🏢" },
]

const QUESTIONS = [
  { id: 1, section: "Growth Mindset", text: "When I face a difficult challenge, I see it as an opportunity to grow.", options: ["Strongly Agree", "Agree", "Neutral", "Disagree", "Strongly Disagree"] },
  { id: 2, section: "Growth Mindset", text: "I believe my abilities and intelligence can be developed through dedication and hard work.", options: ["Strongly Agree", "Agree", "Neutral", "Disagree", "Strongly Disagree"] },
  { id: 3, section: "Growth Mindset", text: "I actively seek feedback even when it might be critical of my work.", options: ["Strongly Agree", "Agree", "Neutral", "Disagree", "Strongly Disagree"] },
  { id: 4, section: "Achievement Motivation", text: "I set ambitious goals and persistently work toward achieving them.", options: ["Strongly Agree", "Agree", "Neutral", "Disagree", "Strongly Disagree"] },
  { id: 5, section: "Achievement Motivation", text: "I feel a strong urge to compete and outperform my previous best.", options: ["Strongly Agree", "Agree", "Neutral", "Disagree", "Strongly Disagree"] },
  { id: 6, section: "Achievement Motivation", text: "Recognition and respect from peers motivates me significantly.", options: ["Strongly Agree", "Agree", "Neutral", "Disagree", "Strongly Disagree"] },
  { id: 7, section: "Emotional Intelligence", text: "I can accurately identify and name the emotions I am experiencing.", options: ["Strongly Agree", "Agree", "Neutral", "Disagree", "Strongly Disagree"] },
  { id: 8, section: "Emotional Intelligence", text: "I find it easy to empathize with others, even in difficult situations.", options: ["Strongly Agree", "Agree", "Neutral", "Disagree", "Strongly Disagree"] },
  { id: 9, section: "Emotional Intelligence", text: "I manage my emotional reactions well under pressure or conflict.", options: ["Strongly Agree", "Agree", "Neutral", "Disagree", "Strongly Disagree"] },
  { id: 10, section: "Logical Thinking", text: "I prefer to gather all facts before making a decision.", options: ["Strongly Agree", "Agree", "Neutral", "Disagree", "Strongly Disagree"] },
  { id: 11, section: "Logical Thinking", text: "I enjoy solving complex problems through systematic analysis.", options: ["Strongly Agree", "Agree", "Neutral", "Disagree", "Strongly Disagree"] },
  { id: 12, section: "Logical Thinking", text: "I rarely make decisions based on gut feeling alone.", options: ["Strongly Agree", "Agree", "Neutral", "Disagree", "Strongly Disagree"] },
  { id: 13, section: "Learning Agility", text: "I quickly adapt when I need to learn something entirely new.", options: ["Strongly Agree", "Agree", "Neutral", "Disagree", "Strongly Disagree"] },
  { id: 14, section: "Learning Agility", text: "I proactively seek out new knowledge even when not required.", options: ["Strongly Agree", "Agree", "Neutral", "Disagree", "Strongly Disagree"] },
  { id: 15, section: "Learning Agility", text: "I enjoy exploring topics outside my core area of expertise.", options: ["Strongly Agree", "Agree", "Neutral", "Disagree", "Strongly Disagree"] },
  { id: 16, section: "Stress Management", text: "I remain calm and focused when juggling multiple tasks with tight deadlines.", options: ["Strongly Agree", "Agree", "Neutral", "Disagree", "Strongly Disagree"] },
  { id: 17, section: "Stress Management", text: "I have effective strategies to recover quickly from stressful situations.", options: ["Strongly Agree", "Agree", "Neutral", "Disagree", "Strongly Disagree"] },
  { id: 18, section: "Stress Management", text: "Pressure at work energizes rather than drains me.", options: ["Strongly Agree", "Agree", "Neutral", "Disagree", "Strongly Disagree"] },
  { id: 19, section: "Adaptability", text: "I am comfortable working in environments where processes change frequently.", options: ["Strongly Agree", "Agree", "Neutral", "Disagree", "Strongly Disagree"] },
  { id: 20, section: "Adaptability", text: "I embrace uncertainty as a normal part of professional life.", options: ["Strongly Agree", "Agree", "Neutral", "Disagree", "Strongly Disagree"] },
  { id: 21, section: "Adaptability", text: "I quickly adjust my plans when unexpected situations arise.", options: ["Strongly Agree", "Agree", "Neutral", "Disagree", "Strongly Disagree"] },
  { id: 22, section: "Collaboration & Teamwork", text: "I actively contribute to team discussions and group problem-solving.", options: ["Strongly Agree", "Agree", "Neutral", "Disagree", "Strongly Disagree"] },
  { id: 23, section: "Collaboration & Teamwork", text: "I prioritize team success over personal credit.", options: ["Strongly Agree", "Agree", "Neutral", "Disagree", "Strongly Disagree"] },
  { id: 24, section: "Collaboration & Teamwork", text: "I feel energized working closely with others towards a shared goal.", options: ["Strongly Agree", "Agree", "Neutral", "Disagree", "Strongly Disagree"] },
  { id: 25, section: "Responsibility & Discipline", text: "I consistently follow through on commitments, even when it's inconvenient.", options: ["Strongly Agree", "Agree", "Neutral", "Disagree", "Strongly Disagree"] },
  { id: 26, section: "Responsibility & Discipline", text: "I maintain a structured routine to manage my responsibilities.", options: ["Strongly Agree", "Agree", "Neutral", "Disagree", "Strongly Disagree"] },
  { id: 27, section: "Responsibility & Discipline", text: "I take ownership of mistakes rather than deflecting blame.", options: ["Strongly Agree", "Agree", "Neutral", "Disagree", "Strongly Disagree"] },
  { id: 28, section: "Risk Orientation", text: "I am willing to take calculated risks to achieve significant goals.", options: ["Strongly Agree", "Agree", "Neutral", "Disagree", "Strongly Disagree"] },
  { id: 29, section: "Risk Orientation", text: "I prefer trying new approaches even when the outcome is uncertain.", options: ["Strongly Agree", "Agree", "Neutral", "Disagree", "Strongly Disagree"] },
  { id: 30, section: "Risk Orientation", text: "I can make decisions confidently even without complete information.", options: ["Strongly Agree", "Agree", "Neutral", "Disagree", "Strongly Disagree"] },
]

const QR_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="180" height="180">
  <rect width="200" height="200" fill="white"/>
  <rect x="10" y="10" width="70" height="70" fill="none" stroke="#0E0E14" stroke-width="6" rx="4"/>
  <rect x="22" y="22" width="46" height="46" fill="#0E0E14" rx="2"/>
  <rect x="30" y="30" width="30" height="30" fill="white" rx="1"/>
  <rect x="38" y="38" width="14" height="14" fill="#0E0E14" rx="1"/>
  <rect x="120" y="10" width="70" height="70" fill="none" stroke="#0E0E14" stroke-width="6" rx="4"/>
  <rect x="132" y="22" width="46" height="46" fill="#0E0E14" rx="2"/>
  <rect x="140" y="30" width="30" height="30" fill="white" rx="1"/>
  <rect x="148" y="38" width="14" height="14" fill="#0E0E14" rx="1"/>
  <rect x="10" y="120" width="70" height="70" fill="none" stroke="#0E0E14" stroke-width="6" rx="4"/>
  <rect x="22" y="132" width="46" height="46" fill="#0E0E14" rx="2"/>
  <rect x="30" y="140" width="30" height="30" fill="white" rx="1"/>
  <rect x="38" y="148" width="14" height="14" fill="#0E0E14" rx="1"/>
  <rect x="95" y="10" width="8" height="8" fill="#0E0E14"/>
  <rect x="107" y="10" width="8" height="8" fill="#0E0E14"/>
  <rect x="95" y="22" width="8" height="8" fill="#0E0E14"/>
  <rect x="107" y="22" width="8" height="8" fill="#0E0E14"/>
  <rect x="95" y="34" width="8" height="8" fill="#0E0E14"/>
  <rect x="95" y="46" width="8" height="8" fill="#0E0E14"/>
  <rect x="107" y="46" width="8" height="8" fill="#0E0E14"/>
  <rect x="95" y="58" width="8" height="8" fill="#0E0E14"/>
  <rect x="107" y="34" width="8" height="8" fill="#0E0E14"/>
  <rect x="95" y="95" width="8" height="8" fill="#0E0E14"/>
  <rect x="107" y="95" width="8" height="8" fill="#0E0E14"/>
  <rect x="119" y="95" width="8" height="8" fill="#0E0E14"/>
  <rect x="131" y="95" width="8" height="8" fill="#0E0E14"/>
  <rect x="143" y="95" width="8" height="8" fill="#0E0E14"/>
  <rect x="155" y="95" width="8" height="8" fill="#0E0E14"/>
  <rect x="167" y="95" width="8" height="8" fill="#0E0E14"/>
  <rect x="179" y="95" width="8" height="8" fill="#0E0E14"/>
  <rect x="95" y="107" width="8" height="8" fill="#0E0E14"/>
  <rect x="119" y="107" width="8" height="8" fill="#0E0E14"/>
  <rect x="143" y="107" width="8" height="8" fill="#0E0E14"/>
  <rect x="167" y="107" width="8" height="8" fill="#0E0E14"/>
  <rect x="95" y="119" width="8" height="8" fill="#0E0E14"/>
  <rect x="107" y="119" width="8" height="8" fill="#0E0E14"/>
  <rect x="131" y="119" width="8" height="8" fill="#0E0E14"/>
  <rect x="155" y="119" width="8" height="8" fill="#0E0E14"/>
  <rect x="179" y="119" width="8" height="8" fill="#0E0E14"/>
  <rect x="95" y="131" width="8" height="8" fill="#0E0E14"/>
  <rect x="119" y="131" width="8" height="8" fill="#0E0E14"/>
  <rect x="143" y="131" width="8" height="8" fill="#0E0E14"/>
  <rect x="95" y="143" width="8" height="8" fill="#0E0E14"/>
  <rect x="107" y="143" width="8" height="8" fill="#0E0E14"/>
  <rect x="131" y="143" width="8" height="8" fill="#0E0E14"/>
  <rect x="155" y="143" width="8" height="8" fill="#0E0E14"/>
  <rect x="95" y="155" width="8" height="8" fill="#0E0E14"/>
  <rect x="119" y="155" width="8" height="8" fill="#0E0E14"/>
  <rect x="167" y="155" width="8" height="8" fill="#0E0E14"/>
  <rect x="95" y="167" width="8" height="8" fill="#0E0E14"/>
  <rect x="107" y="167" width="8" height="8" fill="#0E0E14"/>
  <rect x="131" y="167" width="8" height="8" fill="#0E0E14"/>
  <rect x="155" y="167" width="8" height="8" fill="#0E0E14"/>
  <rect x="179" y="167" width="8" height="8" fill="#0E0E14"/>
  <rect x="95" y="179" width="8" height="8" fill="#0E0E14"/>
  <rect x="119" y="179" width="8" height="8" fill="#0E0E14"/>
  <rect x="143" y="179" width="8" height="8" fill="#0E0E14"/>
  <rect x="167" y="179" width="8" height="8" fill="#0E0E14"/>
</svg>`

// Storage helpers with SSR protection
interface User {
  name: string
  email: string
  pass?: string
  isAdmin?: boolean
  verified?: boolean
}

interface Submission {
  id: number
  userId: string
  userName: string
  userEmail: string
  purpose: string
  answers: Record<number, string>
  screenshotName: string
  screenshotData: string
  submittedAt: string
  status: "pending" | "approved" | "rejected"
  reportUrl: string | null
}

const getDB = () => {
  if (typeof window === "undefined") {
    return { users: [] as User[], submissions: [] as Submission[], save: () => {} }
  }
  const users: User[] = JSON.parse(localStorage.getItem("sg_users") || "[]")
  const submissions: Submission[] = JSON.parse(localStorage.getItem("sg_submissions") || "[]")
  return {
    users,
    submissions,
    save: () => {
      localStorage.setItem("sg_users", JSON.stringify(users))
      localStorage.setItem("sg_submissions", JSON.stringify(submissions))
    },
  }
}

// Trait analysis data for report generation
const TRAIT_ANALYSIS = {
  "Growth Mindset": {
    excellent: { min: 85, interpretation: "strongly believes in learning, self-improvement, and moving forward after failure. Sees challenges as opportunities.", careerImpact: "High long-term career sustainability, adaptability, and promotion potential.", suggestion: "Continue setting learning goals every 6 months and track skill progress." },
    veryStrong: { min: 70, interpretation: "has a strong belief in personal development and views setbacks as learning experiences.", careerImpact: "Good career adaptability and growth trajectory.", suggestion: "Set quarterly learning goals and embrace challenging projects." },
    good: { min: 55, interpretation: "generally believes in self-improvement but may occasionally doubt abilities.", careerImpact: "Moderate adaptability; may need encouragement during setbacks.", suggestion: "Practice reframing failures as learning opportunities." },
    moderate: { min: 0, interpretation: "may sometimes feel abilities are fixed and struggle with setbacks.", careerImpact: "May need structured support during challenging periods.", suggestion: "Work on developing a more growth-oriented perspective through mentorship." }
  },
  "Achievement Motivation": {
    excellent: { min: 85, interpretation: "is highly driven by success, respect, and accomplishment.", careerImpact: "Strong fit for competitive, goal-driven careers such as management, consulting, leadership, and corporate roles.", suggestion: "Channel ambition into measurable milestones (certifications, internships, leadership roles)." },
    veryStrong: { min: 70, interpretation: "shows strong drive for achievement and recognition.", careerImpact: "Well-suited for competitive environments and leadership tracks.", suggestion: "Set ambitious but achievable goals and track progress regularly." },
    good: { min: 55, interpretation: "has moderate achievement drive with balanced priorities.", careerImpact: "Good for steady career growth in supportive environments.", suggestion: "Identify key motivators and align career choices accordingly." },
    moderate: { min: 0, interpretation: "may need external motivation to pursue ambitious goals.", careerImpact: "Better suited for collaborative rather than highly competitive environments.", suggestion: "Find intrinsic motivators and connect work to personal values." }
  },
  "Emotional Intelligence": {
    excellent: { min: 85, interpretation: "shows emotional maturity, empathy, and balanced emotional responses.", careerImpact: "Excellent for teamwork, leadership development, HR, training, counseling, and management roles.", suggestion: "Practice advanced communication and conflict-handling skills to enhance leadership readiness." },
    veryStrong: { min: 70, interpretation: "demonstrates strong emotional awareness and empathy.", careerImpact: "Well-suited for people-oriented roles and leadership positions.", suggestion: "Continue developing active listening and emotional regulation skills." },
    good: { min: 55, interpretation: "has good emotional awareness with room for improvement in certain areas.", careerImpact: "Suitable for most collaborative work environments.", suggestion: "Practice recognizing emotional triggers and responding thoughtfully." },
    moderate: { min: 0, interpretation: "may sometimes struggle with emotional awareness or regulation.", careerImpact: "May benefit from roles with structured interactions initially.", suggestion: "Focus on developing self-awareness through reflection and feedback." }
  },
  "Logical Thinking": {
    excellent: { min: 85, interpretation: "Decision-making is primarily logic-based rather than impulsive.", careerImpact: "Strong for analytical, strategic, corporate, research, and planning careers.", suggestion: "Develop data interpretation and critical thinking through case studies and projects." },
    veryStrong: { min: 70, interpretation: "shows strong analytical abilities and systematic thinking.", careerImpact: "Well-suited for roles requiring analysis and strategic planning.", suggestion: "Continue developing problem-solving skills through complex projects." },
    good: { min: 55, interpretation: "demonstrates good logical reasoning with occasional intuitive decisions.", careerImpact: "Suitable for roles that balance analysis with creativity.", suggestion: "Practice structured decision-making frameworks." },
    moderate: { min: 0, interpretation: "may rely more on intuition than systematic analysis.", careerImpact: "May excel in creative or people-oriented roles.", suggestion: "Develop analytical skills through data-driven projects." }
  },
  "Learning Agility": {
    excellent: { min: 85, interpretation: "enjoys learning new skills and personal growth.", careerImpact: "High future employability and adaptability in evolving industries.", suggestion: "Regularly upskill in digital, communication, and leadership tools." },
    veryStrong: { min: 70, interpretation: "shows strong appetite for learning and skill development.", careerImpact: "Good adaptability for changing industry demands.", suggestion: "Pursue continuous learning through courses and certifications." },
    good: { min: 55, interpretation: "is open to learning but may prefer familiar areas.", careerImpact: "Moderate adaptability; may need encouragement for new skill areas.", suggestion: "Challenge yourself to learn one new skill every quarter." },
    moderate: { min: 0, interpretation: "may prefer sticking to known skills and methods.", careerImpact: "May need structured training for new competencies.", suggestion: "Start with small, manageable learning goals to build confidence." }
  },
  "Stress Management": {
    excellent: { min: 85, interpretation: "handles stress exceptionally well and thrives under pressure.", careerImpact: "Excellent for high-pressure, fast-paced environments.", suggestion: "Continue maintaining healthy stress management practices." },
    veryStrong: { min: 70, interpretation: "manages stress well with effective coping strategies.", careerImpact: "Good fit for demanding roles with proper support.", suggestion: "Develop additional resilience techniques for peak periods." },
    good: { min: 55, interpretation: "handles stress moderately well but feels pressure during multitasking with tight deadlines.", careerImpact: "May feel challenged in high-pressure, chaotic work environments initially.", suggestion: "Practice time management techniques, prioritization tools, and mindfulness habits." },
    moderate: { min: 0, interpretation: "may struggle with high-pressure situations.", careerImpact: "Better suited for roles with predictable workloads initially.", suggestion: "Develop stress management techniques and seek balanced work environments." }
  },
  "Adaptability": {
    excellent: { min: 85, interpretation: "thrives in changing environments and embraces uncertainty.", careerImpact: "Excellent for dynamic industries and startup environments.", suggestion: "Leverage adaptability as a key strength in career development." },
    veryStrong: { min: 70, interpretation: "adapts well to change with minimal adjustment time.", careerImpact: "Good fit for evolving roles and industries.", suggestion: "Continue embracing change and uncertain situations." },
    good: { min: 55, interpretation: "prefers predictable and structured environments.", careerImpact: "Best suited for organized, system-based roles. May need time to adjust to uncertain environments.", suggestion: "Gradually expose yourself to dynamic projects and leadership simulations." },
    moderate: { min: 0, interpretation: "strongly prefers stability and may find change challenging.", careerImpact: "Best suited for established, structured organizations.", suggestion: "Practice adapting to small changes before taking on larger transitions." }
  },
  "Collaboration & Teamwork": {
    excellent: { min: 85, interpretation: "excels in team environments and prioritizes collective success.", careerImpact: "Excellent team contributor and future team leader.", suggestion: "Participate in group projects, clubs, and leadership activities." },
    veryStrong: { min: 70, interpretation: "prefers supportive and collaborative environments.", careerImpact: "Strong team contributor with leadership potential.", suggestion: "Take on coordination roles in team projects." },
    good: { min: 55, interpretation: "works well in teams with good individual contribution balance.", careerImpact: "Suitable for roles requiring both independent and team work.", suggestion: "Develop facilitation and coordination skills." },
    moderate: { min: 0, interpretation: "may prefer independent work over team collaboration.", careerImpact: "May excel in specialist or independent contributor roles.", suggestion: "Practice collaborative skills through structured team activities." }
  },
  "Responsibility & Discipline": {
    excellent: { min: 85, interpretation: "is highly responsible, reliable, and consistent.", careerImpact: "Strong employer trust potential and leadership credibility.", suggestion: "Take ownership roles in academic or professional groups." },
    veryStrong: { min: 70, interpretation: "demonstrates strong reliability and accountability.", careerImpact: "Well-suited for roles requiring trust and follow-through.", suggestion: "Continue building reputation for dependability." },
    good: { min: 55, interpretation: "generally reliable with occasional need for external accountability.", careerImpact: "Good for structured environments with clear expectations.", suggestion: "Develop personal systems for tracking commitments." },
    moderate: { min: 0, interpretation: "may benefit from external structure and accountability.", careerImpact: "Best in roles with clear guidelines and regular check-ins.", suggestion: "Build habits around commitment tracking and follow-through." }
  },
  "Risk Orientation": {
    excellent: { min: 85, interpretation: "is comfortable taking calculated risks and making decisions with uncertainty.", careerImpact: "Excellent for entrepreneurial, innovation, and leadership roles.", suggestion: "Leverage risk-taking ability in strategic career moves." },
    veryStrong: { min: 70, interpretation: "shows good balance between risk-taking and caution.", careerImpact: "Good for roles requiring innovation within structured environments.", suggestion: "Continue developing confidence in decision-making." },
    good: { min: 55, interpretation: "has moderate risk-taking ability; prefers calculated decisions.", careerImpact: "Good for stable corporate careers, may require confidence for entrepreneurial roles.", suggestion: "Practice decision-making in low-risk simulations to build confidence." },
    moderate: { min: 0, interpretation: "prefers security and may avoid uncertain situations.", careerImpact: "Best suited for stable, predictable career paths.", suggestion: "Gradually build risk tolerance through small calculated decisions." }
  }
}

// Calculate section scores from answers
const calculateScores = (answers: Record<number, string>) => {
  const sections = [
    "Growth Mindset", "Achievement Motivation", "Emotional Intelligence",
    "Logical Thinking", "Learning Agility", "Stress Management",
    "Adaptability", "Collaboration & Teamwork", "Responsibility & Discipline", "Risk Orientation"
  ]
  
  const scoreMap: Record<string, number> = {
    "Strongly Agree": 100,
    "Agree": 80,
    "Neutral": 60,
    "Disagree": 40,
    "Strongly Disagree": 20
  }
  
  const sectionScores: Record<string, number> = {}
  
  sections.forEach(section => {
    const sectionQuestions = QUESTIONS.filter(q => q.section === section)
    const sectionAnswers = sectionQuestions.map(q => answers[q.id]).filter(Boolean)
    if (sectionAnswers.length > 0) {
      const total = sectionAnswers.reduce((sum, ans) => sum + (scoreMap[ans] || 60), 0)
      sectionScores[section] = Math.round(total / sectionAnswers.length)
    } else {
      sectionScores[section] = 60
    }
  })
  
  return sectionScores
}

// Get trait level based on score
const getTraitLevel = (score: number): "excellent" | "veryStrong" | "good" | "moderate" => {
  if (score >= 85) return "excellent"
  if (score >= 70) return "veryStrong"
  if (score >= 55) return "good"
  return "moderate"
}

// Get trait label for display
const getTraitLabel = (level: string): string => {
  const labels: Record<string, string> = {
    excellent: "Excellent",
    veryStrong: "Very Strong",
    good: "Good",
    moderate: "Moderate"
  }
  return labels[level] || "Moderate"
}

// Generate career domains based on scores
const generateCareerDomains = (scores: Record<string, number>) => {
  const domains: string[] = []
  
  if (scores["Achievement Motivation"] >= 70 && scores["Logical Thinking"] >= 70) {
    domains.push("Management & Business Administration")
  }
  if (scores["Emotional Intelligence"] >= 70 && scores["Collaboration & Teamwork"] >= 70) {
    domains.push("Human Resources")
    domains.push("Psychology / Counseling")
  }
  if (scores["Responsibility & Discipline"] >= 70 && scores["Achievement Motivation"] >= 70) {
    domains.push("Corporate Leadership Roles")
  }
  if (scores["Learning Agility"] >= 70) {
    domains.push("Education & Training")
    domains.push("Research & Policy Role")
  }
  if (scores["Logical Thinking"] >= 70) {
    domains.push("Consulting")
    domains.push("Business Analysis")
    domains.push("Strategy & Planning")
  }
  
  // Ensure at least some domains
  if (domains.length < 3) {
    if (!domains.includes("Business Analysis")) domains.push("Business Analysis")
    if (!domains.includes("Consulting")) domains.push("Consulting")
    if (!domains.includes("Strategy & Planning")) domains.push("Strategy & Planning")
  }
  
  return domains.slice(0, 9)
}

// Generate PDF Report
const generatePDFReport = async (submission: Submission, userName: string) => {
  const jsPDF = (await import("jspdf")).default
  const doc = new jsPDF()
  
  const scores = calculateScores(submission.answers)
  const overallScore = Math.round(Object.values(scores).reduce((a, b) => a + b, 0) / Object.keys(scores).length)
  
  const pink = "#E8415A"
  const purple = "#9B5DE5"
  const darkText = "#1a1225"
  const mutedText = "#666666"
  
  let pageNum = 1
  
  const addPageNumber = () => {
    doc.setFontSize(10)
    doc.setTextColor(mutedText)
    doc.text(`Page ${pageNum} of 9`, 105, 290, { align: "center" })
    pageNum++
  }
  
  const addNewPage = () => {
    doc.addPage()
    addPageNumber()
  }
  
  // PAGE 1: Cover with student details and overall score
  doc.setFontSize(24)
  doc.setTextColor(pink)
  doc.text("Psychometric Assessment Report", 105, 30, { align: "center" })
  
  // Student Details Box
  doc.setFillColor(248, 247, 252)
  doc.roundedRect(15, 45, 180, 50, 3, 3, "F")
  doc.setFontSize(14)
  doc.setTextColor(darkText)
  doc.text("STUDENT DETAILS", 20, 55)
  
  doc.setFontSize(11)
  doc.setTextColor(mutedText)
  doc.text(`Name: ${userName}`, 20, 65)
  doc.text(`Email: ${submission.userEmail}`, 20, 73)
  doc.text(`Assessment: Career-Oriented Psychometric Profiling`, 20, 81)
  doc.text(`Date: ${new Date(submission.submittedAt).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}`, 20, 89)
  
  // Overall Score Section
  doc.setFontSize(16)
  doc.setTextColor(darkText)
  doc.text("OVERALL CAREER READINESS SCORE", 105, 115, { align: "center" })
  
  // Score circle
  doc.setFillColor(155, 93, 229)
  doc.circle(105, 145, 25, "F")
  doc.setFontSize(24)
  doc.setTextColor(255, 255, 255)
  doc.text(`${overallScore}%`, 105, 150, { align: "center" })
  
  // Score interpretation
  doc.setFontSize(11)
  doc.setTextColor(mutedText)
  const interpretation = overallScore >= 80 
    ? `${userName.split(" ")[0]} demonstrates strong readiness for structured, growth-oriented academic and professional careers.`
    : overallScore >= 60
    ? `${userName.split(" ")[0]} shows good potential with areas for targeted development.`
    : `${userName.split(" ")[0]} has foundational strengths with significant growth opportunities.`
  
  const splitInterpretation = doc.splitTextToSize(interpretation, 170)
  doc.text(splitInterpretation, 105, 180, { align: "center" })
  
  // Score Chart
  doc.setFontSize(12)
  doc.setTextColor(darkText)
  doc.text("Trait Scores Overview", 20, 200)
  
  const traits = Object.entries(scores)
  const barStartX = 20
  const barWidth = 100
  const barHeight = 8
  let barY = 210
  
  traits.forEach(([trait, score]) => {
    doc.setFontSize(8)
    doc.setTextColor(mutedText)
    doc.text(trait, barStartX, barY - 2)
    
    // Background bar
    doc.setFillColor(240, 240, 240)
    doc.roundedRect(barStartX, barY, barWidth, barHeight, 2, 2, "F")
    
    // Score bar with gradient effect
    const scoreWidth = (score / 100) * barWidth
    if (score >= 85) {
      doc.setFillColor(34, 197, 94) // green
    } else if (score >= 70) {
      doc.setFillColor(59, 130, 246) // blue
    } else if (score >= 55) {
      doc.setFillColor(234, 179, 8) // yellow
    } else {
      doc.setFillColor(239, 68, 68) // red
    }
    doc.roundedRect(barStartX, barY, scoreWidth, barHeight, 2, 2, "F")
    
    // Score text
    doc.setFontSize(9)
    doc.setTextColor(darkText)
    doc.text(`${score}%`, barStartX + barWidth + 5, barY + 6)
    
    barY += 16
  })
  
  addPageNumber()
  
  // PAGES 2-5: Trait Analysis
  const traitEntries = Object.entries(scores)
  let traitIndex = 0
  
  for (let page = 0; page < 4; page++) {
    addNewPage()
    doc.setFontSize(16)
    doc.setTextColor(pink)
    doc.text("PERSONALITY TRAIT SCORES (CAREER PERSPECTIVE)", 105, 20, { align: "center" })
    
    let yPos = 35
    const traitsPerPage = page === 0 ? 3 : 3
    
    for (let i = 0; i < traitsPerPage && traitIndex < traitEntries.length; i++) {
      const [trait, score] = traitEntries[traitIndex]
      const level = getTraitLevel(score)
      const analysis = TRAIT_ANALYSIS[trait as keyof typeof TRAIT_ANALYSIS][level]
      
      // Trait header
      doc.setFillColor(248, 247, 252)
      doc.roundedRect(15, yPos, 180, 55, 3, 3, "F")
      
      doc.setFontSize(13)
      doc.setTextColor(purple)
      doc.text(`${traitIndex + 1}. ${trait.toUpperCase()}`, 20, yPos + 10)
      
      // Score badge
      doc.setFontSize(20)
      doc.setTextColor(pink)
      doc.text(`${score}%`, 175, yPos + 12, { align: "right" })
      
      doc.setFontSize(9)
      doc.setTextColor(mutedText)
      doc.text(getTraitLabel(level), 175, yPos + 20, { align: "right" })
      
      // Interpretation
      doc.setFontSize(10)
      doc.setTextColor(darkText)
      doc.text("Interpretation:", 20, yPos + 22)
      doc.setTextColor(mutedText)
      const interpText = doc.splitTextToSize(`${userName.split(" ")[0]} ${analysis.interpretation}`, 150)
      doc.text(interpText, 20, yPos + 28)
      
      // Career Impact
      doc.setTextColor(darkText)
      doc.text("Career Impact:", 20, yPos + 38)
      doc.setTextColor(mutedText)
      const careerText = doc.splitTextToSize(analysis.careerImpact, 150)
      doc.text(careerText, 20, yPos + 44)
      
      // Suggestion
      doc.setTextColor(darkText)
      doc.text("Suggestion:", 20, yPos + 52)
      doc.setTextColor(mutedText)
      const suggestText = doc.splitTextToSize(analysis.suggestion, 150)
      doc.text(suggestText, 20, yPos + 58)
      
      yPos += 70
      traitIndex++
    }
  }
  
  // PAGE 6: Career Profile Summary & Domains
  addNewPage()
  doc.setFontSize(16)
  doc.setTextColor(pink)
  doc.text("CAREER PERSONALITY PROFILE SUMMARY", 105, 20, { align: "center" })
  
  doc.setFillColor(248, 247, 252)
  doc.roundedRect(15, 30, 180, 40, 3, 3, "F")
  
  doc.setFontSize(11)
  doc.setTextColor(darkText)
  doc.text(`${userName.split(" ")[0]} is best described as:`, 20, 42)
  
  doc.setTextColor(mutedText)
  const profileSummary = `A disciplined, growth-driven, emotionally intelligent, achievement-oriented learner with strong leadership potential in structured professional environments.`
  const summaryLines = doc.splitTextToSize(profileSummary, 170)
  doc.text(summaryLines, 20, 52)
  
  // Career Domains
  doc.setFontSize(14)
  doc.setTextColor(purple)
  doc.text(`BEST CAREER DOMAINS FOR ${userName.split(" ")[0].toUpperCase()}`, 20, 85)
  
  doc.setFontSize(10)
  doc.setTextColor(mutedText)
  doc.text("Based on personality alignment:", 20, 93)
  
  const domains = generateCareerDomains(scores)
  let domainY = 102
  domains.forEach(domain => {
    doc.setFillColor(232, 65, 90)
    doc.circle(23, domainY - 2, 2, "F")
    doc.setTextColor(darkText)
    doc.text(domain, 28, domainY)
    domainY += 10
  })
  
  // Work Environment Fit
  doc.setFontSize(14)
  doc.setTextColor(purple)
  doc.text("WORK ENVIRONMENT FIT", 20, domainY + 15)
  
  doc.setFontSize(11)
  doc.setTextColor(darkText)
  doc.text("Best environment:", 20, domainY + 27)
  
  doc.setFontSize(10)
  doc.setTextColor(mutedText)
  const bestEnv = ["Structured organizations", "Supportive culture", "Learning-focused companies", "Clear role expectations", "Growth-oriented leadership"]
  let envY = domainY + 35
  bestEnv.forEach(env => {
    doc.text(`• ${env}`, 25, envY)
    envY += 8
  })
  
  doc.setFontSize(11)
  doc.setTextColor(darkText)
  doc.text("Less suitable initially:", 20, envY + 5)
  
  doc.setFontSize(10)
  doc.setTextColor(mutedText)
  const lessEnv = ["Highly chaotic, unstructured roles", "Extreme multitasking pressure roles"]
  envY += 13
  lessEnv.forEach(env => {
    doc.text(`• ${env}`, 25, envY)
    envY += 8
  })
  
  // PAGE 7: Career Development Suggestions
  addNewPage()
  doc.setFontSize(16)
  doc.setTextColor(pink)
  doc.text("CAREER DEVELOPMENT SUGGESTIONS", 105, 20, { align: "center" })
  
  // Short-term
  doc.setFontSize(12)
  doc.setTextColor(purple)
  doc.text("Short-Term (Next 1-2 Years)", 20, 35)
  
  doc.setFontSize(10)
  doc.setTextColor(mutedText)
  const shortTerm = ["Skill certifications", "Internship exposure", "Leadership activities", "Communication skill development", "Career mentoring"]
  let stY = 43
  shortTerm.forEach(item => {
    doc.text(`• ${item}`, 25, stY)
    stY += 8
  })
  
  // Mid-term
  doc.setFontSize(12)
  doc.setTextColor(purple)
  doc.text("Mid-Term (3-5 Years)", 20, stY + 10)
  
  doc.setFontSize(10)
  doc.setTextColor(mutedText)
  const midTerm = ["Specialized domain mastery", "Leadership responsibility", "Strategic project involvement", "Career role clarity"]
  let mtY = stY + 18
  midTerm.forEach(item => {
    doc.text(`• ${item}`, 25, mtY)
    mtY += 8
  })
  
  // Long-term
  doc.setFontSize(12)
  doc.setTextColor(purple)
  doc.text("Long-Term", 20, mtY + 10)
  
  doc.setFontSize(10)
  doc.setTextColor(mutedText)
  const longTerm = ["Leadership or managerial roles", "Advisory or strategic positions", "Mentorship roles"]
  let ltY = mtY + 18
  longTerm.forEach(item => {
    doc.text(`• ${item}`, 25, ltY)
    ltY += 8
  })
  
  // Personality Development Plan
  doc.setFontSize(14)
  doc.setTextColor(purple)
  doc.text("PERSONALITY DEVELOPMENT PLAN", 20, ltY + 15)
  
  doc.setFontSize(10)
  doc.setTextColor(darkText)
  doc.text(`${userName.split(" ")[0]} should focus on:`, 20, ltY + 25)
  
  doc.setTextColor(mutedText)
  const devPlan = ["Multitasking improvement", "Pressure management", "Adaptability growth", "Confidence in uncertain situations"]
  let dpY = ltY + 33
  devPlan.forEach(item => {
    doc.text(`• ${item}`, 25, dpY)
    dpY += 8
  })
  
  doc.text("These will transform into a complete professional leader.", 20, dpY + 5)
  
  // Final Conclusion
  doc.setFontSize(14)
  doc.setTextColor(purple)
  doc.text("FINAL CAREER CONCLUSION", 20, dpY + 20)
  
  doc.setFontSize(10)
  doc.setTextColor(mutedText)
  const conclusion = `${userName} possesses excellent career potential with strong psychological foundations for long-term success. With structured growth, learning continuity, and leadership exposure, they can achieve high professional recognition and career satisfaction.`
  const conclusionLines = doc.splitTextToSize(conclusion, 170)
  doc.text(conclusionLines, 20, dpY + 30)
  
  // PAGE 8-9: Saarv Global Recommendations
  addNewPage()
  doc.setFontSize(16)
  doc.setTextColor(pink)
  doc.text("SAARV GLOBAL - RECOMMENDATION", 105, 20, { align: "center" })
  
  doc.setFontSize(10)
  doc.setTextColor(mutedText)
  const recIntro = `${userName.split(" ")[0]} has strong logical thinking, learning agility, discipline, and achievement motivation, which makes them ideal for tech-management, analytical, and strategic technology careers rather than only hardcore coding roles.`
  const recIntroLines = doc.splitTextToSize(recIntro, 170)
  doc.text(recIntroLines, 20, 35)
  
  doc.setFontSize(14)
  doc.setTextColor(purple)
  doc.text("BEST MASTER'S OPTIONS", 20, 55)
  
  // MS Options
  const msOptions = [
    { title: "MS in Business Analytics / Data Analytics", stars: 3, why: "Uses logic + analysis, Less coding pressure than pure CS, High global demand, Leadership + strategy potential", careers: "Business Analyst, Data Analyst, Strategy Analyst, Consultant" },
    { title: "MS in Management Information Systems (MIS)", stars: 2, why: "Tech + management combination, Structured corporate roles, Leadership growth", careers: "IT Consultant, Systems Analyst, Project Manager, Business Technology Analyst" },
    { title: "MS in Information Technology Management", stars: 1, why: "Best for leadership-oriented tech professionals, Less hardcore programming, Strong career ladder", careers: "IT Manager, Digital Transformation Consultant, Technology Strategist" }
  ]
  
  let msY = 65
  msOptions.forEach((opt, idx) => {
    doc.setFillColor(248, 247, 252)
    doc.roundedRect(15, msY, 180, 45, 3, 3, "F")
    
    doc.setFontSize(11)
    doc.setTextColor(darkText)
    doc.text(`${idx + 1}. ${opt.title}`, 20, msY + 10)
    
    // Stars
    doc.setTextColor(234, 179, 8)
    doc.text("★".repeat(opt.stars), 175, msY + 10, { align: "right" })
    
    doc.setFontSize(9)
    doc.setTextColor(mutedText)
    doc.text("Why best fit:", 20, msY + 18)
    const whyLines = doc.splitTextToSize(opt.why, 165)
    doc.text(whyLines, 20, msY + 24)
    
    doc.setTextColor(purple)
    doc.text("Careers:", 20, msY + 36)
    doc.setTextColor(mutedText)
    doc.text(opt.careers, 40, msY + 36)
    
    msY += 52
  })
  
  // PAGE 9: Additional recommendations
  addNewPage()
  doc.setFontSize(14)
  doc.setTextColor(purple)
  doc.text("ADDITIONAL OPTIONS", 20, 25)
  
  doc.setFillColor(248, 247, 252)
  doc.roundedRect(15, 32, 180, 35, 3, 3, "F")
  
  doc.setFontSize(11)
  doc.setTextColor(darkText)
  doc.text("4. MS in AI / Data Science (Optional)", 20, 42)
  doc.setFontSize(9)
  doc.setTextColor(mutedText)
  doc.text("Only recommended if they enjoy: Statistics, Coding, Research", 20, 50)
  
  doc.setFontSize(11)
  doc.setTextColor(darkText)
  doc.text("5. MBA in Technology Management (Later Option)", 20, 60)
  doc.setFontSize(9)
  doc.setTextColor(mutedText)
  doc.text("After 2-3 years of work experience.", 20, 68)
  
  // Less Recommended
  doc.setFontSize(12)
  doc.setTextColor(239, 68, 68)
  doc.text("LESS RECOMMENDED", 20, 85)
  
  doc.setFontSize(10)
  doc.setTextColor(mutedText)
  doc.text("(Not unsuitable, but less aligned)", 20, 93)
  const lessRec = ["Pure Software Engineering", "Hardcore Programming Research Tracks", "Very chaotic startup roles initially"]
  let lrY = 102
  lessRec.forEach(item => {
    doc.text(`• ${item}`, 25, lrY)
    lrY += 8
  })
  
  // Career Vision Path
  doc.setFontSize(14)
  doc.setTextColor(purple)
  doc.text("CAREER VISION PATH", 20, lrY + 15)
  
  // Visual path
  const pathY = lrY + 30
  doc.setFillColor(232, 65, 90)
  doc.roundedRect(20, pathY, 50, 20, 3, 3, "F")
  doc.setTextColor(255, 255, 255)
  doc.setFontSize(8)
  doc.text("Bachelor's", 45, pathY + 10, { align: "center" })
  doc.text("(Current)", 45, pathY + 16, { align: "center" })
  
  doc.setDrawColor(155, 93, 229)
  doc.line(70, pathY + 10, 85, pathY + 10)
  doc.text("→", 78, pathY + 11)
  
  doc.setFillColor(155, 93, 229)
  doc.roundedRect(85, pathY, 55, 20, 3, 3, "F")
  doc.setTextColor(255, 255, 255)
  doc.text("Master's", 112, pathY + 10, { align: "center" })
  doc.text("Analytics/MIS", 112, pathY + 16, { align: "center" })
  
  doc.line(140, pathY + 10, 155, pathY + 10)
  doc.text("→", 148, pathY + 11)
  
  doc.setFillColor(59, 130, 246)
  doc.roundedRect(155, pathY, 40, 20, 3, 3, "F")
  doc.setTextColor(255, 255, 255)
  doc.text("Leadership/", 175, pathY + 10, { align: "center" })
  doc.text("Strategy", 175, pathY + 16, { align: "center" })
  
  // Footer
  doc.setFontSize(10)
  doc.setTextColor(mutedText)
  doc.text("Report generated by Saarv Global - Career-Oriented Psychometric Profiling", 105, 280, { align: "center" })
  
  // Save PDF
  doc.save(`Psychometric_Report_${userName.replace(/\s+/g, "_")}.pdf`)
}

// Logo Component
function SaarvLogo({ size = 140 }: { size?: number }) {
  return (
    <img 
      src="/saarv-logo.png" 
      alt="Saarv Global" 
      style={{ 
        height: size, 
        width: "auto",
        objectFit: "contain"
      }} 
    />
  )
}

// Gradient Button
function GradBtn({
  children,
  onClick,
  style = {},
  disabled = false,
  sm = false,
}: {
  children: React.ReactNode
  onClick?: () => void
  style?: React.CSSProperties
  disabled?: boolean
  sm?: boolean
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        background: disabled ? "rgba(155,93,229,0.3)" : BRAND.grad,
        color: "white",
        border: "none",
        borderRadius: 10,
        padding: sm ? "10px 22px" : "14px 32px",
        fontFamily: "Calibri, Arial, sans-serif",
        fontSize: sm ? 14 : 16,
        fontWeight: 700,
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.5 : 1,
        transition: "opacity .2s, transform .1s",
        ...style,
      }}
    >
      {children}
    </button>
  )
}

// Input Component
function Input({
  label,
  type = "text",
  value,
  onChange,
  placeholder,
}: {
  label: string
  type?: string
  value: string
  onChange: (val: string) => void
  placeholder?: string
}) {
  return (
    <div style={{ marginBottom: 16 }}>
      <div
        style={{
          fontSize: 12,
          color: BRAND.muted,
          marginBottom: 6,
          fontFamily: "Calibri, Arial, sans-serif",
          letterSpacing: 1,
        }}
      >
        {label}
      </div>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        style={{
          width: "100%",
          boxSizing: "border-box",
          background: "#ffffff",
          border: `1px solid ${BRAND.cardBorder}`,
          borderRadius: 8,
          padding: "12px 14px",
          color: BRAND.text,
          fontSize: 15,
          fontFamily: "Calibri, Arial, sans-serif",
          outline: "none",
        }}
      />
    </div>
  )
}

// Progress Bar
function ProgressBar({ pct }: { pct: number }) {
  return (
    <div style={{ background: "rgba(155,93,229,0.1)", borderRadius: 4, height: 6, margin: "12px 0" }}>
      <div
        style={{
          width: `${pct}%`,
          height: "100%",
          background: BRAND.gradBar,
          borderRadius: 4,
          transition: "width .4s",
        }}
      />
    </div>
  )
}

// Landing Page
function LandingPage({ onStart }: { onStart: () => void }) {
  const feats = [
    { icon: "🧠", t: "Decision-Making Style", d: "Understand how you approach choices" },
    { icon: "💡", t: "Leadership Potential", d: "Discover your natural leadership traits" },
    { icon: "❤️", t: "Emotional Intelligence", d: "Measure empathy and self-awareness" },
    { icon: "🤝", t: "Teamwork Orientation", d: "Gauge collaboration tendencies" },
    { icon: "⚡", t: "Stress & Adaptability", d: "See how you handle pressure" },
    { icon: "🎯", t: "Problem-Solving Approach", d: "Uncover your thinking style" },
  ]

  return (
    <div
      style={{
        minHeight: "100vh",
        background: BRAND.dark,
        color: BRAND.text,
        fontFamily: "Calibri, Arial, sans-serif",
      }}
    >
      {/* Nav */}
      <nav
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "20px 40px",
          borderBottom: `1px solid ${BRAND.cardBorder}`,
        }}
      >
        <SaarvLogo size={180} />
        <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
          <button
            onClick={onStart}
            style={{
              background: "transparent",
              border: `1px solid ${BRAND.cardBorder}`,
              borderRadius: 8,
              padding: "10px 24px",
              color: BRAND.text,
              fontSize: 14,
              fontWeight: 600,
              cursor: "pointer",
              transition: "all 0.2s",
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.borderColor = BRAND.pink
              e.currentTarget.style.color = BRAND.pink
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.borderColor = BRAND.cardBorder
              e.currentTarget.style.color = BRAND.text
            }}
          >
            Login
          </button>
          <GradBtn sm onClick={onStart}>
            Take Assessment →
          </GradBtn>
        </div>
      </nav>

      {/* Hero */}
      <div style={{ textAlign: "center", padding: "80px 24px 60px", maxWidth: 780, margin: "0 auto" }}>
        <div
          style={{
            display: "inline-block",
            background: "rgba(155,93,229,0.15)",
            border: `1px solid ${BRAND.cardBorder}`,
            borderRadius: 20,
            padding: "6px 18px",
            fontSize: 13,
            color: BRAND.purple,
            marginBottom: 28,
            letterSpacing: 2,
          }}
        >
          CAREER-ORIENTED PSYCHOMETRIC PROFILING
        </div>
        <h1
          style={{
            fontSize: "clamp(32px, 6vw, 60px)",
            fontWeight: 900,
            lineHeight: 1.15,
            margin: "0 0 24px",
            background: BRAND.grad,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Unlock Your True Potential
        </h1>
        <p
          style={{
            fontSize: 18,
            color: BRAND.muted,
            lineHeight: 1.8,
            maxWidth: 620,
            margin: "0 auto 40px",
          }}
        >
          A scientifically designed evaluation to understand your personality traits, behavioural patterns, cognitive
          preferences, and workplace strengths.
        </p>
        <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
          <GradBtn onClick={onStart}>Begin Your Assessment</GradBtn>
          <button
            onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
            style={{
              background: "transparent",
              border: `1px solid ${BRAND.cardBorder}`,
              color: BRAND.text,
              borderRadius: 10,
              padding: "14px 32px",
              fontSize: 16,
              cursor: "pointer",
              fontFamily: "Calibri, Arial, sans-serif",
            }}
          >
            Learn More
          </button>
        </div>
        <div style={{ marginTop: 32, display: "flex", gap: 32, justifyContent: "center", flexWrap: "wrap" }}>
          {["30-45 min", "10 Traits", `${PRICE} only`].map((t) => (
            <div key={t} style={{ fontSize: 14, color: BRAND.muted }}>
              <span style={{ color: BRAND.purple, fontWeight: 700 }}>✓</span> {t}
            </div>
          ))}
        </div>
      </div>

      {/* Features */}
      <div id="about" style={{ maxWidth: 1000, margin: "0 auto", padding: "40px 24px 80px" }}>
        <h2 style={{ textAlign: "center", fontSize: 28, marginBottom: 48, color: BRAND.text }}>What We Assess</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20 }}>
          {feats.map((f) => (
            <div
              key={f.t}
              style={{
                background: BRAND.card,
                border: `1px solid ${BRAND.cardBorder}`,
                borderRadius: 14,
                padding: "24px 22px",
                display: "flex",
                gap: 16,
                alignItems: "flex-start",
              }}
            >
              <div style={{ fontSize: 28, lineHeight: 1 }}>{f.icon}</div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 6 }}>{f.t}</div>
                <div style={{ fontSize: 14, color: BRAND.muted }}>{f.d}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Pricing */}
      <div
        style={{
          background: "#f8f7fc",
          borderTop: `1px solid ${BRAND.cardBorder}`,
          borderBottom: `1px solid ${BRAND.cardBorder}`,
          padding: "60px 24px",
          textAlign: "center",
        }}
      >
        <h2 style={{ fontSize: 28, marginBottom: 12 }}>One Report. Lifetime Clarity.</h2>
        <p style={{ color: BRAND.muted, marginBottom: 28 }}>
          Get a comprehensive 9-page PDF report with personalized career insights.
        </p>
        <div style={{ display: "inline-block", background: BRAND.grad, borderRadius: 16, padding: "32px 56px", color: "white" }}>
          <div style={{ fontSize: 48, fontWeight: 900 }}>{PRICE}</div>
          <div style={{ fontSize: 14, opacity: 0.85, marginTop: 6 }}>One-time payment via UPI</div>
        </div>
        <div style={{ marginTop: 32 }}>
          <GradBtn onClick={onStart}>Get Started Now</GradBtn>
        </div>
      </div>

      <footer
        style={{
          padding: "32px 40px",
          textAlign: "center",
          color: BRAND.muted,
          fontSize: 13,
          borderTop: `1px solid ${BRAND.cardBorder}`,
        }}
      >
        © 2025 Saarv Global - Self-awareness is the foundation of growth.
      </footer>
    </div>
  )
}

// Auth Page
function AuthPage({ onAuth }: { onAuth: (user: User) => void }) {
  const [mode, setMode] = useState<"signup" | "login">("signup")
  const [step, setStep] = useState<"details" | "otp">("details")
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [pass, setPass] = useState("")
  const [confirmPass, setConfirmPass] = useState("")
  const [otp, setOtp] = useState(["", "", "", "", "", ""])
  const [generatedOtp, setGeneratedOtp] = useState("")
  const [sending, setSending] = useState(false)
  const [resendTimer, setResendTimer] = useState(0)
  const [err, setErr] = useState("")
  const otpRefs = [useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null)]

  useEffect(() => {
    if (resendTimer <= 0) return
    const t = setTimeout(() => setResendTimer((r) => r - 1), 1000)
    return () => clearTimeout(t)
  }, [resendTimer])

  const generateOtp = () => Math.floor(100000 + Math.random() * 900000).toString()

  const sendOtp = async () => {
    setErr("")
    if (!name.trim()) {
      setErr("Full name is required.")
      return
    }
    if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      setErr("Enter a valid email address.")
      return
    }
    if (pass.length < 6) {
      setErr("Password must be at least 6 characters.")
      return
    }
    if (pass !== confirmPass) {
      setErr("Passwords do not match.")
      return
    }

    const DB = getDB()
    if (DB.users.find((u) => u.email === email)) {
      setErr("Account already exists. Please login.")
      return
    }

    setSending(true)
    const code = generateOtp()
    setGeneratedOtp(code)

    // Simulate OTP send
    await new Promise((resolve) => setTimeout(resolve, 500))

    setSending(false)
    setStep("otp")
    setResendTimer(30)
    setOtp(["", "", "", "", "", ""])
    setTimeout(() => otpRefs[0].current?.focus(), 100)
  }

  const handleOtpInput = (i: number, val: string) => {
    if (!/^\d*$/.test(val)) return
    const newOtp = [...otp]
    newOtp[i] = val.slice(-1)
    setOtp(newOtp)
    if (val && i < 5) otpRefs[i + 1].current?.focus()
  }

  const handleOtpKeyDown = (i: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !otp[i] && i > 0) otpRefs[i - 1].current?.focus()
  }

  const handleOtpPaste = (e: React.ClipboardEvent) => {
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6)
    if (pasted.length === 6) {
      setOtp(pasted.split(""))
      otpRefs[5].current?.focus()
    }
  }

  const verifyOtp = () => {
    setErr("")
    const entered = otp.join("")
    if (entered.length < 6) {
      setErr("Please enter the 6-digit OTP.")
      return
    }
    if (entered !== generatedOtp) {
      setErr("Incorrect OTP. Please try again.")
      return
    }
    const DB = getDB()
    const user: User = { name, email, pass, isAdmin: false, verified: true }
    DB.users.push(user)
    DB.save()
    onAuth(user)
  }

  const handleLogin = () => {
    setErr("")
    if (!email || !pass) {
      setErr("Please fill all fields.")
      return
    }
    if (email === "admin@saarv.global") {
      if (pass === "admin123") {
        onAuth({ email, name: "Admin", isAdmin: true })
        return
      } else {
        setErr("Invalid admin credentials.")
        return
      }
    }
    const DB = getDB()
    const user = DB.users.find((u) => u.email === email && u.pass === pass)
    if (!user) {
      setErr("Invalid credentials.")
      return
    }
    onAuth(user)
  }

  const handleResend = () => {
    if (resendTimer > 0) return
    const code = generateOtp()
    setGeneratedOtp(code)
    setOtp(["", "", "", "", "", ""])
    setResendTimer(30)
    setErr("")
    setTimeout(() => otpRefs[0].current?.focus(), 100)
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: BRAND.dark,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
        fontFamily: "Calibri, Arial, sans-serif",
      }}
    >
      <div style={{ width: "100%", maxWidth: 440 }}>
        <div style={{ textAlign: "center", marginBottom: 36 }}>
          <SaarvLogo size={160} />
        </div>

        <div
          style={{
            background: BRAND.card,
            border: `1px solid ${BRAND.cardBorder}`,
            borderRadius: 18,
            padding: "36px 32px",
          }}
        >
          {/* Tab toggle */}
          <div
            style={{
              display: "flex",
              marginBottom: 28,
              background: "rgba(155,93,229,0.08)",
              borderRadius: 10,
              padding: 4,
            }}
          >
            {(["signup", "login"] as const).map((m) => (
              <div
                key={m}
                onClick={() => {
                  setMode(m)
                  setStep("details")
                  setErr("")
                }}
                style={{
                  flex: 1,
                  textAlign: "center",
                  padding: "10px",
                  borderRadius: 8,
                  cursor: "pointer",
                  fontSize: 15,
                  background: mode === m ? BRAND.grad : "transparent",
                  color: mode === m ? "white" : BRAND.muted,
                  fontWeight: mode === m ? 700 : 400,
                  transition: "all .2s",
                }}
              >
                {m === "signup" ? "Sign Up" : "Login"}
              </div>
            ))}
          </div>

          {/* Login */}
          {mode === "login" && (
            <>
              <Input label="EMAIL ADDRESS" type="email" value={email} onChange={setEmail} placeholder="you@example.com" />
              <Input label="PASSWORD" type="password" value={pass} onChange={setPass} placeholder="Enter password" />
              {err && <div style={{ color: "#E8415A", fontSize: 13, marginBottom: 12 }}>{err}</div>}
              <GradBtn onClick={handleLogin} style={{ width: "100%", marginTop: 8 }}>
                Login
              </GradBtn>
              <p style={{ textAlign: "center", fontSize: 12, color: BRAND.muted, marginTop: 20 }}>
                Admin: admin@saarv.global / admin123
              </p>
            </>
          )}

          {/* Signup Step 1: Details */}
          {mode === "signup" && step === "details" && (
            <>
              <div style={{ textAlign: "center", marginBottom: 20 }}>
                <div style={{ fontSize: 22, fontWeight: 700, color: BRAND.text }}>Create Account</div>
                <div style={{ fontSize: 13, color: BRAND.muted, marginTop: 4 }}>
                  {"We'll send a 6-digit OTP to verify your email"}
                </div>
              </div>
              <Input label="FULL NAME" value={name} onChange={setName} placeholder="Your full name" />
              <Input label="EMAIL ADDRESS" type="email" value={email} onChange={setEmail} placeholder="you@example.com" />
              <Input label="PASSWORD" type="password" value={pass} onChange={setPass} placeholder="Min. 6 characters" />
              <Input label="CONFIRM PASSWORD" type="password" value={confirmPass} onChange={setConfirmPass} placeholder="Re-enter password" />
              {err && <div style={{ color: "#E8415A", fontSize: 13, marginBottom: 12 }}>{err}</div>}
              <GradBtn onClick={sendOtp} disabled={sending} style={{ width: "100%", marginTop: 8 }}>
                {sending ? "Sending OTP..." : "Send OTP →"}
              </GradBtn>
            </>
          )}

          {/* Signup Step 2: OTP */}
          {mode === "signup" && step === "otp" && (
            <>
              <div style={{ textAlign: "center", marginBottom: 28 }}>
                <div style={{ fontSize: 40, marginBottom: 12 }}>📧</div>
                <div style={{ fontSize: 20, fontWeight: 700, color: BRAND.text }}>Verify Your Email</div>
                <div style={{ fontSize: 13, color: BRAND.muted, marginTop: 8, lineHeight: 1.6 }}>
                  {"We've sent a 6-digit OTP to"}
                  <br />
                  <span style={{ color: BRAND.purple, fontWeight: 700 }}>{email}</span>
                </div>
                {/* Demo notice */}
                <div
                  style={{
                    marginTop: 12,
                    background: "rgba(155,93,229,0.08)",
                    border: `1px solid ${BRAND.cardBorder}`,
                    borderRadius: 8,
                    padding: "10px 14px",
                    fontSize: 12,
                    color: BRAND.muted,
                  }}
                >
                  Demo mode - your OTP is:{" "}
                  <span style={{ fontWeight: 700, color: BRAND.purple, fontSize: 16, letterSpacing: 3 }}>
                    {generatedOtp}
                  </span>
                </div>
              </div>

              {/* OTP input boxes */}
              <div
                style={{ display: "flex", gap: 10, justifyContent: "center", marginBottom: 24 }}
                onPaste={handleOtpPaste}
              >
                {otp.map((digit, i) => (
                  <input
                    key={i}
                    ref={otpRefs[i]}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleOtpInput(i, e.target.value)}
                    onKeyDown={(e) => handleOtpKeyDown(i, e)}
                    style={{
                      width: 46,
                      height: 56,
                      textAlign: "center",
                      fontSize: 22,
                      fontWeight: 700,
                      background: digit ? "rgba(155,93,229,0.1)" : "#ffffff",
                      border: `2px solid ${digit ? BRAND.purple : BRAND.cardBorder}`,
                      borderRadius: 10,
                      color: BRAND.text,
                      outline: "none",
                      transition: "all .15s",
                      caretColor: BRAND.purple,
                    }}
                  />
                ))}
              </div>

              {err && (
                <div style={{ color: "#E8415A", fontSize: 13, marginBottom: 12, textAlign: "center" }}>{err}</div>
              )}

              <GradBtn onClick={verifyOtp} style={{ width: "100%", marginBottom: 16 }}>
                Verify & Create Account
              </GradBtn>

              {/* Resend */}
              <div style={{ textAlign: "center", fontSize: 13, color: BRAND.muted }}>
                {"Didn't receive it? "}
                <span
                  onClick={handleResend}
                  style={{
                    color: resendTimer > 0 ? BRAND.muted : BRAND.purple,
                    cursor: resendTimer > 0 ? "default" : "pointer",
                    fontWeight: 600,
                  }}
                >
                  {resendTimer > 0 ? `Resend in ${resendTimer}s` : "Resend OTP"}
                </span>
              </div>

              <div style={{ textAlign: "center", marginTop: 14 }}>
                <span
                  onClick={() => {
                    setStep("details")
                    setErr("")
                  }}
                  style={{ fontSize: 13, color: BRAND.muted, cursor: "pointer", textDecoration: "underline" }}
                >
                  ← Change email
                </span>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

// Purpose Page
function PurposePage({ user, onNext }: { user: User; onNext: (purpose: string) => void }) {
  const [sel, setSel] = useState<string | null>(null)

  return (
    <div
      style={{
        minHeight: "100vh",
        background: BRAND.dark,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
      }}
    >
      <div style={{ width: "100%", maxWidth: 600 }}>
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <SaarvLogo size={140} />
        </div>
        <div
          style={{
            background: BRAND.card,
            border: `1px solid ${BRAND.cardBorder}`,
            borderRadius: 18,
            padding: "36px 32px",
          }}
        >
          <h2 style={{ textAlign: "center", fontSize: 22, marginBottom: 8, color: BRAND.text }}>
            Welcome, {user.name.split(" ")[0]}!
          </h2>
          <p style={{ textAlign: "center", color: BRAND.muted, fontSize: 15, marginBottom: 32 }}>
            What is the primary purpose of this assessment?
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            {PURPOSES.map((p) => (
              <div
                key={p.id}
                onClick={() => setSel(p.id)}
                style={{
                  background: sel === p.id ? "rgba(155,93,229,0.1)" : "#ffffff",
                  border: `2px solid ${sel === p.id ? BRAND.purple : BRAND.cardBorder}`,
                  borderRadius: 12,
                  padding: "20px 16px",
                  cursor: "pointer",
                  textAlign: "center",
                  transition: "all .2s",
                }}
              >
                <div style={{ fontSize: 28, marginBottom: 10 }}>{p.icon}</div>
                <div style={{ fontSize: 14, fontWeight: 700, color: BRAND.text }}>{p.label}</div>
              </div>
            ))}
          </div>
          <GradBtn onClick={() => sel && onNext(sel)} disabled={!sel} style={{ width: "100%", marginTop: 28 }}>
            Start Assessment →
          </GradBtn>
        </div>
      </div>
    </div>
  )
}

// Test Page
function TestPage({
  onSubmit,
}: {
  user: User
  purpose: string
  onSubmit: (answers: Record<number, string>) => void
}) {
  const [current, setCurrent] = useState(0)
  const [answers, setAnswers] = useState<Record<number, string>>({})
  const total = QUESTIONS.length
  const q = QUESTIONS[current]
  const pct = Math.round((Object.keys(answers).length / total) * 100)
  const sections = [...new Set(QUESTIONS.map((q) => q.section))]
  const curSection = q.section

  const handleAnswer = (opt: string) => {
    const newAnswers = { ...answers, [q.id]: opt }
    setAnswers(newAnswers)
    if (current < total - 1) setTimeout(() => setCurrent((c) => c + 1), 300)
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: BRAND.dark,
        color: BRAND.text,
        fontFamily: "Calibri, Arial, sans-serif",
      }}
    >
      <div
        style={{
          background: BRAND.card,
          borderBottom: `1px solid ${BRAND.cardBorder}`,
          padding: "16px 32px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <SaarvLogo size={120} />
        <div style={{ fontSize: 14, color: BRAND.muted }}>
          {pct}% Complete - Q{current + 1}/{total}
        </div>
      </div>
      <ProgressBar pct={pct} />

      <div style={{ maxWidth: 680, margin: "0 auto", padding: "40px 24px" }}>
        {/* Section tabs */}
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 32 }}>
          {sections.map((s) => {
            const sQs = QUESTIONS.filter((qq) => qq.section === s)
            const answered = sQs.filter((qq) => answers[qq.id]).length
            const active = s === curSection
            return (
              <div
                key={s}
                style={{
                  fontSize: 11,
                  padding: "5px 12px",
                  borderRadius: 20,
                  background:
                    active
                      ? BRAND.grad
                      : answered === sQs.length
                        ? "rgba(155,93,229,0.2)"
                        : "rgba(155,93,229,0.05)",
                  color: active ? "white" : answered === sQs.length ? BRAND.purple : BRAND.muted,
                  border: `1px solid ${active ? "transparent" : BRAND.cardBorder}`,
                  letterSpacing: 0.5,
                }}
              >
                {s}
              </div>
            )
          })}
        </div>

        <div
          style={{
            background: BRAND.card,
            border: `1px solid ${BRAND.cardBorder}`,
            borderRadius: 18,
            padding: "36px 32px",
          }}
        >
          <div style={{ fontSize: 12, color: BRAND.purple, letterSpacing: 2, marginBottom: 16 }}>
            {q.section.toUpperCase()}
          </div>
          <h3 style={{ fontSize: 20, lineHeight: 1.5, marginBottom: 32, color: BRAND.text }}>{q.text}</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {q.options.map((opt) => {
              const sel = answers[q.id] === opt
              return (
                <div
                  key={opt}
                  onClick={() => handleAnswer(opt)}
                  style={{
                    background: sel ? "rgba(155,93,229,0.1)" : "#ffffff",
                    border: `1.5px solid ${sel ? BRAND.purple : BRAND.cardBorder}`,
                    borderRadius: 10,
                    padding: "14px 18px",
                    cursor: "pointer",
                    fontSize: 15,
                    color: sel ? BRAND.text : BRAND.muted,
                    transition: "all .15s",
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                  }}
                >
                  <div
                    style={{
                      width: 18,
                      height: 18,
                      borderRadius: "50%",
                      border: `2px solid ${sel ? BRAND.purple : "rgba(155,93,229,0.3)"}`,
                      background: sel ? BRAND.purple : "transparent",
                      flexShrink: 0,
                      transition: "all .15s",
                    }}
                  />
                  {opt}
                </div>
              )
            })}
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 32, gap: 12 }}>
            <button
              onClick={() => setCurrent((c) => Math.max(0, c - 1))}
              disabled={current === 0}
              style={{
                background: "#ffffff",
                border: `1px solid ${BRAND.cardBorder}`,
                color: BRAND.muted,
                borderRadius: 10,
                padding: "12px 24px",
                cursor: current === 0 ? "not-allowed" : "pointer",
                opacity: current === 0 ? 0.4 : 1,
              }}
            >
              ← Prev
            </button>
            {current < total - 1 ? (
              <GradBtn sm onClick={() => setCurrent((c) => c + 1)}>
                Next →
              </GradBtn>
            ) : (
              <GradBtn
                onClick={() => Object.keys(answers).length === total && onSubmit(answers)}
                disabled={Object.keys(answers).length < total}
              >
                Submit Assessment
              </GradBtn>
            )}
          </div>
        </div>

        <div style={{ textAlign: "center", marginTop: 20, color: BRAND.muted, fontSize: 13 }}>
          {Object.keys(answers).length} of {total} questions answered
        </div>
      </div>
    </div>
  )
}

// Payment Page
function PaymentPage({
  user,
  purpose,
  answers,
  onDone,
}: {
  user: User
  purpose: string
  answers: Record<number, string>
  onDone: () => void
}) {
  const [file, setFile] = useState<File | null>(null)
  const [submitted, setSubmitted] = useState(false)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const fileRef = useRef<HTMLInputElement>(null)

  const handleSubmit = () => {
    if (!file) {
      alert("Please attach your payment screenshot.")
      return
    }
    const reader = new FileReader()
    reader.onload = (e) => {
      const DB = getDB()
      const sub: Submission = {
        id: Date.now(),
        userId: user.email,
        userName: user.name,
        userEmail: user.email,
        purpose,
        answers,
        screenshotName: file.name,
        screenshotData: e.target?.result as string,
        submittedAt: new Date().toISOString(),
        status: "pending",
        reportUrl: null,
      }
      DB.submissions.push(sub)
      DB.save()
      setSubmitted(true)
    }
    reader.readAsDataURL(file)
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0]
    if (selectedFile) {
      setFile(selectedFile)
      setPreviewUrl(URL.createObjectURL(selectedFile))
    }
  }

  if (submitted) {
    return (
      <div
        style={{
          minHeight: "100vh",
          background: BRAND.dark,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: 24,
        }}
      >
        <div style={{ maxWidth: 500, textAlign: "center" }}>
          <div style={{ fontSize: 64, marginBottom: 24 }}>✅</div>
          <h2 style={{ fontSize: 28, color: BRAND.text, marginBottom: 16 }}>Submission Received!</h2>
          <p style={{ color: BRAND.muted, lineHeight: 1.8, marginBottom: 32 }}>
            Thank you, <strong style={{ color: BRAND.text }}>{user.name}</strong>! Your assessment and payment
            screenshot have been submitted. Once our team verifies your payment, your personalized PDF report will be
            emailed to <strong style={{ color: BRAND.purple }}>{user.email}</strong> and added to your account.
          </p>
          <GradBtn onClick={onDone}>Go to My Dashboard</GradBtn>
        </div>
      </div>
    )
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: BRAND.dark,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
      }}
    >
      <div style={{ width: "100%", maxWidth: 520 }}>
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <SaarvLogo size={140} />
        </div>
        <div
          style={{
            background: BRAND.card,
            border: `1px solid ${BRAND.cardBorder}`,
            borderRadius: 18,
            padding: "36px 32px",
          }}
        >
          <h2 style={{ textAlign: "center", fontSize: 22, marginBottom: 8 }}>Complete Your Payment</h2>
          <p style={{ textAlign: "center", color: BRAND.muted, fontSize: 14, marginBottom: 28 }}>
            Scan the QR code or use the UPI ID to pay {PRICE}
          </p>

          <div style={{ textAlign: "center", marginBottom: 24 }}>
            <div
              style={{ display: "inline-block", background: "white", borderRadius: 14, padding: 16 }}
              dangerouslySetInnerHTML={{ __html: QR_SVG }}
            />
            <div style={{ marginTop: 12, fontSize: 13, color: BRAND.muted }}>
              UPI ID: <span style={{ color: BRAND.purple, fontWeight: 700, fontSize: 15 }}>{UPI_ID}</span>
            </div>
            <div
              style={{
                fontSize: 24,
                fontWeight: 900,
                marginTop: 8,
                background: BRAND.grad,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              {PRICE}
            </div>
          </div>

          <div
            style={{
              background: "rgba(155,93,229,0.06)",
              border: `1px solid ${BRAND.cardBorder}`,
              borderRadius: 10,
              padding: "16px 18px",
              marginBottom: 24,
              fontSize: 13,
              color: BRAND.muted,
              lineHeight: 1.8,
            }}
          >
            <strong style={{ color: BRAND.text }}>Steps:</strong>
            <br />
            1. Scan QR or pay to UPI ID above
            <br />
            2. Take a screenshot of the payment confirmation
            <br />
            3. Upload the screenshot below and submit
          </div>

          <div
            onClick={() => fileRef.current?.click()}
            style={{
              border: `2px dashed ${file ? BRAND.purple : BRAND.cardBorder}`,
              borderRadius: 12,
              padding: "24px",
              textAlign: "center",
              cursor: "pointer",
              background: file ? "rgba(155,93,229,0.08)" : "transparent",
              marginBottom: 24,
            }}
          >
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              style={{ display: "none" }}
              onChange={handleFileChange}
            />
            {file && previewUrl ? (
              <>
                <img
                  src={previewUrl}
                  alt="preview"
                  style={{
                    maxWidth: "100%",
                    maxHeight: 160,
                    borderRadius: 8,
                    marginBottom: 8,
                    objectFit: "contain",
                  }}
                />
                <div style={{ color: BRAND.purple, fontSize: 13 }}>{file.name} ✓</div>
              </>
            ) : (
              <>
                <div style={{ fontSize: 28, marginBottom: 8 }}>📤</div>
                <div style={{ color: BRAND.muted, fontSize: 14 }}>Click to upload payment screenshot</div>
              </>
            )}
          </div>

          <GradBtn onClick={handleSubmit} style={{ width: "100%" }}>
            Submit & Get Report
          </GradBtn>
        </div>
      </div>
    </div>
  )
}

// Dashboard Page
function DashboardPage({ user, onLogout, onNewAssessment }: { user: User; onLogout: () => void; onNewAssessment: () => void }) {
  const [subs, setSubs] = useState<Submission[]>([])

  useEffect(() => {
    const DB = getDB()
    setSubs(DB.submissions.filter((s) => s.userId === user.email))
  }, [user.email])

  return (
    <div
      style={{
        minHeight: "100vh",
        background: BRAND.dark,
        color: BRAND.text,
        fontFamily: "Calibri, Arial, sans-serif",
      }}
    >
      <nav
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "20px 32px",
          borderBottom: `1px solid ${BRAND.cardBorder}`,
        }}
      >
        <SaarvLogo size={140} />
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <span style={{ fontSize: 14, color: BRAND.muted }}>{user.name}</span>
          <button
            onClick={onLogout}
            style={{
              background: "transparent",
              border: `1px solid ${BRAND.cardBorder}`,
              color: BRAND.muted,
              borderRadius: 8,
              padding: "8px 16px",
              cursor: "pointer",
              fontSize: 13,
            }}
          >
            Logout
          </button>
        </div>
      </nav>
      <div style={{ maxWidth: 800, margin: "0 auto", padding: "40px 24px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 32, flexWrap: "wrap", gap: 16 }}>
          <h2 style={{ fontSize: 24, margin: 0 }}>My Assessments</h2>
          <GradBtn sm onClick={onNewAssessment}>
            + Take Another Assessment
          </GradBtn>
        </div>
        {subs.length === 0 ? (
          <div
            style={{
              background: BRAND.card,
              border: `1px solid ${BRAND.cardBorder}`,
              borderRadius: 14,
              padding: "48px 32px",
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: 48, marginBottom: 16 }}>📋</div>
            <p style={{ color: BRAND.muted }}>{"You haven't submitted an assessment yet."}</p>
          </div>
        ) : (
          subs.map((s) => (
            <div
              key={s.id}
              style={{
                background: BRAND.card,
                border: `1px solid ${BRAND.cardBorder}`,
                borderRadius: 14,
                padding: "24px",
                marginBottom: 16,
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  flexWrap: "wrap",
                  gap: 12,
                }}
              >
                <div>
                  <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 6 }}>Psychometric Assessment</div>
                  <div style={{ fontSize: 13, color: BRAND.muted }}>
                    Purpose: {PURPOSES.find((p) => p.id === s.purpose)?.label}
                  </div>
                  <div style={{ fontSize: 13, color: BRAND.muted }}>
                    Submitted:{" "}
                    {new Date(s.submittedAt).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div
                    style={{
                      display: "inline-block",
                      padding: "6px 14px",
                      borderRadius: 20,
                      fontSize: 12,
                      fontWeight: 700,
                      background: s.status === "approved" ? "rgba(34,197,94,0.15)" : s.status === "rejected" ? "rgba(239,68,68,0.15)" : "rgba(234,179,8,0.15)",
                      color: s.status === "approved" ? "#22c55e" : s.status === "rejected" ? "#ef4444" : "#eab308",
                      border: `1px solid ${s.status === "approved" ? "rgba(34,197,94,0.3)" : s.status === "rejected" ? "rgba(239,68,68,0.3)" : "rgba(234,179,8,0.3)"}`,
                    }}
                  >
                    {s.status === "approved" ? "Approved" : s.status === "rejected" ? "Rejected" : "Pending Review"}
                  </div>
                  {s.status === "approved" && (
                    <div style={{ marginTop: 10 }}>
                      <GradBtn sm onClick={() => generatePDFReport(s, s.userName)}>
                        Download Report
                      </GradBtn>
                    </div>
                  )}
                  {s.status === "pending" && (
                    <div style={{ marginTop: 10, fontSize: 12, color: BRAND.muted }}>Report will be available after approval</div>
                  )}
                  {s.status === "rejected" && (
                    <div style={{ marginTop: 10 }}>
                      <div
                        style={{
                          display: "inline-block",
                          padding: "6px 14px",
                          borderRadius: 20,
                          fontSize: 12,
                          fontWeight: 700,
                          background: "rgba(239,68,68,0.15)",
                          color: "#ef4444",
                          border: "1px solid rgba(239,68,68,0.3)",
                        }}
                      >
                        Payment Rejected
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

// Admin Page
function AdminPage({ onLogout }: { onLogout: () => void }) {
  const [subs, setSubs] = useState<Submission[]>([])
  const [filter, setFilter] = useState("all")
  const [previewImg, setPreviewImg] = useState<string | null>(null)

  useEffect(() => {
    const DB = getDB()
    setSubs([...DB.submissions])
  }, [])

  const approve = (id: number) => {
    const DB = getDB()
    const sub = DB.submissions.find((s) => s.id === id)
    if (sub) {
      sub.status = "approved"
      DB.save()
      setSubs([...DB.submissions])
    }
  }

  const reject = (id: number) => {
    const DB = getDB()
    const sub = DB.submissions.find((s) => s.id === id)
    if (sub) {
      sub.status = "rejected"
      DB.save()
      setSubs([...DB.submissions])
    }
  }

  const filtered = filter === "all" ? subs : subs.filter((s) => s.status === filter)

  return (
    <div
      style={{
        minHeight: "100vh",
        background: BRAND.dark,
        color: BRAND.text,
        fontFamily: "Calibri, Arial, sans-serif",
      }}
    >
      <nav
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "20px 32px",
          borderBottom: `1px solid ${BRAND.cardBorder}`,
          background: "#f8f7fc",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <SaarvLogo size={120} />
          <span
            style={{
              fontSize: 12,
              background: BRAND.grad,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              fontWeight: 700,
              letterSpacing: 2,
            }}
          >
            ADMIN PANEL
          </span>
        </div>
        <button
          onClick={onLogout}
          style={{
            background: "transparent",
            border: `1px solid ${BRAND.cardBorder}`,
            color: BRAND.muted,
            borderRadius: 8,
            padding: "8px 16px",
            cursor: "pointer",
            fontSize: 13,
          }}
        >
          Logout
        </button>
      </nav>

      <div style={{ maxWidth: 1000, margin: "0 auto", padding: "40px 24px" }}>
        {/* Stats */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
            gap: 16,
            marginBottom: 36,
          }}
        >
          {[
            { label: "Total Submissions", val: subs.length, color: BRAND.purple },
            { label: "Pending", val: subs.filter((s) => s.status === "pending").length, color: "#eab308" },
            { label: "Approved", val: subs.filter((s) => s.status === "approved").length, color: "#22c55e" },
            { label: "Rejected", val: subs.filter((s) => s.status === "rejected").length, color: "#E8415A" },
          ].map((m) => (
            <div
              key={m.label}
              style={{
                background: BRAND.card,
                border: `1px solid ${BRAND.cardBorder}`,
                borderRadius: 12,
                padding: "20px 16px",
                textAlign: "center",
              }}
            >
              <div style={{ fontSize: 32, fontWeight: 900, color: m.color }}>{m.val}</div>
              <div style={{ fontSize: 12, color: BRAND.muted, marginTop: 4 }}>{m.label}</div>
            </div>
          ))}
        </div>

        {/* Filter */}
        <div style={{ display: "flex", gap: 10, marginBottom: 24, flexWrap: "wrap" }}>
          {["all", "pending", "approved", "rejected"].map((f) => (
            <div
              key={f}
              onClick={() => setFilter(f)}
              style={{
                padding: "8px 18px",
                borderRadius: 20,
                cursor: "pointer",
                fontSize: 13,
                fontWeight: filter === f ? 700 : 400,
                background: filter === f ? BRAND.grad : "#ffffff",
                color: filter === f ? "white" : BRAND.muted,
                border: `1px solid ${filter === f ? "transparent" : BRAND.cardBorder}`,
                textTransform: "capitalize",
              }}
            >
              {f}
            </div>
          ))}
        </div>

        {/* Submissions */}
        {filtered.length === 0 ? (
          <div style={{ textAlign: "center", color: BRAND.muted, padding: 60 }}>No submissions found.</div>
        ) : (
          filtered.map((s) => (
            <div
              key={s.id}
              style={{
                background: BRAND.card,
                border: `1px solid ${BRAND.cardBorder}`,
                borderRadius: 14,
                padding: "24px",
                marginBottom: 16,
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  flexWrap: "wrap",
                  gap: 16,
                }}
              >
                <div>
                  <div style={{ fontWeight: 700, fontSize: 17 }}>{s.userName}</div>
                  <div style={{ fontSize: 13, color: BRAND.muted, marginTop: 4 }}>{s.userEmail}</div>
                  <div style={{ fontSize: 13, color: BRAND.muted }}>
                    Purpose: {PURPOSES.find((p) => p.id === s.purpose)?.label}
                  </div>
                  <div style={{ fontSize: 13, color: BRAND.muted }}>
                    Submitted: {new Date(s.submittedAt).toLocaleString("en-IN")}
                  </div>
                  <div style={{ fontSize: 13, color: BRAND.muted, marginTop: 6 }}>Payment screenshot:</div>
                  {s.screenshotData ? (
                    <img
                      src={s.screenshotData}
                      alt="payment"
                      onClick={() => setPreviewImg(s.screenshotData)}
                      style={{
                        marginTop: 6,
                        maxWidth: 180,
                        maxHeight: 100,
                        borderRadius: 8,
                        border: `1px solid ${BRAND.cardBorder}`,
                        cursor: "zoom-in",
                        objectFit: "cover",
                      }}
                    />
                  ) : (
                    <span style={{ fontSize: 13, color: BRAND.muted }}>{s.screenshotName} (not viewable)</span>
                  )}
                  <div style={{ fontSize: 13, color: BRAND.muted }}>
                    Answers: {Object.keys(s.answers).length}/{QUESTIONS.length} questions
                  </div>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 10, alignItems: "flex-end" }}>
                  <div
                    style={{
                      padding: "6px 14px",
                      borderRadius: 20,
                      fontSize: 12,
                      fontWeight: 700,
                      background:
                        s.status === "approved"
                          ? "rgba(34,197,94,0.15)"
                          : s.status === "rejected"
                            ? "rgba(232,65,90,0.15)"
                            : "rgba(234,179,8,0.15)",
                      color:
                        s.status === "approved" ? "#22c55e" : s.status === "rejected" ? "#E8415A" : "#eab308",
                    }}
                  >
                    {s.status === "approved" ? "✓ Approved" : s.status === "rejected" ? "✗ Rejected" : "⏳ Pending"}
                  </div>
                  {s.status === "pending" && (
                    <div style={{ display: "flex", gap: 8 }}>
                      <button
                        onClick={() => approve(s.id)}
                        style={{
                          background: "rgba(34,197,94,0.15)",
                          border: "1px solid rgba(34,197,94,0.4)",
                          color: "#22c55e",
                          borderRadius: 8,
                          padding: "8px 16px",
                          cursor: "pointer",
                          fontSize: 13,
                          fontWeight: 700,
                        }}
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => reject(s.id)}
                        style={{
                          background: "rgba(232,65,90,0.1)",
                          border: "1px solid rgba(232,65,90,0.3)",
                          color: "#E8415A",
                          borderRadius: 8,
                          padding: "8px 16px",
                          cursor: "pointer",
                          fontSize: 13,
                          fontWeight: 700,
                        }}
                      >
                        Reject
                      </button>
                    </div>
                  )}
                  {s.status === "approved" && (
                    <button
                      onClick={() => generatePDFReport(s, s.userName)}
                      style={{
                        background: BRAND.grad,
                        border: "none",
                        color: "white",
                        borderRadius: 8,
                        padding: "8px 16px",
                        cursor: "pointer",
                        fontSize: 13,
                        fontWeight: 700,
                      }}
                    >
                      Generate Report
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Screenshot preview modal */}
      {previewImg && (
        <div
          onClick={() => setPreviewImg(null)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.75)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
            cursor: "zoom-out",
            padding: 24,
          }}
        >
          <div style={{ position: "relative", maxWidth: "90vw", maxHeight: "90vh" }}>
            <img
              src={previewImg}
              alt="Payment screenshot"
              style={{
                maxWidth: "100%",
                maxHeight: "85vh",
                borderRadius: 12,
                display: "block",
                boxShadow: "0 8px 40px rgba(0,0,0,0.6)",
              }}
            />
            <div
              style={{
                position: "absolute",
                top: -14,
                right: -14,
                background: BRAND.pink,
                color: "white",
                borderRadius: "50%",
                width: 32,
                height: 32,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 18,
                cursor: "pointer",
                fontWeight: 700,
              }}
            >
              x
            </div>
            <div style={{ textAlign: "center", marginTop: 12, color: "white", fontSize: 13 }}>
              Click anywhere to close
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

// Main App
export default function App() {
  const [page, setPage] = useState("landing")
  const [user, setUser] = useState<User | null>(null)
  const [purpose, setPurpose] = useState<string | null>(null)
  const [answers, setAnswers] = useState<Record<number, string> | null>(null)

  const handleAuth = (u: User) => {
    setUser(u)
    if (u.isAdmin) {
      setPage("admin")
    } else {
      // Check if user has existing submissions
      const DB = getDB()
      const userSubs = DB.submissions.filter((s) => s.userId === u.email)
      if (userSubs.length > 0) {
        setPage("dashboard")
      } else {
        setPage("purpose")
      }
    }
  }

  const handleLogout = () => {
    setUser(null)
    setPurpose(null)
    setAnswers(null)
    setPage("landing")
  }

  if (page === "landing") return <LandingPage onStart={() => setPage("auth")} />
  if (page === "auth") return <AuthPage onAuth={handleAuth} />
  if (page === "admin") return <AdminPage onLogout={handleLogout} />
  if (page === "purpose" && user) return <PurposePage user={user} onNext={(p) => { setPurpose(p); setPage("test") }} />
  if (page === "test" && user && purpose) return <TestPage user={user} purpose={purpose} onSubmit={(a) => { setAnswers(a); setPage("payment") }} />
  if (page === "payment" && user && purpose && answers) return <PaymentPage user={user} purpose={purpose} answers={answers} onDone={() => setPage("dashboard")} />
  if (page === "dashboard" && user) return <DashboardPage user={user} onLogout={handleLogout} onNewAssessment={() => { setPurpose(null); setAnswers(null); setPage("purpose") }} />
  return null
}
