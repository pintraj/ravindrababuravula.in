import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import heroPerson from "./assets/hero-person.png";
import "./CoursesPage.css";

/* ── Icons ── */
const BookIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
  </svg>
);

const StarIcon = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

const PlayIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <polygon points="5 3 19 12 5 21 5 3" />
  </svg>
);

const CheckIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const ClockIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
  </svg>
);

const UsersIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);

const ArrowIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="7" y1="17" x2="17" y2="7" /><polyline points="7 7 17 7 17 17" />
  </svg>
);

/* ── Badge pill ── */
const Badge = ({ label, type = "dark" }) => (
  <span className="cp-badge" style={{
    background: type === "gold" ? "rgba(0,0,0,0.15)" : type === "accent" ? "rgba(255,183,3,0.15)" : "rgba(255,183,3,0.12)",
    color: type === "gold" ? "#111" : "#ffb703",
    border: type !== "gold" ? "1px solid rgba(255,183,3,0.2)" : "none",
  }}>
    <StarIcon /> {label}
  </span>
);

/* ── Course Stats ── */
/* COURSE_STATS is defined after CATEGORIES so the course count auto-derives */

/*
 * ── Course Banner Images ──
 * Place your course banner images in: public/courses/
 * Filenames: gate-cs-core-2027.jpg, gate-da-core-2027.jpg, etc.
 * Each image should be ~600x340 (landscape ratio) like the provided banner.
 */

/* ── Crack FAANG — New & Trending (standalone, top of page) ── */
const FAANG_COURSE = {
  id: "crack-faang-01",
  tag: "PRODUCT-BASED COMPANY PREP",
  title: "Crack FAANG — Complete Product-Based Company Preparation Program",
  subtitle: "A Structured Recorded Program for Coding Interviews, Placements & Product-Based Companies",
  image: "/courses/faang-offer.jpg",
  link: "https://voujhg.courses.store/843931?utm_source=other&utm_medium=tutor-course-referral&utm_campaign=course-overview-webapp",
  description: "A structured recorded program to master DSA, crack coding interviews, and land offers at top product-based companies like Google, Meta, Amazon, Apple & Netflix.",
  highlights: [
    "Programming in Python, C++ & Java",
    "DSA from Basics to Advanced",
    "500+ Curated Practice Problems",
    "Computer Networks & DBMS for Interviews",
  ],
  price: "10,000",
  originalPrice: "45,000",
  discount: "77.8",
  marqueeText: "NEW & TRENDING ★ CRACK FAANG ★ PRODUCT-BASED COMPANY PREP ★ DSA MASTERY ★ PYTHON · C++ · JAVA ★ 500+ CURATED PRACTICE PROBLEMS ★ GOOGLE · META · AMAZON · APPLE · NETFLIX ★ ",
  details: {
    overview: "Crack FAANG is a comprehensive structured recorded program designed to help students build strong programming foundations, master Data Structures & Algorithms, solve interview-level coding problems, and prepare for top product-based company interviews.\n\nThe program is carefully designed for students who want a complete roadmap from beginner-level programming to advanced DSA, LeetCode problem solving, competitive programming, and interview preparation.\n\nUnlike random coding practice, Crack FAANG follows a systematic and pattern-based learning approach that focuses on:\n• Logical thinking\n• Coding implementation\n• Optimization techniques\n• Interview problem-solving\n• Real placement preparation\n\nInspired by hiring standards of top product-based companies like Google, Meta, Amazon, Apple, and Netflix — the program focuses on building strong problem-solving skills and interview confidence through structured learning and consistent coding practice.",
    format: [
      "Structured recorded sessions covering concepts and coding implementation",
      "Beginner-to-advanced learning roadmap",
      "Guided problem-solving classes",
      "Topic-wise coding practice",
      "Pattern-based DSA learning",
      "Curated interview problem sheets",
      "Practice assignments after every module",
      "LeetCode-focused problem-solving sessions",
      "Progressive difficulty-based learning approach",
      "Continuous support through student discussion groups",
      "Learn anytime at your own pace",
    ],
    whatYouLearn: [
      "Programming fundamentals using Python, C++, and Java",
      "Data Structures and Algorithms from basics to advanced level",
      "Pattern-based coding interview preparation",
      "Problem-solving approaches for LeetCode-style questions",
      "Time complexity and optimization techniques",
      "Competitive programming fundamentals",
      "Interview-oriented coding strategies",
      "Dynamic Programming and Graph algorithms",
      "Database Management Systems concepts",
      "Computer Networks fundamentals",
      "Coding round preparation strategies",
      "Mock interview preparation",
      "Logical thinking and analytical problem-solving skills",
    ],
    programLevels: [
      {
        title: "Python — Logic Building & Foundations",
        desc: "Python is used as the beginner-friendly language for building strong coding foundations and logical thinking. Covers Python syntax and fundamentals, functions and recursion, strings and collections, OOP in Python, problem solving, and Python libraries useful for DSA.",
        tools: ["Python Syntax & Fundamentals", "Functions & Recursion", "OOP in Python", "Strings & Collections", "DSA with Python"],
      },
      {
        title: "C++ — High-Performance Programming & STL",
        desc: "C++ is introduced for high-performance programming, STL mastery, and competitive coding. Covers Tokens & Data Types, Operators, Control Statements, Functions & Recursion, Arrays & Strings, Pointers & Memory Management, OOP, Constructors & Destructors, Templates, Exception Handling, STL Containers & Algorithms, Competitive Programming, and DSA Implementation.",
        tools: ["Pointers & Memory", "STL Containers", "Templates", "Exception Handling", "Competitive Programming", "DSA with C++"],
      },
      {
        title: "Java — Placements & Enterprise Development",
        desc: "Java is one of the most important languages for placements and enterprise-level software development. Covers Java Basics, Control Structures, OOP, Classes & Objects, Inheritance & Polymorphism, Exception Handling, Collections Framework, Multithreading, File Handling, Java 8 Features, and DSA with Java.",
        tools: ["OOP in Java", "Collections Framework", "Multithreading", "Java 8 Features", "DSA with Java", "Clean Code"],
      },
    ],
    dsaCoverage: [
      "Arrays & Strings — Prefix Sum, Sliding Window, Two Pointers, Kadane's Algorithm, KMP",
      "Linked List — Reversal, Fast & Slow Pointer, Merge Techniques, Cycle Detection",
      "Stack & Queue — Monotonic Stack, Expression Evaluation, Circular Queue, Priority Queue",
      "Trees & BST — DFS & BFS, Binary Search Trees, Tree Recursion, Path Problems, Serialization",
      "Graphs — BFS & DFS, Topological Sort, Dijkstra, Minimum Spanning Tree, Union Find",
      "Advanced — Heap, Trie, Backtracking, Dynamic Programming, Greedy Algorithms",
    ],
    customSections: [
      {
        title: "Algorithms Curriculum",
        items: [
          "Complexity Analysis — Big O Notation, Time & Space Complexity",
          "Searching — Linear Search, Binary Search, Binary Search on Answers",
          "Sorting — Merge Sort, Quick Sort, Heap Sort",
          "Advanced — Divide and Conquer, Greedy Algorithms, Dynamic Programming, Graph Algorithms",
        ],
      },
      {
        title: "Computer Networks",
        items: [
          "OSI Model & TCP/IP Model",
          "Routing and Switching, IPv4 and IP Addressing",
          "TCP and UDP, DNS, HTTP, FTP, SMTP",
          "How internet communication and client-server systems work",
        ],
      },
      {
        title: "Database Management Systems (DBMS)",
        items: [
          "ER Model & Relational Model",
          "SQL and Relational Algebra",
          "Normalization — 1NF, 2NF, 3NF, BCNF",
          "Transactions, Indexing, B Trees & B+ Trees",
          "Concurrency Control",
        ],
      },
      {
        title: "What Makes Crack FAANG Different?",
        items: [
          "Structured Roadmap — complete beginner-to-advanced path for placements",
          "Multi-Language DSA — implementation in Python, C++, and Java",
          "Pattern-Based Learning — understand patterns, not just memorize solutions",
          "Coding-Focused — every concept taught with implementation and guided practice",
          "Progressive Difficulty — Beginner → Intermediate → Advanced → Interview Level",
          "Placement & Interview Preparation — coding rounds, OAs, product-company interviews",
        ],
      },
    ],
    whatYouGet: [
      "Complete structured recorded sessions from beginner to advanced",
      "Programming in Python, C++, and Java with DSA implementation",
      "500+ curated practice problems (topic-wise and pattern-wise)",
      "Topic-wise and pattern-wise problem sheets",
      "Practice assignments after every module",
      "Computer Networks and DBMS for interviews",
      "Student discussion group support",
      "Learn anytime at your own pace",
    ],
    whoIsFor: [
      "Students starting with programming and DSA",
      "Placement and internship aspirants",
      "Competitive programming learners",
      "College students preparing for coding interviews",
      "Beginners looking for a structured coding roadmap",
      "Product-company interview aspirants",
    ],
    outcome: [
      "Develop strong programming foundations in Python, C++, and Java",
      "Master DSA patterns and algorithms",
      "Solve interview-level coding problems confidently",
      "Improve logical thinking and optimization skills",
      "Write optimized programs with clean code",
      "Understand DBMS and Computer Networks fundamentals",
      "Improve coding speed and interview confidence",
      "Prepare for coding rounds and technical interviews at top product-based companies",
    ],
  },
};

/* ── Permutation & Combinations — Udemy (standalone) ── */
const PNC_COURSE = {
  id: "udemy-pnc-01",
  tag: "UDEMY · MATHEMATICS",
  title: "Permutation and Combinations",
  subtitle: "Prof Ravindrababu Ravula",
  image: "/courses/p&c.jpg",
  link: "https://www.udemy.com/course/permutation-and-combinations-e/?referralCode=D772C09EE566DD1995CA",
  description: "Master fundamental principles of permutations and combinations — from basic arrangements and selections to advanced combinatorial reasoning for GATE, college exams, and competitive exams.",
  highlights: [
    "Fundamental P&C Principles",
    "Gate Exam & College Exam Problems",
    "Advanced Techniques: Cases, Symmetry, Grouping",
    "Real-world Combinatorial Reasoning",
  ],
  price: "999",
  originalPrice: null,
  discount: null,
  marqueeText: "UDEMY COURSE ★ PERMUTATION & COMBINATIONS ★ GATE EXAM ★ COLLEGE EXAMS ★ COMPETITIVE EXAMS ★ PROF RBR ★ ",
};

/* ── Operating Systems — Udemy (standalone) ── */
const OS_COURSE = {
  id: "udemy-os-01",
  tag: "UDEMY · COMPUTER SCIENCE",
  title: "Operating Systems",
  subtitle: "Prof Ravindrababu Ravula",
  image: "/courses/os.png",
  link: "https://www.udemy.com/course/operating-systems-x/?referralCode=4E32BFE5AE3AC33EEC16",
  description: "Master Operating Systems concepts — from process management, scheduling, and synchronization to memory management, file systems, and deadlocks for GATE, university exams, and interviews.",
  highlights: [
    "Process Management & Scheduling",
    "Memory Management & Virtual Memory",
    "Deadlocks, Synchronization & Concurrency",
    "File Systems & I/O Management",
  ],
  price: "799",
  originalPrice: null,
  discount: null,
  marqueeText: "UDEMY COURSE ★ OPERATING SYSTEMS ★ PROCESS MANAGEMENT ★ MEMORY & VIRTUAL MEMORY ★ DEADLOCKS ★ GATE & INTERVIEWS ★ PROF RBR ★ ",
};

/* ── Computer Networks — Udemy (standalone) ── */
const CN_COURSE = {
  id: "udemy-cn-01",
  tag: "UDEMY · COMPUTER SCIENCE",
  title: "Computer Networks",
  subtitle: "Prof Ravindrababu Ravula",
  image: "/courses/cn.png",
  link: "https://www.udemy.com/course/computer-networks-z/?referralCode=EA537ADBEAE8F460098E",
  description: "Master Computer Networks from the ground up — covering the OSI & TCP/IP models, routing, switching, transport protocols, application layer, and network security for GATE, university exams, and interviews.",
  highlights: [
    "OSI & TCP/IP Protocol Stack",
    "Routing, Switching & IP Addressing",
    "TCP, UDP & Congestion Control",
    "Application Protocols: DNS, HTTP, FTP, SMTP",
  ],
  price: "799",
  originalPrice: null,
  discount: null,
  marqueeText: "UDEMY COURSE ★ COMPUTER NETWORKS ★ OSI & TCP/IP ★ ROUTING & SWITCHING ★ DNS · HTTP · FTP ★ GATE & INTERVIEWS ★ PROF RBR ★ ",
};

/* Refund text shown at the end of the popup for every GATE 2028+ course */
const NO_REFUND_TEXT = "Once the course is purchased, the fee is non-refundable. No refund requests will be entertained after enrollment.";

/* ── GATE CS & DA combos — listed in both the CS and DA tabs, defined once. ── */
const CS_DA_CORE_2028 = {
  tag: "COMBO · GATE 2028", title: "GATE CS & DA Core 2028",
  subtitle: "Prof. Ravindrababu Ravula",
  image: "/courses/gate-cs-da-core-2028-v2.jpg",
  link: "https://voujhg.courses.store/courses/834703",
  description: "A comprehensive program designed to cover the complete GATE Computer Science and Data Science & Artificial Intelligence syllabi through a structured and consistent approach to learning, practice, and problem-solving.",
  highlights: ["Complete Syllabus Coverage", "GATE PYQs with Detailed Solutions", "GATE Test Series is included in the course"],
  price: "15,000", originalPrice: "0", discount: "0", color: "accent",
  details: {
    overview: "GATE CS + DA (Computer Science + Data Science and Artificial Intelligence)\n\nRecorded content will be available.\n\nGATE Test Series is included in the course.\n\nGATE CS + DA is designed to provide comprehensive syllabus coverage for both Computer Science and Data Science & Artificial Intelligence through well-structured lectures, regular practice, and continuous evaluation.\n\nThe focus is on building:\n• Strong conceptual understanding across core subjects\n• Problem-solving ability\n• Familiarity with GATE-level questions\n• Conceptual clarity across Computer Science and Data Science & AI\n• A disciplined and organized preparation strategy\n\nThe course follows a clear and organized learning flow, helping students progress steadily throughout their preparation.\n\nThe learning experience is designed to be simple to follow and consistent over time.",
    format: ["Recorded lectures with topic-wise structured delivery", "Live doubt-solving sessions", "Discussion Forum group for continuous discussion and academic support", "Lecture notes will be provided after every lecture for revision.", "Regular practice and evaluation to strengthen conceptual understanding."],
    whatYouLearn: ["Core Computer Science subjects required for GATE CS", "Core Data Science and Artificial Intelligence concepts required for GATE DA", "Application of concepts through problem-solving", "Approaches to solving exam-level questions", "Techniques to improve accuracy and speed", "Effective preparation strategies for both GATE CS and DA."],
    subjects: ["Engineering Mathematics", "Discrete Mathematics", "Linear Algebra", "Calculus", "Probability and Statistics", "Digital Logic", "Computer Organization and Architecture", "Programming in C", "Data Structures", "Algorithms", "Theory of Computation", "Compiler Design", "Operating Systems", "Databases", "Computer Networks", "Verbal Aptitude", "Quantitative Aptitude", "Analytical Aptitude", "Spatial Aptitude"],
    daSubjects: ["Verbal Aptitude", "Quantitative Aptitude", "Analytical Aptitude", "Spatial Aptitude", "Probability and Statistics", "Linear Algebra", "Calculus and Optimization", "Programming in Python", "Data Structures and Algorithms", "Database Management and Warehousing"],
    features: ["Structured Concept Delivery — Topics are taught in a logical sequence, ensuring continuity and depth of understanding.", "Complete Syllabus Coverage — Both GATE CS and GATE DA subjects are covered comprehensively, with a focus on relevance to the GATE examination.", "Practice After Every Lecture — Each session is supported by practice assignments designed to reinforce concepts and improve application skills.", "GATE PYQs with Detailed Solutions — Previous Year Questions are discussed with detailed explanations, helping students understand question patterns and examination expectations.", "High-Quality Practice Sets — Curated questions provide additional exposure and strengthen problem-solving ability.", "Dedicated Doubt Resolution — Doubts are addressed through live sessions and ongoing discussion support.", "Revision Support — Compact and focused revision modules help students revise efficiently closer to the examination."],
    outcome: ["Strong conceptual clarity across GATE CS subjects", "Strong understanding of Data Science and AI concepts", "Improved problem-solving ability", "Familiarity with GATE CS and DA examination patterns", "Better accuracy, speed, and time management", "Confidence in approaching and solving exam-level questions", "A structured and consistent preparation approach for both examinations."],
    refundPolicy: NO_REFUND_TEXT,
  },
};

const CS_DA_CORE_2029 = {
  tag: "COMBO · GATE 2029", title: "GATE CS & DA Core 2029",
  subtitle: "Prof. Ravindrababu Ravula",
  image: "/courses/gate-cs-da-core-2029-v2.jpg",
  link: "https://voujhg.courses.store/834702?utm_source=other&utm_medium=tutor-course-referral&utm_campaign=course-overview-webapp",
  description: "A comprehensive preparation program designed for serious GATE Computer Science (CS) and Data Science & Artificial Intelligence (DA) 2029 aspirants. The course provides structured and complete syllabus coverage through conceptual learning, problem-solving, regular practice, and exam-oriented preparation.",
  highlights: ["Complete GATE CS & DA syllabus coverage", "Weekly live problem-solving sessions", "GATE Test Series included in the course"],
  price: "20,000", originalPrice: "0", discount: "0", color: "accent",
  details: {
    overview: "The program focuses on building strong fundamentals across both CS and DA subjects while developing the analytical and problem-solving skills required to excel in GATE.\n\nRecorded content will be available.\n\nGATE Test Series is included in the course.\n\nClasses are conducted through recorded lectures with topic-wise structured delivery, interactive doubt-solving sessions, and continuous academic support through discussion forums. Lecture notes are provided after every class to support revision and long-term retention.\n\nComplete syllabus coverage for GATE CS & DA 2029.",
    subjects: ["Engineering Mathematics", "Digital Logic", "Computer Organization & Architecture", "Programming in C", "Data Structures & Algorithms", "Theory of Computation", "Compiler Design", "Operating Systems", "Databases", "Computer Networks", "General Aptitude"],
    daSubjects: ["Probability and Statistics", "Linear Algebra", "Calculus and Optimization", "Programming, Data Structures & Algorithms", "Database Management Systems", "Machine Learning", "Artificial Intelligence", "General Aptitude"],
    features: ["Topic-wise structured recorded lectures", "Complete GATE CS & DA syllabus coverage", "Weekly tests, quizzes, and DPPs", "GATE Test Series included in the course", "Weekly live problem-solving sessions", "GATE Previous Year Questions (PYQs) with detailed explanations", "Practice questions and curated assignments", "Subject-wise and full-length mock tests", "Compact revision modules", "Student discussion forum for continuous support", "Lecture notes after every class"],
    whoIsFor: ["Students preparing for GATE CS 2029", "Students preparing for GATE DA 2029", "Aspirants targeting both CS and DA papers", "College students starting their GATE preparation early", "Students seeking comprehensive subject-wise preparation", "Aspirants aiming to strengthen conceptual understanding and problem-solving skills"],
    outcome: ["Strong conceptual clarity across CS and DA subjects", "Improved analytical and problem-solving abilities", "Familiarity with GATE CS and DA exam patterns", "Confidence in solving GATE-level questions", "Better accuracy, speed, and time management", "A structured approach to preparation, practice, and revision"],
    refundPolicy: NO_REFUND_TEXT,
  },
};

const CS_DA_CORE_2030 = {
  tag: "COMBO · GATE 2030", title: "GATE CS & DA Core 2030",
  subtitle: "Prof. Ravindrababu Ravula",
  image: "/courses/gate-cs-da-core-2030-v2.jpg",
  link: "https://voujhg.courses.store/938460?utm_source=other&utm_medium=tutor-course-referral&utm_campaign=course-overview-webapp",
  description: "A comprehensive program designed to cover the complete GATE Computer Science and Data Science & Artificial Intelligence syllabi through a structured and consistent approach to learning, practice, and problem-solving.",
  highlights: ["Complete Syllabus Coverage", "GATE PYQs with Detailed Solutions", "GATE Test Series is included in the course"],
  price: "25,000", originalPrice: "0", discount: "0", color: "accent",
  details: {
    overview: "Recorded content will be available.\n\nGATE Test Series is included in the course.\n\nGATE CS + DA 2030 is designed to provide comprehensive syllabus coverage for both Computer Science and Data Science & Artificial Intelligence through well-structured lectures, regular practice, and continuous evaluation.\n\nThe focus is on building:\n• Strong conceptual understanding across core subjects\n• Problem-solving ability\n• Familiarity with GATE-level questions\n• Conceptual clarity across Computer Science and Data Science & AI\n• A disciplined and organized preparation strategy\n\nThe course follows a clear and organized learning flow, helping students progress steadily throughout their preparation.\n\nThe learning experience is designed to be simple to follow and consistent over time.",
    format: ["Recorded lectures with topic-wise structured delivery", "Live doubt-solving sessions", "Discussion Forum group for continuous discussion and academic support", "Lecture notes provided after every lecture for revision", "Regular practice and evaluation to strengthen conceptual understanding"],
    whatYouLearn: ["Core Computer Science subjects required for GATE CS", "Core Data Science and Artificial Intelligence concepts required for GATE DA", "Application of concepts through problem-solving", "Approaches to solving exam-level questions", "Techniques to improve accuracy and speed", "Effective preparation strategies for both GATE CS and DA"],
    subjects: ["Engineering Mathematics", "Discrete Mathematics", "Linear Algebra", "Calculus", "Probability and Statistics", "Digital Logic", "Computer Organization and Architecture", "Programming in C", "Data Structures", "Algorithms", "Theory of Computation", "Compiler Design", "Operating Systems", "Databases", "Computer Networks", "Verbal Aptitude", "Quantitative Aptitude", "Analytical Aptitude", "Spatial Aptitude"],
    daSubjects: ["Verbal Aptitude", "Quantitative Aptitude", "Analytical Aptitude", "Spatial Aptitude", "Probability and Statistics", "Linear Algebra", "Calculus and Optimization", "Programming in Python", "Data Structures and Algorithms", "Database Management and Warehousing"],
    features: ["Structured Concept Delivery — Topics are taught in a logical sequence, ensuring continuity and depth of understanding.", "Complete Syllabus Coverage — Both GATE CS and GATE DA subjects are covered comprehensively, with a focus on relevance to the GATE examination.", "Practice After Every Lecture — Each session is supported by practice assignments designed to reinforce concepts and improve application skills.", "GATE PYQs with Detailed Solutions — Previous Year Questions are discussed with detailed explanations, helping students understand question patterns and examination expectations.", "High-Quality Practice Sets — Curated questions provide additional exposure and strengthen problem-solving ability.", "Dedicated Doubt Resolution — Doubts are addressed through live sessions and ongoing discussion support.", "Revision Support — Compact and focused revision modules help students revise efficiently closer to the examination."],
    outcome: ["Strong conceptual clarity across GATE CS subjects", "Strong understanding of Data Science and AI concepts", "Improved problem-solving ability", "Familiarity with GATE CS and DA examination patterns", "Better accuracy, speed, and time management", "Confidence in approaching and solving exam-level questions", "A structured and consistent preparation approach for both examinations"],
    refundPolicy: NO_REFUND_TEXT,
  },
};

/* ── Course Categories with proper grouping ── */
const CATEGORIES = [
  {
    key: "featured",
    label: "Featured",
    heading: "Featured Courses",
    description: "Start your learning journey with our Free Practice Questions and Tests.",
    count: 2,
    courses: [
      {
        id: "free10k", tag: "FREE · GATE CS & DA", title: "10000+ Free Practice Questions and 1000+ Free Tests",
        subtitle: "Prof Ravindrababu Ravula",
        image: "/courses/free-practice-10k-v2.jpg",
        link: "https://voujhg.courses.store/842456?utm_source=other&utm_medium=tutor-course-referral&utm_campaign=course-overview-webapp",
        description: "Free 10,000+ Practice Questions & 1000+ Tests for GATE CS & DA. Prepare smarter and stronger with our comprehensive practice platform — now available completely FREE.",
        highlights: ["10,000+ High-Quality Practice Questions", "1000+ Full-length & Topic-wise Tests", "Detailed Solutions & Performance Analysis", "Covers Entire GATE CS & DA Syllabus"],
        price: "FREE", originalPrice: "0", discount: "0", color: "gold", isFree: true,
        marqueeText: "FREE PRACTICE ★ 10000+ QUESTIONS ★ 1000+ TESTS ★ GATE CS & DA ★ ",
        details: {
          overview: "Prepare smarter and stronger for GATE CS and Data Science & AI (DA) with our comprehensive practice platform — now available completely FREE.\n\nWe provide 10,000+ high-quality practice questions covering the entire GATE syllabus, carefully designed to strengthen your concepts and improve problem-solving skills. Along with this, get access to 1000+ full-length and topic-wise tests that simulate the real exam environment and help you track your performance effectively.\n\nWhether you are just starting your preparation or revising before the exam, this platform ensures you have everything you need to excel in GATE CS & DA.\n\nStart practicing today and take one step closer to your dream rank — absolutely free!",
          whatYouLearn: ["Build strong fundamentals across all subjects", "Practice a wide variety of questions (easy to advanced level)", "Analyze your performance with detailed solutions", "Improve speed, accuracy, and confidence"],
          whatYouGet: ["10,000+ practice questions covering entire GATE CS & DA syllabus", "1000+ full-length and topic-wise tests", "Detailed solutions for every question", "Performance analytics to track progress", "Real exam environment simulation", "Completely free access — no payment required"],
          whoIsFor: ["Students starting their GATE CS / DA preparation", "Aspirants in the revision phase before the exam", "Anyone looking for high-quality free practice material", "Students who want to benchmark themselves against the GATE pattern"],
          outcome: ["Strong conceptual foundation across all GATE topics", "Improved problem-solving speed and accuracy", "Confidence built through extensive practice", "Clear understanding of personal strengths and weaknesses"],
          note: "Sign up on the platform to access all 10,000+ questions and 1000+ tests — completely free.",
        },
      },
      /* ──────────────────────────────────────────────────────────────
         Super 100 Batch — temporarily removed from the Featured section.
         Kept here (commented out) so it can be re-enabled in the future
         without re-typing the full content.
         ──────────────────────────────────────────────────────────────
      {
        id: "super100", tag: "FLAGSHIP · GATE 2027", title: "GATE CS + DA 2027 — Super 100 Batch + DSA with Java & LeetCode",
        subtitle: "Prof Ravindrababu Ravula · Syed Peera Saheb",
        image: "/courses/super100.jpg",
        link: "https://courses.ravindrababuravula.in/new-courses/29-super-100-gate-csda-2027-dsa-with-java",
        description: "Complete Preparation + Coding Mastery + Mentorship Program. A comprehensive, high-impact program combining GATE CS & DA preparation with hands-on DSA training using Java and LeetCode.",
        highlights: ["1200+ Hours LIVE CS & DA Classes", "200+ Hours DSA + Java + LeetCode", "1:1 Personalized Mentorship", "LIVE + Recorded Access"],
        price: "50,000", originalPrice: "50,000", discount: "0", color: "gold",
        marqueeText: "FEATURED COURSE ★ FLAGSHIP PROGRAM ★ SUPER 100 BATCH ★ GATE CS + DA 2027 ★ ",
        details: {
          overview: "This program integrates complete GATE CS & Data Science (DA) preparation with hands-on coding training in DSA using Java and LeetCode.\n\nIt is designed to ensure:\n• Strong theoretical foundation (GATE-oriented)\n• Practical coding skills (placement-oriented)\n• Structured preparation with continuous mentorship\n• Consistent progress through planning and evaluation\n\nThe focus is on building both:\n• Rank-oriented preparation\n• Industry-ready coding skills",
          format: ["Fully LIVE structured classes (with recorded access)", "Dedicated DSA + LeetCode coding sessions", "Regular mentor meetings via Google Meet", "Frequent interaction sessions with Ravindrababu Ravula", "Personalized study plan for each student", "Continuous support via discussion forum", "Lecture notes provided after every class", "The program ensures discipline, flexibility, and guided learning throughout your journey"],
          whatYouLearn: ["Deep understanding of CS + Data Science concepts", "Strong problem-solving skills for GATE and coding interviews", "Ability to solve problems on platforms like LeetCode", "Improved accuracy, speed, and exam temperament", "Personalized strategy based on your performance", "Consistent motivation, accountability, and direction"],
          subjects: ["Programming & Data Structures", "Algorithms", "Discrete Mathematics", "Computer Organization & Architecture", "Operating Systems", "Databases", "Computer Networks", "Theory of Computation", "Compiler Design"],
          csSyllabus: [
            { subject: "Engineering Mathematics", topics: "Discrete Mathematics: Propositional and first order logic, sets, relations, functions, partial orders and lattices, monoids, groups, graphs (connectivity, matching, colouring), combinatorics (counting, recurrence relations, generating functions). Linear Algebra: Matrices, determinants, system of linear equations, eigenvalues and eigenvectors, LU decomposition. Calculus: Limits, continuity and differentiability, maxima and minima, mean value theorem, integration. Probability and Statistics: Random variables, uniform, normal, exponential, Poisson and binomial distributions, mean, median, mode and standard deviation, conditional probability and Bayes theorem." },
            { subject: "Digital Logic", topics: "Boolean algebra. Combinational and sequential circuits. Minimization. Number representations and computer arithmetic (fixed and floating point)." },
            { subject: "Computer Organization & Architecture", topics: "Machine instructions and addressing modes. ALU, data-path and control unit. Instruction pipelining, pipeline hazards. Memory hierarchy: cache, main memory and secondary storage; I/O interface (interrupt and DMA mode)." },
            { subject: "Programming & Data Structures", topics: "Programming in C. Recursion. Arrays, stacks, queues, linked lists, trees, binary search trees, binary heaps, graphs." },
            { subject: "Algorithms", topics: "Searching, sorting, hashing. Asymptotic worst case time and space complexity. Algorithm design techniques: greedy, dynamic programming and divide-and-conquer. Graph traversals, minimum spanning trees, shortest paths." },
            { subject: "Theory of Computation", topics: "Regular expressions and finite automata. Context-free grammars and push-down automata. Regular and context-free languages, pumping lemma. Turing machines and undecidability." },
            { subject: "Compiler Design", topics: "Lexical analysis, parsing, syntax-directed translation. Runtime environments. Intermediate code generation. Local optimization, data flow analyses: constant propagation, liveness analysis, common sub-expression elimination." },
            { subject: "Operating Systems", topics: "System calls, processes, threads, inter-process communication, concurrency and synchronization. Deadlock. CPU and I/O scheduling. Memory management and virtual memory. File systems." },
            { subject: "Databases", topics: "ER-model. Relational model: relational algebra, tuple calculus, SQL. Integrity constraints, normal forms. File organization, indexing (e.g., B and B+ trees). Transactions and concurrency control." },
            { subject: "Computer Networks", topics: "Concept of layering: OSI and TCP/IP Protocol Stacks; basics of packet, circuit and virtual circuit-switching; Data link layer: framing, error detection, Medium Access Control, Ethernet bridging; Routing protocols: shortest path, flooding, distance vector and link state routing; Fragmentation and IP addressing, IPv4, CIDR notation, basics of IP support protocols (ARP, DHCP, ICMP), NAT; Transport layer: flow control and congestion control, UDP, TCP, sockets; Application layer protocols: DNS, SMTP, HTTP, FTP, Email." },
          ],
          daSubjects: ["Probability & Statistics", "Linear Algebra", "Calculus & Optimization", "Programming, Data Structures & Algorithms", "Database Management & Warehousing", "Machine Learning", "AI"],
          daSyllabus: [
            { subject: "Probability and Statistics", topics: "Counting (permutation and combinations), probability axioms, sample space, events, independent events, mutually exclusive events, marginal, conditional and joint probability, Bayes Theorem, conditional expectation and variance, mean, median, mode and standard deviation, correlation and covariance, random variables, discrete random variables and probability mass functions, uniform, Bernoulli, binomial distribution, continuous random variables and probability distribution function, uniform, exponential, Poisson, normal, standard normal, t-distribution, chi-squared distributions, cumulative distribution function, conditional PDF, Central limit theorem, confidence interval, z-test, t-test, chi-squared test." },
            { subject: "Linear Algebra", topics: "Vector space, subspaces, linear dependence and independence of vectors, matrices, projection matrix, orthogonal matrix, idempotent matrix, partition matrix and their properties, quadratic forms, systems of linear equations and solutions, Gaussian elimination, eigenvalues and eigenvectors, determinant, rank, nullity, projections, LU decomposition, singular value decomposition." },
            { subject: "Calculus and Optimization", topics: "Functions of a single variable, limit, continuity and differentiability, Taylor series, maxima and minima, optimization involving a single variable." },
            { subject: "Programming, Data Structures and Algorithms", topics: "Programming in Python, basic data structures: stacks, queues, linked lists, trees, hash tables; search algorithms: linear search and binary search, basic sorting algorithms: selection sort, bubble sort and insertion sort; divide and conquer: mergesort, quicksort; introduction to graph theory; basic graph algorithms: traversals and shortest path." },
            { subject: "Database Management and Warehousing", topics: "ER-model, relational model: relational algebra, tuple calculus, SQL, integrity constraints, normal form, file organization, indexing, data types, data transformation such as normalization, discretization, sampling, compression; data warehouse modelling: schema for multidimensional data models, concept hierarchies, measures: categorization and computations." },
            { subject: "Machine Learning", topics: "Supervised Learning: regression and classification problems, simple linear regression, multiple linear regression, ridge regression, logistic regression, k-nearest neighbour, naive Bayes classifier, linear discriminant analysis, support vector machine, decision trees, bias-variance trade-off, cross-validation methods (LOO, k-folds), multi-layer perceptron, feed-forward neural network. Unsupervised Learning: clustering algorithms, k-means/k-medoid, hierarchical clustering, top-down, bottom-up: single-linkage, multiple-linkage, dimensionality reduction, principal component analysis." },
            { subject: "AI", topics: "Search: informed, uninformed, adversarial; logic: propositional, predicate; reasoning under uncertainty — conditional independence representation, exact inference through variable elimination, and approximate inference through sampling." },
          ],
          dsaCoverage: ["Arrays and Strings", "Linked Lists", "Stacks and Queues", "Trees and Graphs", "Recursion and Backtracking", "Searching and Sorting", "Greedy Algorithms", "Dynamic Programming", "Problem-solving patterns"],
          javaCoverage: ["Java fundamentals and syntax", "Control structures and functions", "Object-Oriented Programming (OOP)", "Classes, Objects, Inheritance, Polymorphism", "Exception handling", "Writing clean and maintainable code"],
          leetcodeCoverage: ["Topic-wise curated problems", "Easy to medium level progression", "Focus on approach and optimization", "Speed and accuracy improvement"],
          customSections: [
            { title: "Structured Concept Delivery", desc: "Topics are taught in a logical and progressive sequence, ensuring strong conceptual clarity across both theory and coding." },
            { title: "Practice & Coding After Every Session", items: ["Assignments after each lecture", "Coding exercises and implementation tasks", "Guided problem-solving sessions"] },
            { title: "GATE PYQs with Detailed Explanation", items: ["Complete Previous Year Questions coverage", "Focus on patterns, approach, and exam strategy"] },
            { title: "High-Quality Practice Sets", items: ["Curated problems for both GATE and coding", "Designed to strengthen problem-solving ability"] },
            { title: "Regular Evaluation", items: ["Weekly quizzes and tests", "Daily Practice Problems (DPPs)", "Full-length mock tests", "Coding progress tracking"] },
            { title: "Revision Support", items: ["Compact revision modules", "Quick revision strategies for final phase"] },
          ],
          mentorship: [
            { title: "Mentorship & Personal Guidance (Key Feature)", items: ["Regular mentor meetings on Google Meet", "Frequent live sessions with Ravindrababu Ravula", "Personalized study schedule and planning", "Continuous performance tracking and feedback", "Exclusive WhatsApp groups for peer learning and discussion"] },
            { title: "These curated peer groups ensure", items: ["Daily discussions and doubt solving", "Coding + GATE preparation support", "Healthy competition and consistency", "Real-time updates and guidance"] },
          ],
          whatYouGet: ["1200+ hours of LIVE + recorded CS & DA classes", "200+ hours of DSA + Java + LeetCode training", "Complete syllabus coverage (GATE + Coding)", "Weekly tests and structured practice", "Full-length test series", "Weekly problem-solving video sessions", "Complete PYQ and practice coverage", "Personalized schedule plan", "Regular mentorship sessions", "Exclusive peer learning groups", "Access to student discussion forum"],
          whoIsFor: ["Serious GATE CS/DA 2027 aspirants", "Students aiming for both top ranks and placements", "College students balancing academics with preparation", "Beginners who want both theory + coding clarity", "Working professionals seeking structured and guided learning"],
          outcome: ["Strong conceptual clarity across CS and Data Science", "Ability to solve GATE-level and coding interview problems", "Confidence in writing clean Java code", "Familiarity with LeetCode-style problem solving", "A disciplined and structured preparation approach", "Improved chances of achieving both high GATE rank and placement readiness"],
          note: "Join this program to prepare with a complete ecosystem — concepts, coding, mentorship, and strategy — designed for aspirants who aim to excel in both GATE and placements.",
        },
      },
      */
    ],
  },
  {
    key: "testseries",
    label: "Test Series",
    heading: "Test Series",
    description: "Sharpen your exam readiness with full-length mock tests, subject-wise tests, and detailed performance analysis.",
    count: 3,
    courses: [
      {
        id: 13, tag: "UGC NET", title: "UGC NET Test Series",
        subtitle: "Prof Ravindrababu Ravula",
        image: "/courses/ugc net testseries.jpg",
        link: "https://voujhg.courses.store/842464?utm_source=other&utm_medium=tutor-course-referral&utm_campaign=course-overview-webapp",
        description: "A comprehensive test series to evaluate your UGC NET preparation with full-length mocks, subject-wise tests, and detailed performance analysis.",
        highlights: ["Full-Length Mock Tests", "Subject-wise Tests", "Detailed Solutions", "Performance Analysis"],
        price: "3,999", originalPrice: "4,999", discount: "20", color: "dark",
        details: {
          overview: "This UGC NET test series is designed to simulate the actual exam environment and help you assess your preparation thoroughly. The tests cover Paper 1 and Paper 2 topics and are structured to improve your accuracy, speed, and confidence before the exam.",
          format: ["Topic-wise tests for Paper 1 and Paper 2", "Sectional tests combining multiple topics", "Full-length mock tests based on UGC NET pattern"],
          whatYouLearn: ["Identify strong and weak areas across all topics", "Improve accuracy and time management", "Build exam confidence through regular practice"],
          features: ["Exam-Pattern Tests — Questions matching actual UGC NET difficulty and format", "Detailed Solutions — Step-by-step explanations for every question", "Performance Tracking — Analyze progress after each test", "Regular Practice — Maintain consistency and improve speed"],
          whatYouGet: ["Topic-wise and full-length mock tests", "Detailed solutions for all questions", "Performance analysis after each test", "Score evaluation and ranking"],
          whoIsFor: ["Students preparing for UGC NET CS", "Aspirants looking to evaluate their preparation", "Those in revision or final preparation phase"],
          outcome: ["Familiarity with UGC NET exam pattern", "Improved accuracy and time management", "Identify and strengthen weak areas", "Build confidence for the final exam"],
          note: "This test series is focused on practice and evaluation. It does not include teaching sessions.",
        },
      },
    ],
  },
  {
    key: "gatecs",
    label: "GATE CS",
    heading: "GATE CS",
    description: "Comprehensive recorded, self-paced programs for GATE Computer Science aspirants. Structured video lectures you can start anytime and revisit as often as you need.",
    count: 9,
    courses: [
      {
        id: 4, tag: "GATE 2028", title: "GATE CS Core 2028",
        subtitle: "Prof. Ravindrababu Ravula",
        image: "/courses/gate-cs-core-2028-v2.jpg",
        link: "https://voujhg.courses.store/834717?utm_source=other&utm_medium=tutor-course-referral&utm_campaign=course-overview-webapp",
        description: "A comprehensive program designed for serious GATE Computer Science aspirants who want a structured, consistent, and result-oriented preparation experience. The course focuses on complete preparation through conceptual learning, regular practice, problem-solving, and exam-oriented guidance.",
        highlights: ["600+ hours of recorded lectures", "10,000+ practice questions", "GATE Test Series included in the course"],
        price: "10,000", originalPrice: "0", discount: "0", color: "dark",
        details: {
          overview: "Recorded content will be available.\n\nGATE Test Series is included in the course.\n\nClasses are conducted through recorded lectures with topic-wise structured delivery, interactive doubt-solving sessions, and continuous academic support through discussion forums. Lecture notes are provided after every class to support revision and long-term retention.\n\nThe program is designed to help students develop:\n• Strong conceptual understanding\n• Problem-solving ability\n• Familiarity with GATE-level questions\n• Accuracy, speed, and exam temperament\n• A disciplined and organized preparation strategy",
          subjects: ["Engineering Mathematics", "Digital Logic", "Computer Organization & Architecture", "Programming in C", "Data Structures & Algorithms", "Theory of Computation", "Compiler Design", "Operating Systems", "Databases", "Computer Networks", "Verbal Aptitude", "Quantitative Aptitude", "Analytical Aptitude", "Spatial Aptitude"],
          features: ["600+ hours of recorded lectures", "Recorded topic-wise structured lectures", "Weekly tests, quizzes, and DPPs", "GATE Test Series included in the course", "Weekly live problem-solving sessions", "GATE PYQs with detailed explanations", "10,000+ practice questions", "140+ tests, including topic, subject, multi-subject, and grand tests", "High-quality curated assignments", "Compact revision modules", "Student discussion forum for continuous support", "Lecture notes after every class"],
          whoIsFor: ["Students preparing for GATE CS 2028", "College students balancing academics and GATE preparation", "Working professionals looking for structured preparation", "Aspirants seeking comprehensive subject-wise preparation", "Students aiming to improve conceptual clarity and problem-solving skills", "Aspirants who want a clear and organized study plan"],
          outcome: ["Strong conceptual clarity across subjects", "Improved problem-solving ability", "Familiarity with GATE exam patterns", "Confidence in solving exam-level questions", "Better accuracy, speed, and time management", "A structured approach to preparation and revision"],
          refundPolicy: NO_REFUND_TEXT,
        },
      },
      { id: 5, ...CS_DA_CORE_2028 },
      {
        id: 6, tag: "MOST POPULAR · GATE 2028", title: "GATE CS Core Plus 2028",
        subtitle: "Prof. Ravindrababu Ravula",
        image: "/courses/gate-cs-core-plus-2028-v2.jpg",
        link: "https://voujhg.courses.store/834714?utm_source=other&utm_medium=tutor-course-referral&utm_campaign=course-overview-webapp",
        description: "A comprehensive program designed for serious GATE Computer Science aspirants who want complete GATE preparation along with practical coding skills in DSA, Python and LeetCode problem solving. The course combines conceptual learning, structured preparation, coding practice, and problem-solving to build both exam-oriented and industry-relevant skills.",
        highlights: ["600+ hours of recorded GATE CS lectures", "100+ hours of DSA + Python + LeetCode recorded lectures", "GATE Test Series included in the course"],
        price: "15,000", originalPrice: "0", discount: "0", color: "accent",
        details: {
          overview: "Recorded content will be available.\n\nTest Series is included in the course.\n\nClasses are conducted through recorded lectures with topic-wise structured delivery, interactive doubt-solving sessions, and continuous academic support through discussion forums. Lecture notes are provided after every class to support revision and long-term retention.\n\nThe program is designed to help students develop:\n• Strong conceptual understanding across core Computer Science subjects\n• Practical problem-solving ability using DSA and Python\n• Confidence in solving LeetCode problems\n• Accuracy, speed, and exam temperament\n• A disciplined and organized preparation strategy",
          subjects: ["Engineering Mathematics", "Digital Logic", "Computer Organization & Architecture", "Programming in C", "Data Structures & Algorithms", "Theory of Computation", "Compiler Design", "Operating Systems", "Databases", "Computer Networks", "Python Programming", "LeetCode Problem Solving", "Verbal Aptitude", "Quantitative Aptitude", "Analytical Aptitude", "Spatial Aptitude"],
          features: ["600+ hours of recorded GATE CS lectures", "100+ hours of DSA + Python + LeetCode recorded lectures", "Recorded topic-wise structured lectures", "Weekly tests, quizzes, and DPPs", "GATE Test Series included in the course", "Weekly live problem-solving sessions", "GATE PYQs with detailed explanations", "10,000+ practice questions", "140+ tests including topic, subject, multi-subject, and grand tests", "High-quality curated assignments", "Compact revision modules", "Student discussion forum for continuous support", "Lecture notes after every class", "Job Assistanceship based on mock test performance"],
          whoIsFor: ["Students preparing for GATE CS 2028", "Aspirants who want both GATE preparation and coding skills", "College students balancing academics, placements, and GATE preparation", "Working professionals looking for structured preparation", "Students preparing for coding interviews and product-based companies"],
          outcome: ["Strong conceptual clarity across GATE CS subjects", "Solid foundation in Data Structures & Algorithms", "Practical coding experience using Python", "Confidence in solving LeetCode problems", "Familiarity with GATE exam patterns and coding interviews", "A structured and consistent preparation approach"],
          refundPolicy: NO_REFUND_TEXT,
        },
      },
      {
        id: 7, tag: "GATE 2029", title: "GATE CS Core 2029",
        subtitle: "Prof. Ravindrababu Ravula",
        image: "/courses/gate-cs-core-2029-v2.jpg",
        link: "https://voujhg.courses.store/834716?utm_source=other&utm_medium=tutor-course-referral&utm_campaign=course-overview-webapp",
        description: "A comprehensive program designed for serious GATE Computer Science 2029 aspirants who want structured, consistent, and result-oriented preparation. The course focuses on complete syllabus coverage through conceptual learning, regular practice, problem-solving, and exam-oriented guidance.",
        highlights: ["600+ hours of recorded lectures", "10,000+ practice questions", "GATE Test Series included in the course"],
        price: "15,000", originalPrice: "0", discount: "0", color: "dark",
        details: {
          overview: "Recorded content will be available.\n\nGATE Test Series is included in the course.\n\nClasses are conducted through recorded lectures with topic-wise structured delivery, interactive doubt-solving sessions, and continuous academic support through discussion forums. Lecture notes are provided after every class to support revision and long-term retention.",
          subjects: ["Engineering Mathematics", "Digital Logic", "Computer Organization & Architecture", "Programming in C", "Data Structures & Algorithms", "Theory of Computation", "Compiler Design", "Operating Systems", "Databases", "Computer Networks", "Verbal Aptitude", "Quantitative Aptitude", "Analytical Aptitude", "Spatial Aptitude"],
          csSyllabus: [
            { subject: "Engineering Mathematics", topics: "Discrete Mathematics. Linear Algebra. Calculus. Probability and Statistics." },
            { subject: "Digital Logic", topics: "Boolean Algebra. Combinational and Sequential Circuits. Logic Minimization. Number Systems and Computer Arithmetic." },
            { subject: "Computer Organization & Architecture", topics: "Machine Instructions and Addressing Modes. ALU, Datapath and Control Unit. Instruction Pipelining and Pipeline Hazards. Memory Hierarchy. I/O Organization." },
            { subject: "Programming and Data Structures", topics: "Programming in C. Recursion. Arrays, Stacks and Queues. Linked Lists. Trees, Binary Search Trees and Heaps. Graphs." },
            { subject: "Algorithms", topics: "Searching, Sorting and Hashing. Time and Space Complexity. Greedy Algorithms. Dynamic Programming. Divide and Conquer. Graph Algorithms. Minimum Spanning Trees and Shortest Paths." },
            { subject: "Theory of Computation", topics: "Regular Expressions and Finite Automata. Context-Free Grammars and Pushdown Automata. Regular and Context-Free Languages. Pumping Lemma. Turing Machines and Undecidability." },
            { subject: "Compiler Design", topics: "Lexical Analysis. Parsing. Syntax-Directed Translation. Runtime Environments. Intermediate Code Generation. Code Optimization and Data Flow Analysis." },
            { subject: "Operating Systems", topics: "System Calls, Processes and Threads. Inter-Process Communication. Concurrency and Synchronization. Deadlocks. CPU and I/O Scheduling. Memory Management and Virtual Memory. File Systems." },
            { subject: "Databases", topics: "ER Model and Relational Model. Relational Algebra and Tuple Calculus. SQL. Integrity Constraints and Normalization. File Organization and Indexing. B and B+ Trees. Transactions and Concurrency Control." },
            { subject: "Computer Networks", topics: "OSI and TCP/IP Models. Network Switching and Framing. Error Detection and Medium Access Control. Ethernet and Routing Protocols. IP Addressing, IPv4 and CIDR. ARP, DHCP, ICMP and NAT. TCP, UDP and Congestion Control. DNS, HTTP, FTP, SMTP and Email." },
            { subject: "General Aptitude", topics: "Verbal Aptitude. Quantitative Aptitude. Analytical Aptitude. Spatial Aptitude." },
          ],
          features: ["600+ hours of recorded lectures", "Topic-wise structured recorded lectures", "Weekly tests, quizzes, and DPPs", "GATE Test Series included in the course", "Weekly live problem-solving sessions", "GATE Previous Year Questions (PYQs) with detailed explanations", "10,000+ practice questions", "140+ tests, including topic, subject, multi-subject, and grand tests", "High-quality curated assignments", "Compact revision modules", "Student discussion forum for continuous support", "Lecture notes after every class"],
          whoIsFor: ["Students preparing for GATE CS 2029", "College students balancing academics and GATE preparation", "Students starting their GATE preparation early", "Aspirants seeking comprehensive subject-wise preparation", "Students aiming to improve conceptual clarity and problem-solving skills", "Aspirants looking for a structured and organized preparation strategy"],
          outcome: ["Strong conceptual clarity across all GATE CS subjects", "Improved problem-solving ability", "Familiarity with GATE exam patterns", "Confidence in solving exam-level questions", "Better accuracy, speed, and time management", "A structured approach to preparation and revision"],
          refundPolicy: NO_REFUND_TEXT,
        },
      },
      { id: 8, ...CS_DA_CORE_2029 },
      {
        id: 9, tag: "MOST POPULAR · GATE 2029", title: "GATE CS Core Plus 2029",
        subtitle: "Prof. Ravindrababu Ravula",
        image: "/courses/gate-cs-core-plus-2029-v2.jpg",
        link: "https://voujhg.courses.store/834713?utm_source=other&utm_medium=tutor-course-referral&utm_campaign=course-overview-webapp",
        description: "A comprehensive and enhanced preparation program designed for serious GATE Computer Science 2029 aspirants who want complete syllabus coverage along with extensive practice, evaluation, and exam-oriented preparation.",
        highlights: ["Complete GATE Computer Science syllabus coverage", "Topic-wise, subject-wise, and full-length mock tests", "GATE Test Series included in the course"],
        price: "20,000", originalPrice: "0", discount: "0", color: "accent",
        details: {
          overview: "The course focuses on developing strong conceptual foundations, improving problem-solving abilities, and building the confidence required to tackle GATE-level questions through a structured and consistent learning approach.\n\nRecorded content will be available.\n\nGATE Test Series is included in the course.\n\nClasses are conducted through recorded lectures with topic-wise structured delivery, interactive doubt-solving sessions, and continuous academic support through discussion forums. Lecture notes are provided after every class to support revision and long-term retention.\n\nComplete GATE Computer Science syllabus coverage.",
          subjects: ["Engineering Mathematics", "Digital Logic", "Computer Organization & Architecture", "Programming in C", "Data Structures & Algorithms", "Theory of Computation", "Compiler Design", "Operating Systems", "Databases", "Computer Networks", "Verbal Aptitude", "Quantitative Aptitude", "Analytical Aptitude", "Spatial Aptitude"],
          features: ["Topic-wise structured recorded lectures", "Complete GATE Computer Science syllabus coverage", "Weekly tests, quizzes, and DPPs", "GATE Test Series included in the course", "Weekly live problem-solving sessions", "GATE Previous Year Questions (PYQs) with detailed explanations", "Extensive practice questions", "Topic-wise, subject-wise, and full-length mock tests", "High-quality curated assignments", "Compact revision modules", "Student discussion forum for continuous support", "Lecture notes after every class"],
          whoIsFor: ["Students preparing for GATE CS 2029", "College students balancing academics and GATE preparation", "Students starting their GATE preparation early", "Aspirants seeking comprehensive subject-wise preparation", "Students aiming to strengthen conceptual clarity and problem-solving skills", "Aspirants looking for structured preparation with regular evaluation"],
          outcome: ["Strong conceptual clarity across all GATE CS subjects", "Improved analytical and problem-solving abilities", "Familiarity with GATE exam patterns", "Confidence in solving exam-level questions", "Better accuracy, speed, and time management", "A systematic approach to preparation, practice, and revision"],
          refundPolicy: NO_REFUND_TEXT,
        },
      },
      {
        id: 16, tag: "GATE 2030", title: "GATE CS Core 2030",
        subtitle: "Prof. Ravindrababu Ravula",
        image: "/courses/gate-cs-core-2030-v2.jpg",
        link: "https://voujhg.courses.store/938453?utm_source=other&utm_medium=tutor-course-referral&utm_campaign=course-overview-webapp",
        description: "A comprehensive program designed for serious GATE Computer Science 2030 aspirants who want a structured, consistent, and result-oriented preparation experience. The course focuses on complete syllabus preparation through conceptual learning, regular practice, problem-solving, and exam-oriented guidance.",
        highlights: ["600+ hours of recorded lectures", "10,000+ practice questions", "GATE Test Series included in the course"],
        price: "20,000", originalPrice: "0", discount: "0", color: "dark",
        details: {
          overview: "Recorded content will be available.\n\nGATE Test Series is included in the course.\n\nGATE CS Core 2030 is designed to provide complete syllabus coverage through well-structured lectures, regular practice, and continuous evaluation.\n\nThe program focuses on developing:\n• Strong conceptual understanding\n• Problem-solving ability\n• Familiarity with GATE-level questions\n• Accuracy, speed, and exam temperament\n• A disciplined and organized preparation strategy",
          format: ["Recorded lectures with topic-wise structured delivery", "Live doubt-solving sessions", "Discussion Forum group for continuous discussion and academic support", "Lecture notes provided after every class for revision", "Regular practice and evaluation to strengthen conceptual understanding"],
          subjects: ["Engineering Mathematics", "Digital Logic", "Computer Organization & Architecture", "Programming in C", "Data Structures & Algorithms", "Theory of Computation", "Compiler Design", "Operating Systems", "Databases", "Computer Networks", "Verbal Aptitude", "Quantitative Aptitude", "Analytical Aptitude", "Spatial Aptitude"],
          features: ["600+ hours of recorded lectures", "Topic-wise structured recorded lectures", "Weekly tests, quizzes, and DPPs", "GATE Test Series included in the course", "Weekly live problem-solving sessions", "GATE PYQs with detailed explanations", "10,000+ practice questions", "140+ tests, including topic, subject, multi-subject, and grand tests", "High-quality curated assignments", "Compact revision modules", "Student discussion forum for continuous support", "Lecture notes after every class"],
          whoIsFor: ["Students preparing for GATE CS 2030", "College students balancing academics and GATE preparation", "Working professionals looking for structured preparation", "Aspirants seeking comprehensive subject-wise preparation", "Students aiming to improve conceptual clarity and problem-solving skills", "Aspirants who want a clear and organized study plan"],
          outcome: ["Strong conceptual clarity across all GATE CS subjects", "Improved problem-solving ability", "Familiarity with GATE examination patterns", "Confidence in solving exam-level questions", "Better accuracy, speed, and time management", "A structured approach to preparation and revision"],
          refundPolicy: NO_REFUND_TEXT,
        },
      },
      { id: 17, ...CS_DA_CORE_2030 },
      {
        id: 18, tag: "CORE PLUS · GATE 2030", title: "GATE CS Core Plus 2030",
        subtitle: "Prof. Ravindrababu Ravula",
        image: "/courses/gate-cs-core-plus-2030-v2.jpg",
        link: "https://voujhg.courses.store/938455?utm_source=other&utm_medium=tutor-course-referral&utm_campaign=course-overview-webapp",
        description: "A comprehensive program designed for serious GATE Computer Science 2030 aspirants who want complete GATE preparation along with practical coding skills in Data Structures & Algorithms (DSA), Python, and LeetCode problem-solving.",
        highlights: ["600+ hours of recorded GATE CS lectures", "100+ hours of DSA + Python + LeetCode recorded lectures", "GATE Test Series included in the course"],
        price: "25,000", originalPrice: "0", discount: "0", color: "accent",
        details: {
          overview: "The course combines conceptual learning, structured GATE preparation, coding practice, and problem-solving to build both exam-oriented knowledge and industry-relevant programming skills.\n\nRecorded content will be available.\n\nGATE Test Series is included in the course.\n\nClasses are conducted through recorded lectures with topic-wise structured delivery, interactive doubt-solving sessions, and continuous academic support through discussion forums. Lecture notes are provided after every class to support revision and long-term retention.\n\nThe program is designed to help students develop:\n• Strong conceptual understanding across core Computer Science subjects\n• Practical problem-solving ability using DSA and Python\n• Confidence in solving LeetCode problems\n• Logical thinking and algorithmic problem-solving skills\n• Accuracy, speed, and exam temperament\n• A disciplined and organized preparation strategy",
          subjects: ["Engineering Mathematics", "Digital Logic", "Computer Organization & Architecture", "Programming in C", "Data Structures & Algorithms", "Theory of Computation", "Compiler Design", "Operating Systems", "Databases", "Computer Networks", "Verbal Aptitude", "Quantitative Aptitude", "Analytical Aptitude", "Spatial Aptitude"],
          customSections: [{ title: "Programming and Placement Preparation", items: ["Python Programming", "Data Structures & Algorithms", "LeetCode Problem Solving", "Logical and Analytical Problem-Solving", "Coding Interview Preparation"] }],
          features: ["600+ hours of recorded GATE CS lectures", "100+ hours of DSA + Python + LeetCode recorded lectures", "Recorded topic-wise structured lectures", "Weekly tests, quizzes, and DPPs", "GATE Test Series included in the course", "Weekly live problem-solving sessions", "GATE PYQs with detailed explanations", "10,000+ practice questions", "140+ tests, including topic, subject, multi-subject, and grand tests", "High-quality curated assignments", "Compact revision modules", "Student discussion forum for continuous support", "Lecture notes after every class", "Job assistance based on mock test performance"],
          whoIsFor: ["Students preparing for GATE CS 2030", "Aspirants who want both GATE preparation and practical coding skills", "College students balancing academics, placements, and GATE preparation", "Working professionals looking for structured preparation", "Students preparing for coding interviews and product-based companies", "Aspirants aiming to strengthen their technical and problem-solving skills"],
          outcome: ["Strong conceptual clarity across GATE CS subjects", "A solid foundation in Data Structures & Algorithms", "Practical coding experience using Python", "Improved logical and algorithmic thinking", "Confidence in solving LeetCode problems", "Familiarity with GATE examination patterns", "Better coding and problem-solving abilities for technical interviews", "Improved accuracy, speed, and time management", "A structured and consistent preparation approach for both GATE and placements"],
          refundPolicy: NO_REFUND_TEXT,
        },
      },
    ],
  },
  {
    key: "gateda",
    label: "GATE DA",
    heading: "GATE DA",
    description: "Comprehensive recorded, self-paced programs for GATE Data Analytics aspirants. Structured video lectures you can start anytime and revisit as often as you need.",
    count: 9,
    courses: [
      {
        id: 104, tag: "GATE 2028", title: "GATE DA Core 2028",
        subtitle: "Prof. Ravindrababu Ravula",
        image: "/courses/gate-da-core-2028-v2.jpg",
        link: "https://voujhg.courses.store/834711?utm_source=other&utm_medium=tutor-course-referral&utm_campaign=course-overview-webapp",
        description: "A comprehensive program designed for serious GATE DA aspirants who want a structured, consistent, and well-guided preparation experience.",
        highlights: ["Complete Syllabus Coverage", "GATE PYQs with Detailed Solutions", "GATE Test Series is included in the course"],
        price: "10,000", originalPrice: "0", discount: "0", color: "dark",
        details: {
          overview: "Recorded content will be available.\n\nGATE Test Series is included in the course.\n\nThis course is built to cover the entire GATE Data Science & AI syllabus through a carefully structured learning process.\n\nEach subject is taught with emphasis on:\n• Strong conceptual understanding\n• Clarity in problem-solving\n• Alignment with GATE exam patterns\n\nThe goal is not just coverage, but meaningful learning and steady progress throughout the preparation cycle.\n\nThe learning process is designed to be engaging, consistent, and easy to follow.",
          format: ["Recorded lectures with topic-wise structured delivery", "Interactive doubt-solving sessions", "Continuous academic support via discussion forum", "Lecture notes of every class will be provided after every class."],
          whatYouLearn: ["Clear understanding of core Data Science and AI concepts", "Ability to approach and solve GATE-level problems confidently", "Improved accuracy, speed, and exam temperament", "A well-defined preparation flow from start to finish"],
          daSubjects: ["Verbal Aptitude", "Quantitative Aptitude", "Analytical Aptitude", "Spatial Aptitude", "Probability and Statistics", "Linear Algebra", "Calculus and Optimization", "Programming, Data Structures and Algorithms", "Database Management and Warehousing"],
          features: ["Structured Concept Delivery — Topics are taught in a logical sequence, ensuring continuity and depth of understanding.", "Complete Syllabus Coverage — All subjects are covered comprehensively with a focus on relevance to the GATE examination.", "Practice After Every Lecture — Each session is followed by assignments designed to reinforce concepts and improve application skills.", "GATE PYQs with Detailed Solutions — Previous Year Questions are discussed with complete explanation, helping you understand patterns and expectations.", "High-Quality Practice Sets — Curated questions provide additional exposure and strengthen problem-solving ability.", "Dedicated Doubt Resolution — Doubts are addressed through live sessions and ongoing discussion support.", "Revision Support — Compact and focused revision modules help you revise efficiently closer to the exam."],
          refundPolicy: NO_REFUND_TEXT,
        },
      },
      { id: 105, ...CS_DA_CORE_2028 },
      {
        id: 106, tag: "PREMIUM · GATE 2028", title: "GATE DA 2028 Core Plus",
        subtitle: "Prof. Ravindrababu Ravula",
        image: "/courses/gate-da-core-plus-2028-v2.jpg",
        link: "https://voujhg.courses.store/834708?utm_source=other&utm_medium=tutor-course-referral&utm_campaign=course-overview-webapp",
        description: "A comprehensive program designed for serious GATE DA aspirants who want a structured, consistent, and well-guided preparation experience.",
        highlights: ["Complete Syllabus Coverage", "GATE PYQs with Detailed Solutions", "GATE Test Series is included in the course"],
        price: "15,000", originalPrice: "0", discount: "0", color: "dark",
        details: {
          overview: "Recorded content will be available.\n\nGATE Test Series is included in the course.\n\nThis course is built to cover the entire GATE Data Science & AI syllabus through a carefully structured learning process.\n\nEach subject is taught with emphasis on:\n• Strong conceptual understanding\n• Clarity in problem-solving\n• Alignment with GATE exam patterns\n\nThe goal is not just coverage, but meaningful learning and steady progress throughout the preparation cycle.\n\nThe learning process is designed to be engaging, consistent, and easy to follow.",
          format: ["Recorded lectures with topic-wise structured delivery", "Interactive doubt-solving sessions", "Continuous academic support via discussion forum", "Lecture notes of every class will be provided after every class."],
          whatYouLearn: ["Clear understanding of core Data Science and AI concepts", "Ability to approach and solve GATE-level problems confidently", "Improved accuracy, speed, and exam temperament", "A well-defined preparation flow from start to finish"],
          daSubjects: ["Verbal Aptitude", "Quantitative Aptitude", "Analytical Aptitude", "Spatial Aptitude", "Probability and Statistics", "Linear Algebra", "Calculus and Optimization", "Programming, Data Structures and Algorithms", "Database Management and Warehousing"],
          features: ["Structured Concept Delivery — Topics are taught in a logical sequence, ensuring continuity and depth of understanding.", "Complete Syllabus Coverage — All subjects are covered comprehensively with a focus on relevance to the GATE examination.", "Practice After Every Lecture — Each session is followed by assignments designed to reinforce concepts and improve application skills.", "GATE PYQs with Detailed Solutions — Previous Year Questions are discussed with complete explanation, helping you understand patterns and expectations.", "High-Quality Practice Sets — Curated questions provide additional exposure and strengthen problem-solving ability.", "Dedicated Doubt Resolution — Doubts are addressed through live sessions and ongoing discussion support.", "Revision Support — Compact and focused revision modules help you revise efficiently closer to the exam."],
          refundPolicy: NO_REFUND_TEXT,
        },
      },
      {
        id: 107, tag: "GATE 2029", title: "GATE DA Core 2029",
        subtitle: "Prof. Ravindrababu Ravula",
        image: "/courses/gate-da-core-2029-v2.jpg",
        link: "https://voujhg.courses.store/834710?utm_source=other&utm_medium=tutor-course-referral&utm_campaign=course-overview-webapp",
        description: "A comprehensive preparation program designed for serious GATE Data Science & Artificial Intelligence (DA) 2029 aspirants who want structured, consistent, and result-oriented preparation. The course focuses on building strong mathematical and computational foundations, developing analytical thinking, and mastering the concepts required for GATE DA.",
        highlights: ["Complete GATE DA syllabus coverage", "Full-length GATE mock tests", "GATE Test Series included in the course"],
        price: "15,000", originalPrice: "0", discount: "0", color: "dark",
        details: {
          overview: "The program provides systematic syllabus coverage through conceptual learning, problem-solving, regular practice, and exam-oriented guidance.\n\nRecorded content will be available.\n\nGATE Test Series is included in the course.\n\nClasses are conducted through recorded lectures with topic-wise structured delivery, interactive doubt-solving sessions, and continuous academic support through discussion forums. Lecture notes are provided after every class to support revision and long-term retention.\n\nComplete GATE Data Science & Artificial Intelligence syllabus coverage.",
          daSubjects: ["Probability and Statistics", "Linear Algebra", "Calculus and Optimization", "Programming, Data Structures & Algorithms", "Database Management Systems", "Machine Learning", "Artificial Intelligence", "General Aptitude"],
          features: ["Topic-wise structured recorded lectures", "Complete GATE DA syllabus coverage", "Weekly tests, quizzes, and DPPs", "GATE Test Series included in the course", "Weekly live problem-solving sessions", "GATE Previous Year Questions (PYQs) with detailed explanations", "Extensive practice questions", "Topic-wise and subject-wise tests", "Full-length GATE mock tests", "High-quality curated assignments", "Compact revision modules", "Student discussion forum for continuous support", "Lecture notes after every class"],
          whoIsFor: ["Students preparing for GATE DA 2029", "Computer Science and Engineering students", "Students interested in Data Science and Artificial Intelligence", "College students starting their GATE preparation early", "Aspirants seeking comprehensive subject-wise preparation", "Students aiming to strengthen mathematical, analytical, and programming skills"],
          outcome: ["Strong conceptual clarity across all GATE DA subjects", "Improved mathematical and analytical abilities", "Strong programming and problem-solving skills", "Understanding of Machine Learning and Artificial Intelligence concepts", "Familiarity with GATE DA exam patterns", "Better accuracy, speed, and time management", "A structured approach to preparation, practice, and revision"],
          refundPolicy: NO_REFUND_TEXT,
        },
      },
      { id: 108, ...CS_DA_CORE_2029 },
      {
        id: 109, tag: "PREMIUM · GATE 2029", title: "GATE DA 2029 Core Plus",
        subtitle: "Prof. Ravindrababu Ravula",
        image: "/courses/gate-da-core-plus-2029-v2.jpg",
        link: "https://voujhg.courses.store/834707?utm_source=other&utm_medium=tutor-course-referral&utm_campaign=course-overview-webapp",
        description: "A comprehensive and enhanced preparation program designed for serious GATE Data Science and Artificial Intelligence (DA) 2029 aspirants. The course aims to provide complete syllabus coverage through structured lectures, conceptual learning, extensive practice, problem-solving, and continuous evaluation.",
        highlights: ["Complete Syllabus Coverage", "Java Programming and DSA", "GATE Test Series is included in the course"],
        price: "20,000", originalPrice: "0", discount: "0", color: "dark",
        details: {
          overview: "The program focuses on developing strong mathematical foundations, programming skills, analytical thinking, and problem-solving abilities required to excel in the GATE DA examination.\n\nRecorded content will be available.\n\nGATE Test Series is included in the course.\n\nGATE DA Core Plus is designed to provide comprehensive syllabus coverage through well-structured lectures, regular practice, and continuous evaluation.\n\nThe focus is on building:\n• Strong conceptual understanding across all DA subjects\n• Mathematical and statistical foundations\n• Programming and computational skills\n• Problem-solving and analytical abilities\n• Familiarity with GATE-level questions\n• A disciplined and organized preparation strategy\n\nThe course follows a structured learning flow, helping students progress steadily throughout their preparation.\n\nThe learning experience is designed to be simple to follow and consistent over time.",
          format: ["Recorded lectures with topic-wise structured delivery", "Live doubt-solving sessions", "Discussion Forum group for continuous discussion and academic support", "Lecture notes provided after every lecture for revision", "Regular practice assignments and evaluation", "Additional programming and problem-solving practice"],
          whatYouLearn: ["Probability and Statistics", "Linear Algebra", "Calculus and Optimization", "Programming in Python", "Data Structures and Algorithms", "Database Management and Warehousing", "Machine Learning", "Artificial Intelligence", "Java programming fundamentals", "Data Structures and Algorithms using Java", "Application of concepts through practical problem-solving", "Approaches to solving GATE-level questions", "Techniques to improve accuracy and speed"],
          daSyllabus: [
            { subject: "Probability and Statistics", topics: "Counting. Probability. Conditional Probability. Bayes Theorem. Random Variables. Common Probability Distributions. Descriptive Statistics. Correlation and Regression." },
            { subject: "Linear Algebra", topics: "Vector Spaces. Matrices and Determinants. Systems of Linear Equations. Eigenvalues and Eigenvectors. Matrix Factorization." },
            { subject: "Calculus and Optimization", topics: "Limits and Continuity. Differentiation. Integration. Maxima and Minima. Optimization Techniques." },
            { subject: "Programming, Data Structures and Algorithms", topics: "Programming in Python. Basic Programming Concepts. Recursion. Arrays, Stacks and Queues. Linked Lists. Trees and Graphs. Searching and Sorting. Algorithm Analysis." },
            { subject: "Database Management and Warehousing", topics: "Database Concepts. Relational Model. SQL. Relational Algebra. Functional Dependencies. Normalization. Transactions. Data Warehousing Concepts." },
            { subject: "Machine Learning", topics: "Supervised Learning. Unsupervised Learning. Regression. Classification. Decision Trees. Support Vector Machines. Clustering. Model Evaluation. Bias-Variance Trade-off." },
            { subject: "Artificial Intelligence", topics: "Search Algorithms. Heuristic Search. Knowledge Representation. Reasoning. Basic AI Techniques." },
            { subject: "General Aptitude", topics: "Verbal Aptitude. Quantitative Aptitude. Analytical Aptitude. Spatial Aptitude." },
          ],
          customSections: [{ title: "Additional Programming and Problem-Solving Training", items: ["Java Programming", "Object-Oriented Programming Concepts", "Data Structures and Algorithms using Java", "Coding Practice", "Logical and Analytical Problem-Solving", "Algorithmic Thinking", "Practical Coding Assignments"] }],
          features: ["Structured Concept Delivery — Topics are taught in a logical sequence, ensuring continuity and depth of understanding.", "Complete Syllabus Coverage — All major GATE DA subjects are covered comprehensively, with a focus on the official examination syllabus.", "Practice After Every Lecture — Each session is supported by practice assignments designed to reinforce concepts and improve application skills.", "GATE PYQs with Detailed Solutions — Previous Year Questions are discussed with detailed explanations, helping students understand question patterns and examination expectations.", "High-Quality Practice Sets — Curated questions provide additional exposure and strengthen problem-solving ability.", "Dedicated Doubt Resolution — Doubts are addressed through live sessions and ongoing discussion support.", "Revision Support — Compact and focused revision modules help students revise efficiently closer to the examination.", "Java Programming and DSA — Structured learning of Java programming, Data Structures and Algorithms, with an emphasis on logical thinking, coding practice, and problem-solving.", "Dedicated Problem-Solving Practice — Regular coding exercises and assignments help students improve algorithmic thinking, coding efficiency, and confidence in solving problems of different difficulty levels."],
          outcome: ["Strong conceptual clarity across GATE DA subjects", "Strong mathematical and statistical foundations", "Improved programming and coding skills", "Practical understanding of Java and DSA", "Understanding of Machine Learning and Artificial Intelligence concepts", "Enhanced logical and analytical thinking", "Improved problem-solving ability", "Familiarity with GATE DA examination patterns", "Better accuracy, speed, and time management", "Confidence in approaching and solving exam-level questions", "A structured and consistent preparation approach"],
          refundPolicy: NO_REFUND_TEXT,
        },
      },
      {
        id: 110, tag: "GATE 2030", title: "GATE DA Core 2030",
        subtitle: "Prof. Ravindrababu Ravula",
        image: "/courses/gate-da-core-2030-v2.jpg",
        link: "https://voujhg.courses.store/938454?utm_source=other&utm_medium=tutor-course-referral&utm_campaign=course-overview-webapp",
        description: "A comprehensive program designed for serious GATE Data Science and Artificial Intelligence (DA) 2030 aspirants who want a structured, consistent, and well-guided preparation experience.",
        highlights: ["Complete Syllabus Coverage", "GATE PYQs with Detailed Solutions", "GATE Test Series is included in the course"],
        price: "20,000", originalPrice: "0", discount: "0", color: "dark",
        details: {
          overview: "The course focuses on complete syllabus coverage through conceptual learning, regular practice, problem-solving, and exam-oriented guidance.\n\nRecorded content will be available.\n\nGATE Test Series is included in the course.\n\nGATE DA Core 2030 is designed to cover the entire GATE Data Science & Artificial Intelligence syllabus through a carefully structured learning process.\n\nEach subject is taught with emphasis on:\n• Strong conceptual understanding\n• Clarity in problem-solving\n• Alignment with GATE examination patterns\n• Mathematical and analytical thinking\n• Consistent learning and steady progress\n\nThe goal is not just syllabus coverage, but meaningful learning and steady progress throughout the preparation cycle.\n\nThe learning process is designed to be engaging, consistent, and easy to follow.",
          format: ["Recorded lectures with topic-wise structured delivery", "Interactive doubt-solving sessions", "Continuous academic support through discussion forums", "Lecture notes provided after every class for revision", "Regular practice assignments and evaluation"],
          whatYouLearn: ["Clear understanding of core Data Science and AI concepts", "Ability to approach and solve GATE-level problems confidently", "Strong mathematical and statistical foundations", "Improved programming and analytical skills", "Better accuracy, speed, and exam temperament", "A well-defined preparation flow from start to finish"],
          daSubjects: ["Verbal Aptitude", "Quantitative Aptitude", "Analytical Aptitude", "Spatial Aptitude", "Probability and Statistics", "Linear Algebra", "Calculus and Optimization", "Programming, Data Structures and Algorithms", "Database Management and Warehousing", "Machine Learning", "Artificial Intelligence"],
          features: ["Structured Concept Delivery — Topics are taught in a logical sequence, ensuring continuity and depth of understanding.", "Complete Syllabus Coverage — All GATE DA subjects are covered comprehensively, with a focus on relevance to the GATE examination.", "Practice After Every Lecture — Each session is followed by assignments designed to reinforce concepts and improve application skills.", "GATE PYQs with Detailed Solutions — Previous Year Questions are discussed with detailed explanations, helping students understand question patterns and examination expectations.", "High-Quality Practice Sets — Curated questions provide additional exposure and strengthen problem-solving ability.", "Dedicated Doubt Resolution — Doubts are addressed through live sessions and ongoing discussion support.", "Revision Support — Compact and focused revision modules help students revise efficiently closer to the examination."],
          outcome: ["Strong conceptual clarity across GATE DA subjects", "Improved mathematical and statistical understanding", "Better programming and problem-solving abilities", "Familiarity with GATE DA examination patterns", "Confidence in solving exam-level questions", "Improved accuracy, speed, and time management", "A structured and consistent preparation approach"],
          refundPolicy: NO_REFUND_TEXT,
        },
      },
      { id: 111, ...CS_DA_CORE_2030 },
      {
        id: 112, tag: "CORE PLUS · GATE 2030", title: "GATE DA 2030 Core Plus",
        subtitle: "Prof. Ravindrababu Ravula",
        image: "/courses/gate-da-core-plus-2030-v2.jpg",
        link: "https://voujhg.courses.store/938457?utm_source=other&utm_medium=tutor-course-referral&utm_campaign=course-overview-webapp",
        description: "A comprehensive and enhanced preparation program designed for serious GATE Data Science and Artificial Intelligence (DA) 2030 aspirants who want a structured, consistent, and result-oriented preparation experience.",
        highlights: ["Complete Syllabus Coverage", "GATE PYQs with Detailed Solutions", "GATE Test Series is included in the course"],
        price: "25,000", originalPrice: "0", discount: "0", color: "dark",
        details: {
          overview: "The course focuses on complete syllabus coverage through conceptual learning, regular practice, problem-solving, and exam-oriented guidance.\n\nRecorded content will be available.\n\nGATE Test Series is included in the course.\n\nGATE DA Core Plus 2030 is designed to cover the entire GATE Data Science & Artificial Intelligence syllabus through a carefully structured learning process, supported by regular practice, continuous evaluation, and dedicated academic guidance.\n\nEach subject is taught with emphasis on:\n• Strong conceptual understanding\n• Clarity in problem-solving\n• Mathematical and analytical thinking\n• Alignment with GATE examination patterns\n• Consistent learning and steady progress\n\nThe goal is not just syllabus coverage, but meaningful learning and comprehensive preparation throughout the examination cycle.\n\nThe learning process is designed to be engaging, consistent, and easy to follow.",
          format: ["Recorded lectures with topic-wise structured delivery", "Interactive doubt-solving sessions", "Continuous academic support through discussion forums", "Lecture notes provided after every class for revision", "Regular practice assignments and evaluation"],
          whatYouLearn: ["Clear understanding of core Data Science and AI concepts", "Strong mathematical and statistical foundations", "Ability to approach and solve GATE-level problems confidently", "Improved programming and analytical skills", "Better accuracy, speed, and exam temperament", "A well-defined preparation strategy from start to finish"],
          daSubjects: ["Verbal Aptitude", "Quantitative Aptitude", "Analytical Aptitude", "Spatial Aptitude", "Probability and Statistics", "Linear Algebra", "Calculus and Optimization", "Programming, Data Structures and Algorithms", "Database Management and Warehousing", "Machine Learning", "Artificial Intelligence"],
          features: ["Structured Concept Delivery — Topics are taught in a logical sequence, ensuring continuity and depth of understanding.", "Complete Syllabus Coverage — All GATE DA subjects are covered comprehensively, with a focus on relevance to the GATE examination.", "Practice After Every Lecture — Each session is followed by assignments designed to reinforce concepts and improve application skills.", "GATE PYQs with Detailed Solutions — Previous Year Questions are discussed with detailed explanations, helping students understand question patterns and examination expectations.", "High-Quality Practice Sets — Curated questions provide additional exposure and strengthen problem-solving ability.", "Dedicated Doubt Resolution — Doubts are addressed through live sessions and ongoing discussion support.", "Revision Support — Compact and focused revision modules help students revise efficiently closer to the examination."],
          outcome: ["Strong conceptual clarity across GATE DA subjects", "Improved mathematical and statistical understanding", "Better programming and problem-solving abilities", "Familiarity with GATE DA examination patterns", "Confidence in solving exam-level questions", "Improved accuracy, speed, and time management", "A structured and consistent preparation approach"],
          refundPolicy: NO_REFUND_TEXT,
        },
      },
    ],
  },
  {
    key: "ugcnet",
    label: "UGC NET",
    heading: "UGC NET Courses",
    description: "Structured recorded, self-paced programs for UGC NET Computer Science & Applications with concept clarity and answer writing focus.",
    count: 3,
    courses: [
      {
        id: 13, tag: "DEC 2026", title: "UGC NET Dec 2026",
        subtitle: "Prof Ravindrababu Ravula",
        image: "/courses/ugc net dec 2026.jpg",
        link: "https://voujhg.courses.store/834706?utm_source=other&utm_medium=tutor-course-referral&utm_campaign=course-overview-webapp",
        description: "A structured recorded, self-paced program designed to cover the complete UGC NET syllabus with a focus on concept clarity, answer writing, and exam-oriented preparation.",
        highlights: ["Complete UGC NET Syllabus", "Recorded · Self-Paced", "Concept Clarity Focus"],
        price: "15,999", originalPrice: "25,000", discount: "34", color: "dark",
        details: {
          overview: "This course is designed to provide comprehensive coverage of the UGC NET syllabus through a structured and consistent learning approach. The focus is on building strong conceptual understanding, clarity in theoretical topics, and ability to approach exam-level questions with confidence. The preparation is guided in a way that ensures steady progress and effective revision throughout the course.",
          format: ["Structured recorded video lectures, topic-wise", "Doubt-solving support via the discussion forum", "Discussion Forum for continuous discussion and support"],
          whatYouLearn: ["Core concepts required for UGC NET", "Understanding of important topics and exam patterns", "Techniques for solving objective questions", "Approach to improve accuracy and time management"],
          subjects: ["Paper 1 (General Aptitude)", "Paper 2 (Subject-specific topics)"],
          features: ["Complete Syllabus Coverage — All topics covered in structured, exam-focused manner", "Concept-Based Teaching — Topics explained clearly for proper understanding and retention", "Practice After Every Lecture — Assignments with detailed solutions", "Previous Year Questions (PYQs) — Discussed with explanation and pattern analysis", "Practice Sets — Additional questions to strengthen preparation", "Weekly quizzes and practice tests", "Full-length mock tests", "Compact revision modules for quick review"],
          whatYouGet: ["Complete recorded syllabus coverage", "Weekly tests and practice material", "Full-length mock tests", "PYQ discussion and analysis", "Practice sets with solutions", "Revision modules", "Access to discussion forum"],
          whoIsFor: ["Students preparing for UGC NET", "Aspirants aiming for structured and consistent preparation", "Those looking for concept clarity and exam-focused learning", "Students who want guided preparation with regular evaluation"],
          outcome: ["Clear understanding of all major topics", "Strong conceptual foundation", "Improved accuracy in solving questions", "Familiarity with exam pattern and question types"],

        },
      },
      {
        id: 15, tag: "DEC 2027", title: "UGC NET Dec 2027",
        subtitle: "Prof Ravindrababu Ravula",
        image: "/courses/ugc net dec 2027.jpg",
        link: "https://voujhg.courses.store/842452?utm_source=other&utm_medium=tutor-course-referral&utm_campaign=course-overview-webapp",
        description: "A structured recorded, self-paced program designed to cover the complete UGC NET syllabus with a focus on concept clarity, answer writing, and exam-oriented preparation.",
        highlights: ["Complete UGC NET Syllabus", "Recorded · Self-Paced", "Concept Clarity Focus"],
        price: "26,999", originalPrice: "35,000", discount: "23", color: "dark",
        details: {
          overview: "This course is designed to provide comprehensive coverage of the UGC NET syllabus through a structured and consistent learning approach. The focus is on building strong conceptual understanding, clarity in theoretical topics, and ability to approach exam-level questions with confidence. The preparation is guided in a way that ensures steady progress and effective revision throughout the course.",
          format: ["Structured recorded video lectures, topic-wise", "Doubt-solving support via the discussion forum", "Discussion Forum for continuous discussion and support"],
          whatYouLearn: ["Core concepts required for UGC NET", "Understanding of important topics and exam patterns", "Techniques for solving objective questions", "Approach to improve accuracy and time management"],
          subjects: ["Paper 1 (General Aptitude)", "Paper 2 (Subject-specific topics)"],
          features: ["Complete Syllabus Coverage — All topics covered in structured, exam-focused manner", "Concept-Based Teaching — Topics explained clearly for proper understanding and retention", "Practice After Every Lecture — Assignments with detailed solutions", "Previous Year Questions (PYQs) — Discussed with explanation and pattern analysis", "Practice Sets — Additional questions to strengthen preparation", "Weekly quizzes and practice tests", "Full-length mock tests", "Compact revision modules for quick review"],
          whatYouGet: ["Complete recorded syllabus coverage", "Weekly tests and practice material", "Full-length mock tests", "PYQ discussion and analysis", "Practice sets with solutions", "Revision modules", "Access to discussion forum"],
          whoIsFor: ["Students preparing for UGC NET Dec 2027", "Aspirants aiming for structured and consistent preparation", "Those looking for concept clarity and exam-focused learning", "Students who want guided preparation with regular evaluation"],
          outcome: ["Clear understanding of all major topics", "Strong conceptual foundation", "Improved accuracy in solving questions", "Familiarity with exam pattern and question types"],
        },
      },
      {
        id: 14, tag: "JUNE 2027", title: "UGC NET June 2027",
        subtitle: "Prof Ravindrababu Ravula",
        image: "/courses/ugc net june 2027.jpg",
        link: "https://voujhg.courses.store/834705?utm_source=other&utm_medium=tutor-course-referral&utm_campaign=course-overview-webapp",
        description: "A structured recorded, self-paced program designed to cover the complete UGC NET syllabus with a focus on concept clarity, answer writing, and exam-oriented preparation.",
        highlights: ["Complete UGC NET Syllabus", "Recorded · Self-Paced", "Concept Clarity Focus"],
        price: "20,999", originalPrice: "35,000", discount: "40", color: "dark",
        details: {
          overview: "This course is designed to provide comprehensive coverage of the UGC NET syllabus through a structured and consistent learning approach. The focus is on building strong conceptual understanding, clarity in theoretical topics, and ability to approach exam-level questions with confidence. The preparation is guided in a way that ensures steady progress and effective revision throughout the course.",
          format: ["Structured recorded video lectures, topic-wise", "Doubt-solving support via the discussion forum", "Discussion Forum for continuous discussion and support"],
          whatYouLearn: ["Core concepts required for UGC NET", "Understanding of important topics and exam patterns", "Techniques for solving objective questions", "Approach to improve accuracy and time management"],
          subjects: ["Paper 1 (General Aptitude)", "Paper 2 (Subject-specific topics)"],
          features: ["Complete Syllabus Coverage — All topics covered in structured, exam-focused manner", "Concept-Based Teaching — Topics explained clearly for proper understanding and retention", "Practice After Every Lecture — Assignments with detailed solutions", "Previous Year Questions (PYQs) — Discussed with explanation and pattern analysis", "Practice Sets — Additional questions to strengthen preparation", "Weekly quizzes and practice tests", "Full-length mock tests", "Compact revision modules for quick review"],
          whatYouGet: ["Complete recorded syllabus coverage", "Weekly tests and practice material", "Full-length mock tests", "PYQ discussion and analysis", "Practice sets with solutions", "Revision modules", "Access to discussion forum"],
          whoIsFor: ["Students preparing for UGC NET", "Aspirants aiming for structured and consistent preparation", "Those looking for concept clarity and exam-focused learning", "Students who want guided preparation with regular evaluation"],
          outcome: ["Clear understanding of all major topics", "Strong conceptual foundation", "Improved accuracy in solving questions", "Familiarity with exam pattern and question types"],

        },
      },
    ],
  },
  // {
  //   key: "individual",
  //   label: "Individual Courses",
  //   heading: "Individual Subject Courses",
  //   description: "Deep-dive into specific GATE CS subjects. Master individual topics with focused, exam-oriented lectures and practice.",
  //   count: 2,
  //   courses: [
  //     {
  //       id: 401, tag: "GATE CS · SUBJECT", title: "Theory of Computation (Recorded)",
  //       subtitle: "Prof Ravindrababu Ravula",
  //       image: "/courses/TOC.jpg",
  //       link: "https://voujhg.courses.store/842453?utm_source=other&utm_medium=tutor-course-referral&utm_campaign=course-overview-webapp",
  //       description: "This course covers the core concepts of Theory of Computation required for GATE CSE preparation. It includes finite automata, regular languages, context-free grammars, pushdown automata, Turing machines, computability, decidability, and complexity theory.",
  //       highlights: ["Finite Automata & Regular Languages", "CFG & Pushdown Automata", "Turing Machines & Decidability", "GATE CSE Aligned"],
  //       price: "3,999", originalPrice: "0", discount: "0", color: "dark",
  //       details: {
  //         overview: "This course covers the core concepts of Theory of Computation required for GATE CSE preparation. It includes finite automata, regular languages, context-free grammars, pushdown automata, Turing machines, computability, decidability, and complexity theory. The course is designed to build strong theoretical foundations through concept-based lectures, examples, and practice problems aligned with the GATE syllabus.",
  //         format: ["Topic-wise structured lectures covering the complete TOC syllabus", "Previous Year Questions (PYQs) discussed with detailed explanation", "Concept-based approach with exam-level problem solving", "Practice problems and assignments after each topic"],
  //         whatYouLearn: [
  //           "Regular Languages and Regular Expressions",
  //           "Deterministic and Non-Deterministic Finite Automata (DFA & NFA)",
  //           "Context-Free Grammars (CFG) and Pushdown Automata (PDA)",
  //           "Regular and Context-Free Languages — properties and closure",
  //           "Pumping Lemma for Regular and Context-Free Languages",
  //           "Turing Machines — construction, variants, and computability",
  //           "Decidability and Undecidability",
  //           "Complexity Theory",
  //         ],
  //         subjects: [
  //           "Regular Languages & Finite Automata",
  //           "Context-Free Languages & PDAs",
  //           "Pumping Lemma",
  //           "Turing Machines",
  //           "Decidability & Undecidability",
  //           "Complexity Theory",
  //         ],
  //         features: [
  //           "Complete GATE CS TOC Syllabus Coverage",
  //           "Concept-First Approach — strong intuition before formalism",
  //           "PYQ Discussion — every important previous year question explained",
  //           "Exam-Oriented Practice — problems designed to match GATE difficulty",
  //           "Recorded access — learn at your own pace",
  //         ],
  //         whatYouGet: [
  //           "Complete TOC lecture series (Recorded)",
  //           "Previous Year Questions with detailed solutions",
  //           "Practice problems topic-wise",
  //           "1 Year validity",
  //         ],
  //         whoIsFor: [
  //           "GATE CS aspirants preparing TOC as a standalone subject",
  //           "Students who want concept clarity in Automata Theory",
  //           "Those who find TOC abstract and need structured explanation",
  //           "Aspirants revising TOC before the GATE exam",
  //         ],
  //         outcome: [
  //           "Strong conceptual understanding of all TOC topics",
  //           "Ability to solve GATE-level TOC questions confidently",
  //           "Clear understanding of formal languages and machines",
  //           "Familiarity with decidability arguments and reductions",
  //         ],
  //       },
  //     },
  //     {
  //       id: 402, tag: "GATE CS · SUBJECT", title: "Database Management System (Recorded)",
  //       subtitle: "Prof Ravindrababu Ravula",
  //       image: "/courses/dbms.jpg",
  //       link: "https://voujhg.courses.store/842601?utm_source=other&utm_medium=tutor-course-referral&utm_campaign=course-overview-webapp",
  //       description: "This course provides a complete understanding of Database Management Systems, covering both fundamental and advanced concepts. Topics include the need for DBMS, normalization, relational algebra, SQL, ER modeling, file organization, indexing, transaction management, and concurrency control.",
  //       highlights: ["ER Model & Relational Algebra", "SQL & Normalization", "Transactions & Concurrency", "GATE CSE Aligned"],
  //       price: "3,999", originalPrice: "0", discount: "0", color: "dark",
  //       details: {
  //         overview: "This course provides a complete understanding of Database Management Systems, covering both fundamental and advanced concepts. Topics include the need for DBMS, normalization, relational algebra, SQL, ER modeling, file organization, indexing, transaction management, and concurrency control. The course also includes practice questions and recorded lectures to strengthen conceptual clarity and problem-solving skills.",
  //         format: ["Topic-wise structured lectures covering the complete DBMS syllabus", "Previous Year Questions (PYQs) discussed with detailed explanation", "Concept-based approach with exam-level problem solving", "Practice problems and assignments after each topic"],
  //         whatYouLearn: [
  //           "Need for DBMS and fundamental concepts",
  //           "Entity-Relationship (ER) Model and ER-to-Relational mapping",
  //           "Relational Algebra and SQL",
  //           "Normalization — 1NF, 2NF, 3NF, BCNF",
  //           "File Organization and Indexing (B Trees and B+ Trees)",
  //           "Transaction Management and ACID Properties",
  //           "Concurrency Control",
  //         ],
  //         subjects: [
  //           "ER Model & Relational Model",
  //           "Relational Algebra & SQL",
  //           "Normalization",
  //           "File Organization & Indexing",
  //           "Transaction Management",
  //           "Concurrency Control",
  //         ],
  //         features: [
  //           "Complete GATE CS DBMS Syllabus Coverage",
  //           "Concept-First Approach — intuition and understanding before problem solving",
  //           "PYQ Discussion — all important previous year questions explained",
  //           "Exam-Oriented Practice — questions at GATE difficulty level",
  //           "Recorded access — learn at your own pace",
  //         ],
  //         whatYouGet: [
  //           "Complete DBMS lecture series (Recorded)",
  //           "Previous Year Questions with detailed solutions",
  //           "Practice questions for conceptual clarity",
  //           "1 Year validity",
  //         ],
  //         whoIsFor: [
  //           "GATE CS aspirants preparing DBMS as a standalone subject",
  //           "Students who want to strengthen SQL and Normalization",
  //           "Those who need clarity on Transactions and Concurrency Control",
  //           "Aspirants revising DBMS before the GATE exam",
  //         ],
  //         outcome: [
  //           "Complete understanding of DBMS — fundamentals to advanced",
  //           "Ability to solve GATE-level DBMS questions confidently",
  //           "Clear command over SQL, Normalization, and Transactions",
  //           "Strong grasp of indexing structures and concurrency protocols",
  //         ],
  //       },
  //     },
  //   ],
  // },
];

/* A course without a store link is not shown anywhere on the page. */
const VISIBLE_CATEGORIES = CATEGORIES.map((c) => ({ ...c, courses: c.courses.filter((course) => course.link) }));

/* "All" tab: Featured and Test Series have one card each, so they share the
   first row as two equal cards. Their own tabs still show them separately. */
const ALL_TAB_CATEGORIES = VISIBLE_CATEGORIES
  .filter((c) => c.key !== "testseries")
  .map((c) => c.key === "featured"
    ? { ...c, courses: [...c.courses, ...VISIBLE_CATEGORIES.find((t) => t.key === "testseries").courses] }
    : c);

/* Keep each category's count and the "Courses Offered" stat in sync
   with the actual data — no more hardcoded numbers to forget. */
VISIBLE_CATEGORIES.forEach((c) => { c.count = c.courses.length; });
/* Unique store links (combos are listed in two tabs) + the 4 standalone
   courses: Crack FAANG and 3 Udemy. */
const TOTAL_COURSES = new Set(VISIBLE_CATEGORIES.flatMap((c) => c.courses.map((course) => course.link))).size + 4;

const COURSE_STATS = [
  { value: String(TOTAL_COURSES), label: "Courses Offered", icon: "📚" },
  { value: "24/7", label: "Self-Paced Access", icon: "⏱️" },
  { value: "50K+", label: "Students Enrolled", icon: "🎓" },
  { value: "4.9", label: "Average Rating", icon: "⭐" },
];

/* ── Why Choose Section Data ── */
const WHY_CHOOSE = [
  { num: "01", title: "IISc Alumnus Faculty", desc: "Learn from Prof. RBR — PhD in AI/ML, 18+ years of teaching experience, with deep academic and industry expertise." },
  { num: "02", title: "Proven Track Record", desc: "Our students consistently secure top GATE ranks including AIR 2, AIR 3, AIR 5 — year after year." },
  { num: "03", title: "Structured Curriculum", desc: "Meticulously designed course structure that covers every topic with the right depth and in the optimal sequence." },
  { num: "04", title: "Community & Support", desc: "Join a thriving community of 50K+ students with doubt-clearing sessions, peer discussions, and mentor access." },
];

/* ── Close Icon ── */
const CloseIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

/* ── Detail Section Helper ── */
const DetailSection = ({ title, items, icon = "check" }) => {
  if (!items || items.length === 0) return null;
  return (
    <div className="cp-modal-detail-section">
      <div className="cp-modal-section-label">{title}</div>
      <div className="cp-modal-detail-list">
        {items.map((item, i) => (
          <div className="cp-modal-detail-item" key={i}>
            {icon === "check" ? <CheckIcon /> : <span className="cp-modal-bullet" />}
            <span>{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ── Course Detail Modal ── */
function CourseModal({ course, onClose }) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  if (!course) return null;
  const d = course.details;

  return (
    <div className="cp-modal-overlay" onClick={onClose}>
      <div className="cp-modal" onClick={(e) => e.stopPropagation()}>
        {/* Close button */}
        <button className="cp-modal-close" onClick={onClose}><CloseIcon /></button>

        {/* Banner */}
        {course.image && (
          <div className="cp-modal-banner">
            <img src={`${course.image}?v=3`} alt={course.title} />
          </div>
        )}

        {/* Content */}
        <div className="cp-modal-content">
          {/* Tag */}
          <div className="cp-modal-tag">{course.tag}</div>

          {/* Title & Subtitle */}
          <h2 className="cp-modal-title">{course.title}</h2>
          <p className="cp-modal-subtitle">
            Instructor: <strong>{course.subtitle}</strong>
          </p>

          {/* Price Section — at the top for visibility */}
          <div className="cp-modal-price-section">
            <div className="cp-modal-price-left">
              <div className="cp-modal-price">{course.isFree ? "FREE" : `₹${course.price}`}</div>
              {!course.isFree && course.originalPrice && course.originalPrice !== "0" && (
                <>
                  <div className="cp-modal-original-price">₹{course.originalPrice}</div>
                  <div className="cp-modal-discount">{course.discount}% off</div>
                </>
              )}
            </div>
            {!course.isFree && <div className="cp-modal-gst">+ 18% GST</div>}
          </div>

          {/* CTA — at top. Internal courses route within this app; everything
              else still opens its external store page in a new tab. */}
          {course.internal ? (
            <Link to={course.link} className="cp-modal-enroll" onClick={onClose}>
              View the full program <ArrowIcon />
            </Link>
          ) : (
            <a
              href={course.link}
              target="_blank"
              rel="noopener noreferrer"
              className="cp-modal-enroll"
            >
              Enroll Now <ArrowIcon />
            </a>
          )}

          {/* Description */}
          <p className="cp-modal-desc">{course.description}</p>




          {/* If full details exist, show them */}
          {d ? (
            <>
              {/* Course Overview */}
              <div className="cp-modal-detail-section">
                <div className="cp-modal-section-label">Course Overview</div>
                <p className="cp-modal-desc" style={{ whiteSpace: "pre-line" }}>{d.overview}</p>
              </div>

              {/* Course Format */}
              <DetailSection title="Course Format" items={d.format} />

              {/* What You Will Gain / Learn */}
              <DetailSection title={course.id === "super100" ? "What You Will Gain" : "What You Will Learn"} items={d.whatYouLearn} />

              {/* Academic Coverage heading for super100 */}
              {course.id === "super100" && (
                <div className="cp-modal-detail-section">
                  <div className="cp-modal-section-label">Academic Coverage</div>
                </div>
              )}

              {/* GATE CS Subjects (chip style) */}
              {d.subjects && (
                <div className="cp-modal-detail-section">
                  <div className="cp-modal-section-label">GATE CS Subjects</div>
                  <div className="cp-modal-subjects-grid">
                    {d.subjects.map((s, i) => (
                      <div className="cp-modal-subject-chip" key={i}>{s}</div>
                    ))}
                  </div>
                </div>
              )}

              {/* CS Detailed Syllabus */}
              {d.csSyllabus && (
                <div className="cp-modal-detail-section">
                  <div className="cp-modal-section-label">GATE CS Detailed Syllabus</div>
                  <div className="cp-modal-syllabus">
                    {d.csSyllabus.map((item, i) => (
                      <div className="cp-modal-syllabus-item" key={i}>
                        <h4 className="cp-modal-syllabus-subject">{item.subject}</h4>
                        <p className="cp-modal-syllabus-topics">{item.topics}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Data Science & AI Subjects (chip style) + full syllabus */}
              {d.daSubjects && (
                <div className="cp-modal-detail-section">
                  <div className="cp-modal-section-label">Data Science & AI</div>
                  <div className="cp-modal-subjects-grid">
                    {d.daSubjects.map((s, i) => (
                      <div className="cp-modal-subject-chip" key={i}>{s}</div>
                    ))}
                  </div>
                </div>
              )}

              {/* DA Detailed Syllabus — from daSyllabus for super100, else from syllabus */}
              {d.daSyllabus && (
                <div className="cp-modal-detail-section">
                  <div className="cp-modal-section-label">Data Science & AI — Detailed Syllabus</div>
                  <div className="cp-modal-syllabus">
                    {d.daSyllabus.map((item, i) => (
                      <div className="cp-modal-syllabus-item" key={i}>
                        <h4 className="cp-modal-syllabus-subject">{item.subject}</h4>
                        <p className="cp-modal-syllabus-topics">{item.topics}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* DA Detailed Syllabus (for non-super100 courses) */}
              {d.syllabus && !d.daSyllabus && (
                <div className="cp-modal-detail-section">
                  <div className="cp-modal-section-label">GATE DA Detailed Syllabus</div>
                  <div className="cp-modal-syllabus">
                    {d.syllabus.map((item, i) => (
                      <div className="cp-modal-syllabus-item" key={i}>
                        <h4 className="cp-modal-syllabus-subject">{item.subject}</h4>
                        <p className="cp-modal-syllabus-topics">{item.topics}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Program Structure */}
              {d.programStructure && (
                <div className="cp-modal-detail-section">
                  <div className="cp-modal-section-label">Program Structure</div>
                  <div className="cp-modal-mentorship">
                    {d.programStructure.map((block, i) => (
                      <div className="cp-modal-mentorship-block" key={i}>
                        <h4 className="cp-modal-mentorship-title">{block.title}</h4>
                        {block.items.map((item, j) => (
                          <div className="cp-modal-detail-item" key={j}>
                            <CheckIcon /> <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Program Levels (AI Generalist / Study Abroad) */}
              {d.programLevels && (
                <div className="cp-modal-detail-section">
                  <div className="cp-modal-section-label">Program Structure</div>
                  <div className="cp-modal-mentorship">
                    {d.programLevels.map((level, i) => (
                      <div className="cp-modal-mentorship-block" key={i}>
                        <h4 className="cp-modal-mentorship-title">{level.title}</h4>
                        <p className="cp-modal-desc" style={{ marginBottom: level.tools && level.tools.length ? 8 : 0 }}>{level.desc}</p>
                        {level.tools && level.tools.length > 0 && (
                          <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 6 }}>
                            {level.tools.map((tool, j) => (
                              <span key={j} className="cp-modal-subject-chip" style={{ fontSize: 11, padding: "3px 8px" }}>{tool}</span>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Practical AI & ML Syllabus */}
              {d.aimlSyllabus && (
                <div className="cp-modal-detail-section">
                  <div className="cp-modal-section-label">Practical AI & ML Syllabus</div>
                  <div className="cp-modal-syllabus">
                    {d.aimlSyllabus.map((item, i) => (
                      <div className="cp-modal-syllabus-item" key={i}>
                        <h4 className="cp-modal-syllabus-subject">{item.module}</h4>
                        <p className="cp-modal-syllabus-topics">{item.topics}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* DSA Coverage */}
              {d.dsaCoverage && <DetailSection title={course.id === "super100" ? "DSA with Java + LeetCode — Taught by Syed Peera Saheb" : "DSA Coverage"} items={d.dsaCoverage} />}

              {/* Java Coverage */}
              {d.javaCoverage && <DetailSection title="Java Programming" items={d.javaCoverage} />}

              {/* LeetCode Coverage */}
              {d.leetcodeCoverage && <DetailSection title={course.id === "super100" ? "LeetCode Practice" : "LeetCode Problem Solving"} items={d.leetcodeCoverage} />}

              {/* Mentorship & Guidance */}
              {d.mentorship && (
                <div className="cp-modal-detail-section">
                  <div className="cp-modal-section-label">Mentorship & Guidance</div>
                  <div className="cp-modal-mentorship">
                    {d.mentorship.map((block, i) => (
                      <div className="cp-modal-mentorship-block" key={i}>
                        <h4 className="cp-modal-mentorship-title">{block.title}</h4>
                        {block.items.map((item, j) => (
                          <div className="cp-modal-detail-item" key={j}>
                            <CheckIcon /> <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Custom Sections (for super100) */}
              {d.customSections && d.customSections.map((sec, i) => (
                <div className="cp-modal-detail-section" key={i}>
                  <div className="cp-modal-section-label">{sec.title}</div>
                  {sec.desc && <p className="cp-modal-desc">{sec.desc}</p>}
                  {sec.items && (
                    <div className="cp-modal-detail-list">
                      {sec.items.map((item, j) => (
                        <div className="cp-modal-detail-item" key={j}>
                          <CheckIcon /> <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              {/* Course Features */}
              {d.features && <DetailSection title="Course Features" items={d.features} />}

              {/* What You Get */}
              <DetailSection title="What You Get" items={d.whatYouGet} />

              {/* Who Is This For */}
              <DetailSection title="Who This Course Is For" items={d.whoIsFor} icon="bullet" />

              {/* Learning Outcome */}
              <DetailSection title="Learning Outcome" items={d.outcome} />

              {/* Note / Enrollment */}
              {d.note && (
                <div className="cp-modal-note">
                  <strong>{course.id === "super100" ? "Enrollment:" : "Note:"}</strong> {d.note}
                </div>
              )}

              {/* Refund Policy */}
              {d.refundPolicy && (
                <div className="cp-modal-note">
                  <strong>No Refund Policy:</strong> {d.refundPolicy}
                </div>
              )}
            </>
          ) : (
            /* Fallback: show highlights */
            <>
              <div className="cp-modal-section-label">What's Included</div>
              <div className="cp-modal-detail-list">
                {course.highlights.map((h, i) => (
                  <div className="cp-modal-detail-item" key={i}>
                    <CheckIcon /> <span>{h}</span>
                  </div>
                ))}
              </div>
            </>
          )}

        </div>
      </div>
    </div>
  );
}

export default function CoursesPage() {
  const [scrolled, setScrolled] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedCourse, setSelectedCourse] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const filters = ["All", ...VISIBLE_CATEGORIES.map(c => c.label)];

  const visibleCategories = activeFilter === "All"
    ? ALL_TAB_CATEGORIES
    : VISIBLE_CATEGORIES.filter(c => c.label === activeFilter);

  return (
    <div className="cp-wrapper">
      <div className="cp-body">

        {/* ══════════════════════════════════════════
            HERO SECTION
        ══════════════════════════════════════════ */}
        <section className="cp-hero">
          <div className="cp-hero-bg-text">COURSES</div>

          <div className="cp-hero-inner">
            {/* Left */}
            <div className="cp-hero-left">
              <h1 className="cp-headline">
                Master GATE with<br />
                <em>India's #1</em> CS<br />
                Educator.
              </h1>

              <p className="cp-hero-desc">
                Comprehensive courses designed by Prof. Ravindrababu Ravula — IISc alumnus,
                18+ years of teaching, and mentor to thousands of GATE toppers.
              </p>

              {/* CTA Buttons */}
              <div className="cp-hero-ctas">
                <a href="#courses-grid" className="cp-cta-primary">
                  <PlayIcon /> Explore All Courses
                </a>
              </div>
            </div>

            {/* Right — Image */}
            <div className="cp-hero-right">
              <div className="cp-hero-img-wrap">
                <img
                  src={heroPerson}
                  alt="Prof. Ravindrababu Ravula"
                  style={{ objectFit: "cover", objectPosition: "top center" }}
                />
                <div className="cp-hero-img-overlay">
                  <p className="cp-hero-img-title">World-Class<br />CS Education</p>
                  <div className="cp-hero-stat-box">
                    <div className="cp-big-num">{TOTAL_COURSES}</div>
                    <div className="cp-small-lbl">Courses<br />& Programs</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════
            STATS STRIP
        ══════════════════════════════════════════ */}
        <section className="cp-stats-strip">
          <div className="cp-stats-inner">
            <div className="cp-strip-label">
              <BookIcon />
              <span>courses.ravindrababuravula.in</span>
            </div>
            <div className="cp-stats-grid">
              {COURSE_STATS.map((s) => (
                <div className="cp-stat-item" key={s.label}>
                  <div className="cp-stat-val">{s.value}</div>
                  <div className="cp-stat-lbl">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="cp-divider" />

        {/* ══════════════════════════════════════════
            COURSES — FILTER BAR
        ══════════════════════════════════════════ */}
        <section className="cp-courses-section" id="courses-grid">
          <div className="cp-courses-inner">
            <div className="cp-courses-header">
              <div>
                <p className="cp-sec-label">Our Courses</p>
                <h2 className="cp-panel-h2">Choose Your Path to Success</h2>
              </div>

              {/* Filter pills */}
              <div className="cp-filter-pills">
                {filters.map(f => (
                  <button
                    key={f}
                    className={`cp-filter-pill ${activeFilter === f ? "active" : ""}`}
                    onClick={() => setActiveFilter(f)}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* ══════════════════════════════════════════
              CRACK FAANG — NEW & TRENDING (full-width)
          ══════════════════════════════════════════ */}
          <div className="cp-faang-section">
            {/* Marquee */}
            <div className="cp-faang-marquee">
              <div className="cp-faang-marquee-track">
                {[...Array(3)].map((_, i) => (
                  <span key={i}>{FAANG_COURSE.marqueeText}</span>
                ))}
              </div>
            </div>

            <div className="cp-faang-inner">
              {/* Badge row */}
              <div className="cp-faang-badges">
                <span className="cp-faang-badge-new">🔥 NEW</span>
                <span className="cp-faang-badge-trending">📈 TRENDING</span>
                <span className="cp-faang-badge-tag">{FAANG_COURSE.tag}</span>
              </div>

              <div className="cp-faang-card">
                {/* Left — Image */}
                <div className="cp-faang-img-wrap">
                  <img src={`${FAANG_COURSE.image}?v=1`} alt={FAANG_COURSE.title} />
                  <div className="cp-faang-img-glow" />
                </div>

                {/* Right — Content */}
                <div className="cp-faang-content">
                  <h2 className="cp-faang-title">{FAANG_COURSE.title}</h2>
                  <p className="cp-faang-subtitle">{FAANG_COURSE.subtitle}</p>
                  <p className="cp-faang-desc">{FAANG_COURSE.description}</p>

                  <div className="cp-faang-highlights">
                    {FAANG_COURSE.highlights.map((h, i) => (
                      <div className="cp-faang-highlight" key={i}>
                        <CheckIcon /> <span>{h}</span>
                      </div>
                    ))}
                  </div>

                  <div className="cp-faang-companies">
                    {["Google", "Meta", "Amazon", "Apple", "Netflix"].map((c) => (
                      <span key={c} className="cp-faang-company-chip">{c}</span>
                    ))}
                  </div>

                  <div className="cp-faang-pricing">
                    <span className="cp-faang-original-price">₹45,000</span>
                    <span className="cp-faang-current-price">₹10,000</span>
                    <span className="cp-faang-discount-badge">77.8% OFF</span>
                    <span className="cp-faang-gst">+ 18% GST</span>
                  </div>

                  <div className="cp-faang-actions">
                    <a href={FAANG_COURSE.link} target="_blank" rel="noopener noreferrer" className="cp-faang-enroll-btn">
                      <PlayIcon /> Enroll Now
                    </a>
                    <button className="cp-faang-details-btn" onClick={() => setSelectedCourse(FAANG_COURSE)}>
                      View Details <ArrowIcon />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>


          <div className="cp-courses-inner">
            {/* ── Categorized Course Groups ── */}
            {visibleCategories.map((cat) => (
              <div className={`cp-category-group ${cat.key === "featured" ? "cp-category-featured" : ""}`} key={cat.key}>

                {/* Course cards grid */}
                <div className={`cp-courses-grid ${cat.key === "featured" ? "cp-featured-grid" : ""}`}>
                  {cat.courses.map((course) => (
                    <div
                      key={course.id}
                      className={`cp-course-card ${course.color === "gold" ? "cp-card-gold" : course.color === "accent" ? "cp-card-accent" : ""}`}
                      style={{ position: "relative" }}
                    >
                      {/* Highlighted Badge */}
                      {course.highlighted && (
                        <div style={{
                          position: "absolute", top: 12, right: 12, zIndex: 10,
                          background: "linear-gradient(135deg, #f59e0b, #ef4444)",
                          color: "#fff", fontSize: 11, fontWeight: 700,
                          padding: "4px 10px", borderRadius: 20,
                          letterSpacing: "0.05em", boxShadow: "0 2px 8px rgba(245,158,11,0.5)",
                          display: "flex", alignItems: "center", gap: 4,
                        }}>
                          ⭐ HIGHLIGHTED
                        </div>
                      )}

                      {/* Banner Image */}
                      {course.image && (
                        <div className="cp-card-banner">
                          <img
                            src={`${course.image}?v=3`}
                            alt={course.title}
                            onError={(e) => { e.target.style.display = 'none'; e.target.parentElement.classList.add('cp-card-banner-fallback'); }}
                          />
                        </div>
                      )}


                      {/* Card body */}
                      <div className="cp-card-body">
                        <h3 className="cp-card-title">{course.title}</h3>
                        <p className="cp-card-subtitle">{course.subtitle}</p>
                        <p className="cp-card-desc">{course.description}</p>

                        <div className="cp-card-highlights">
                          {course.highlights.map((h, i) => (
                            <div className="cp-card-highlight" key={i}>
                              <CheckIcon /> <span>{h}</span>
                            </div>
                          ))}
                        </div>

                        <div className="cp-card-price-row">
                          <div className="cp-card-price">{course.isFree ? "FREE" : `₹${course.price}`}</div>
                          {!course.isFree && course.originalPrice && course.originalPrice !== "0" && course.discount !== "0" && (
                            <>
                              <div className="cp-card-original-price">₹{course.originalPrice}</div>
                              <div className="cp-card-discount">{course.discount}% off</div>
                            </>
                          )}
                        </div>
                        {!course.isFree && <div className="cp-card-gst">+ 18% GST</div>}

                        <button
                          className="cp-card-cta"
                          onClick={() => setSelectedCourse(course)}
                        >
                          View Details <ArrowIcon />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          {/* ══════════════════════════════════════════
              PERMUTATION & COMBINATIONS — UDEMY (full-width)
          ══════════════════════════════════════════ */}
          <div className="cp-faang-section cp-pnc-section">
            {/* Marquee */}
            <div className="cp-faang-marquee">
              <div className="cp-faang-marquee-track">
                {[...Array(3)].map((_, i) => (
                  <span key={i}>{PNC_COURSE.marqueeText}</span>
                ))}
              </div>
            </div>

            <div className="cp-faang-inner">
              {/* Badge row */}
              <div className="cp-faang-badges">
                <span className="cp-faang-badge-tag">{PNC_COURSE.tag}</span>
              </div>

              <div className="cp-faang-card">
                {/* Left — Image */}
                <div className="cp-faang-img-wrap">
                  <img src={`${PNC_COURSE.image}?v=1`} alt={PNC_COURSE.title} />
                  <div className="cp-faang-img-glow" />
                </div>

                {/* Right — Content */}
                <div className="cp-faang-content">
                  <h2 className="cp-faang-title">{PNC_COURSE.title}</h2>
                  <p className="cp-faang-subtitle">{PNC_COURSE.subtitle}</p>
                  <p className="cp-faang-desc">{PNC_COURSE.description}</p>

                  <div className="cp-faang-highlights">
                    {PNC_COURSE.highlights.map((h, i) => (
                      <div className="cp-faang-highlight" key={i}>
                        <CheckIcon /> <span>{h}</span>
                      </div>
                    ))}
                  </div>

                  {/* <div className="cp-faang-pricing">
                    <span className="cp-faang-current-price">₹{PNC_COURSE.price}</span>
                  </div> */}

                  <div className="cp-faang-actions">
                    <a href={PNC_COURSE.link} target="_blank" rel="noopener noreferrer" className="cp-faang-enroll-btn">
                      <PlayIcon /> Enroll on Udemy
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ══════════════════════════════════════════
              OPERATING SYSTEMS — UDEMY (full-width)
          ══════════════════════════════════════════ */}
          <div className="cp-faang-section cp-pnc-section">
            {/* Marquee */}
            <div className="cp-faang-marquee">
              <div className="cp-faang-marquee-track">
                {[...Array(3)].map((_, i) => (
                  <span key={i}>{OS_COURSE.marqueeText}</span>
                ))}
              </div>
            </div>

            <div className="cp-faang-inner">
              {/* Badge row */}
              <div className="cp-faang-badges">
                <span className="cp-faang-badge-tag">{OS_COURSE.tag}</span>
              </div>

              <div className="cp-faang-card">
                {/* Left — Image */}
                <div className="cp-faang-img-wrap">
                  <img src={`${OS_COURSE.image}?v=1`} alt={OS_COURSE.title} />
                  <div className="cp-faang-img-glow" />
                </div>

                {/* Right — Content */}
                <div className="cp-faang-content">
                  <h2 className="cp-faang-title">{OS_COURSE.title}</h2>
                  <p className="cp-faang-subtitle">{OS_COURSE.subtitle}</p>
                  <p className="cp-faang-desc">{OS_COURSE.description}</p>

                  <div className="cp-faang-highlights">
                    {OS_COURSE.highlights.map((h, i) => (
                      <div className="cp-faang-highlight" key={i}>
                        <CheckIcon /> <span>{h}</span>
                      </div>
                    ))}
                  </div>

                  {/* <div className="cp-faang-pricing">
                    <span className="cp-faang-current-price">₹{OS_COURSE.price}</span>
                  </div> */}

                  <div className="cp-faang-actions">
                    <a href={OS_COURSE.link} target="_blank" rel="noopener noreferrer" className="cp-faang-enroll-btn">
                      <PlayIcon /> Enroll on Udemy
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ══════════════════════════════════════════
              COMPUTER NETWORKS — UDEMY (full-width)
          ══════════════════════════════════════════ */}
          <div className="cp-faang-section cp-pnc-section">
            {/* Marquee */}
            <div className="cp-faang-marquee">
              <div className="cp-faang-marquee-track">
                {[...Array(3)].map((_, i) => (
                  <span key={i}>{CN_COURSE.marqueeText}</span>
                ))}
              </div>
            </div>

            <div className="cp-faang-inner">
              {/* Badge row */}
              <div className="cp-faang-badges">
                <span className="cp-faang-badge-tag">{CN_COURSE.tag}</span>
              </div>

              <div className="cp-faang-card">
                {/* Left — Image */}
                <div className="cp-faang-img-wrap">
                  <img src={`${CN_COURSE.image}?v=1`} alt={CN_COURSE.title} />
                  <div className="cp-faang-img-glow" />
                </div>

                {/* Right — Content */}
                <div className="cp-faang-content">
                  <h2 className="cp-faang-title">{CN_COURSE.title}</h2>
                  <p className="cp-faang-subtitle">{CN_COURSE.subtitle}</p>
                  <p className="cp-faang-desc">{CN_COURSE.description}</p>

                  <div className="cp-faang-highlights">
                    {CN_COURSE.highlights.map((h, i) => (
                      <div className="cp-faang-highlight" key={i}>
                        <CheckIcon /> <span>{h}</span>
                      </div>
                    ))}
                  </div>

                  {/* <div className="cp-faang-pricing">
                    <span className="cp-faang-current-price">₹{CN_COURSE.price}</span>
                  </div> */}

                  <div className="cp-faang-actions">
                    <a href={CN_COURSE.link} target="_blank" rel="noopener noreferrer" className="cp-faang-enroll-btn">
                      <PlayIcon /> Enroll on Udemy
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="cp-divider" />

        {/* ══════════════════════════════════════════
            WHY CHOOSE US
        ══════════════════════════════════════════ */}
        <section className="cp-why-section">
          <div className="cp-why-inner">
            <div className="cp-why-left">
              <p className="cp-sec-label">Why Choose Us</p>
              <h2 className="cp-panel-h2">Built for Serious<br />GATE Aspirants</h2>
              <p className="cp-panel-p">
                Our courses are not just video lectures — they are complete ecosystems
                designed to transform your GATE preparation journey from confusion to
                clarity, from doubt to confidence.
              </p>

              <blockquote className="cp-highlight-quote">
                "My students don't just clear GATE — they <strong>dominate</strong> it.
                AIR 2, AIR 3, AIR 5 — these ranks speak for themselves."
                <cite>— Prof. Ravindrababu Ravula</cite>
              </blockquote>
            </div>

            <div className="cp-why-right">
              {WHY_CHOOSE.map((item) => (
                <div className="cp-why-card" key={item.num}>
                  <div className="cp-why-num">{item.num}</div>
                  <div className="cp-why-content">
                    <h4 className="cp-why-title">{item.title}</h4>
                    <p className="cp-why-desc">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="cp-divider" />

        {/* ══════════════════════════════════════════
            LEARNING PATH
        ══════════════════════════════════════════ */}
        <section className="cp-path-section">
          <div className="cp-path-inner">
            <p className="cp-sec-label">Learning Path</p>
            <h2 className="cp-panel-h2" style={{ textAlign: "center", marginBottom: 60 }}>
              Your Journey to GATE Success
            </h2>

            <div className="cp-path-timeline">
              {[
                { step: "01", title: "Foundation", desc: "Build strong fundamentals in all core CS subjects with structured video lectures.", period: "Month 1–3" },
                { step: "02", title: "Deep Dive", desc: "Master advanced topics, solve previous year questions, and build problem-solving skills.", period: "Month 4–7" },
                { step: "03", title: "Practice & Test", desc: "Intensive test series, mock exams, and timed practice to build exam temperament.", period: "Month 8–10" },
                { step: "04", title: "Revision & Ace GATE", desc: "Quick revision, formula sheets, last-minute strategies, and confidence building.", period: "Month 11–12" },
              ].map((item, i) => (
                <div className="cp-path-item" key={i}>
                  <div className="cp-path-step">{item.step}</div>
                  <div className="cp-path-line" />
                  <div className="cp-path-content">
                    <span className="cp-path-period">{item.period}</span>
                    <h4 className="cp-path-title">{item.title}</h4>
                    <p className="cp-path-desc">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="cp-divider" />

        {/* ══════════════════════════════════════════
            CTA SECTION
        ══════════════════════════════════════════ */}
        <section className="cp-cta-section">
          <div className="cp-cta-inner">
            <div className="cp-cta-card">
              <Badge label="Start Today" type="gold" />
              <h2 className="cp-cta-title">
                Ready to begin your<br />GATE success story?
              </h2>
              <p className="cp-cta-desc">
                Join 50,000+ students who are already preparing with Prof. RBR's courses.
                Your rank is waiting — take the first step today.
              </p>
              <div className="cp-cta-buttons">
                <a
                  href="#courses-grid"
                  className="cp-cta-btn-primary"
                >
                  Browse All Courses <ArrowIcon />
                </a>
                <a
                  href="https://www.youtube.com/@ravindrababu_ravula"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cp-cta-btn-secondary"
                >
                  Free Lectures on YouTube <ArrowIcon />
                </a>
              </div>

              <div className="cp-cta-trust">
                <div className="cp-cta-trust-item">
                  <StarIcon /> <StarIcon /> <StarIcon /> <StarIcon /> <StarIcon />
                  <span>4.9/5 Average Rating</span>
                </div>
                <div className="cp-cta-trust-divider" />
                <div className="cp-cta-trust-item">
                  <span>Trusted by 50K+ Students</span>
                </div>
              </div>
            </div>
          </div>
        </section>

      </div>

      {/* Scroll hint */}
      <div className="scroll-hint-overlay" style={{ opacity: scrolled ? 0 : 1 }}>
        <div className="scroll-mouse" />
        <span>Scroll to Explore</span>
      </div>

      {/* Course Detail Modal */}
      {selectedCourse && (
        <CourseModal course={selectedCourse} onClose={() => setSelectedCourse(null)} />
      )}
    </div>
  );
}
