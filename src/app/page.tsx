"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import { motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { FileText } from "lucide-react";
import {
  ArrowRight,
  Download,
  Rocket,
  BriefcaseBusiness,
  Code2,
  Users,
  Layers,
  Brain,
  Zap,
  BrainCircuit,
  Database,
  Sparkles,
  BarChart3,
  Wrench,
  ExternalLink, 
} from "lucide-react";

import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa";

const technologies = [
  { name: "Python, SQL", icon: "🐍" },
  { name: "HTML, CSS, TypeScript", icon: "▲" },
  { name: "ML / DL, NLP", icon: "🧠" },
  { name: "LLMs & RAG", icon: "◈" },
  { name: "Next.js", icon: "▲" },
  { name: "LangGraph, TensorFlow, MLOps", icon: "⌘" },
  { name: "Supabase, FastAPI", icon: "⚡" },
  { name: "Data Visualization", icon: "⌘" },
  { name: "Gen AI, AI Agents", icon: "⚡" },
  { name: "More", icon: "+" },
];

const stats = [
  { icon: <Rocket />, number: "8+", label: "Projects" },
  { icon: <BriefcaseBusiness />, number: "2+", label: "Jobs" },
  { icon: <Code2 />, number: "2+", label: "Product (CoreBase, AlbaByte)" },
  { icon: <Users />, number: "1L+", label: "Content Views" },
];
const projects = [
  {
    title: "AlbaByte AI",
    category: "Generative AI",
    description: "Developed AlbaByte, an AI-powered assistant designed for everyone. Built using Next.js, React.js, TypeScript, and Capacitor, with Supabase for backend infrastructure. Integrated multiple LLMs and AI capabilities using LangChain and LangGraph to provide intelligent assistance for learning, coding, research, content generation, and productivity across web and mobile platforms.",
    tech: ["Python","Next.js","TypeScript","Multi-Model Routing","LangChain", "LLMs", "AI Agents"],
    github: "https://github.com/Aadarshshukla18/AlbaByte_AI",
  },
  {
    title: "Movie Entity Extraction",
    category: "NLP",
    description: "An AI-powered Movie Entity Extraction system using LangChain and Mistral LLM to identify and extract structured information from unstructured movie-related text. The system extracts entities such as movie titles, actors, directors, characters, and other relevant information using Large Language Models.",
    tech: ["Python","LLM","Generative AI","Entity Extraction", "LangChain", "Mistral LLM"],
    github: "https://github.com/Aadarshshukla18/movie-entity-extraction-llm",
  },
  {
    title: "AI Resume Screening System",
    category: "Machine Learning",
    description: "An AI-powered Resume Screening System using Python, Sentence-BERT, and XGBoost to automate candidate evaluation and resume matching. The system analyzes resume content, extracts relevant information, evaluates candidate profiles, and ranks applicants based on their relevance to job descriptions.",
    tech: ["Python","Pandas","Machine Learning","Scikit-learn", "Sentence-BERT", "XGBoost", "Streamlit"],
    github: "https://github.com/Aadarshshukla18/AI-Resume-Screening-System",
  },
  {
    title: "Breast Cancer Classification",
    category: "ML & Deep Learning",
    description: "A Machine Learning model to classify breast cancer tumors as benign or malignant using medical diagnostic features. Implemented data preprocessing, exploratory data analysis, feature selection, and classification algorithms to build and evaluate a predictive model.",
    tech: ["Python","Numpy","Pandas","Matplotlib","Seaborn", "Scikit-learn", "Deep Learning"],
    github: "https://github.com/Aadarshshukla18/Breast-Cancer-Classification-Project-using-ML-and-DL",
  },
  {
    title: "Real-Time Face Recognition",
    category: "Computer Vision",
    description: "Developed a Real-Time Face Recognition System using Python and Computer Vision techniques to detect and recognize human faces through a live camera feed. Implemented face detection and recognition functionality to identify individuals in real time using image processing and facial feature analysis.",
    tech: ["Python","NumPy","Face Detection","Machine Learning", "OpenCV","Computer Vision"],
    github: "https://github.com/Aadarshshukla18/Real-Time_Face_Recognition_System",
  },
  {
    title: "Email Spam Detection",
    category: "Machine Learning",
    description: "A Machine Learning-based Email Spam Detection System using Python and NLP techniques to automatically classify emails as spam or legitimate (ham). Implemented text preprocessing, feature extraction, and classification algorithms to identify unwanted emails and improve email filtering accuracy.",
    tech: ["Python","NumPy","Pandas","Matplotlib", "NLP","Scikit-learn","TF-IDF Vectorization", "Machine Learning"],
    github: "https://github.com/Aadarshshukla18/Email-Spam-Detection-with-machine-learning",
  },
];

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

const navItems = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Education", href: "#education" },
  { name: "Contact", href: "#contact" },
];
  return (
    <main className="min-h-screen overflow-hidden bg-[#030914] text-white">

      {/* NAVBAR */}
<nav className="sticky top-0 z-50 px-4 py-4 sm:px-6">
<div className="mx-auto flex max-w-[1500px] items-center justify-between rounded-full border border-white/15 bg-[#080f20]/90 px-5 py-3 shadow-[0_0_30px_rgba(0,0,0,0.25)] backdrop-blur-2xl sm:px-8 sm:py-4 lg:px-10">
    {/* LOGO */}
    <a href="#home" className="flex items-center">
  <span className="text-xl font-bold tracking-tight text-white sm:text-2xl">
    Aadarsh Shukla
  </span>
  <span className="ml-2 h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,1)]" />
</a>

    {/* DESKTOP NAVIGATION */}
    <div className="hidden items-center gap-8 text-[15px] font-medium text-gray-300 lg:flex">
      {navItems.map((item) => (
        <a
          key={item.name}
          href={item.href}
          className="transition duration-300 hover:text-blue-400"
        >
          {item.name}
        </a>
      ))}
    </div>

    {/* RIGHT ACTIONS */}
    <div className="flex items-center gap-2">

      {/* MOBILE RESUME */}
      <a
        href="/resume.pdf"
        download
        className="flex items-center gap-2 rounded-xl border border-blue-400/50 px-3 py-2.5 text-xs font-semibold text-cyan-300 md:hidden"
      >
        <Download size={16} />
        Resume
      </a>

      {/* DESKTOP RESUME */}
      <a
        href="/resume.pdf"
        download
        className="hidden items-center gap-3 rounded-2xl border border-blue-400/60 px-5 py-3 font-semibold shadow-[0_0_20px_rgba(37,99,235,0.2)] transition hover:bg-blue-600/20 md:flex"
      >
        <Download size={18} />
        Download Resume
      </a>

      {/* HAMBURGER */}
      <button
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        aria-label="Toggle navigation menu"
        aria-expanded={isMenuOpen}
        className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-400/40 bg-blue-500/10 text-cyan-300 lg:hidden"
      >
        {isMenuOpen ? <X size={25} /> : <Menu size={25} />}
      </button>

    </div>
  </div>

  {/* MOBILE MENU */}
  {isMenuOpen && (
    <div className="absolute right-5 top-[calc(100%+10px)] z-50 w-64 overflow-hidden rounded-2xl border border-blue-400/30 bg-[#081426]/95 p-3 shadow-[0_0_40px_rgba(37,99,235,0.2)] backdrop-blur-2xl lg:hidden">

      <div className="mb-3 border-b border-white/10 px-3 py-3">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">
          Navigation
        </p>
        <p className="mt-1 text-sm text-gray-400">
          Explore my portfolio
        </p>
      </div>

      <div className="flex flex-col gap-1">
        {navItems.map((item, index) => (
          <a
            key={item.name}
            href={item.href}
            onClick={() => setIsMenuOpen(false)}
            className="flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium text-gray-300 transition hover:bg-blue-500/15 hover:text-cyan-300"
          >
            <span>{item.name}</span>
            <span className="text-xs text-gray-600">
              0{index + 1}
            </span>
          </a>
        ))}
      </div>

    </div>
  )}

</nav>

      {/* HERO SECTION */}
<section
  id="home"
  className="relative mx-auto grid min-h-0 max-w-[1500px] items-center gap-8 px-5 py-5 sm:px-6 sm:py-16 lg:min-h-[720px] lg:grid-cols-[1.3fr_0.6fr] lg:gap-8 lg:px-12 lg:py-8"
>
  {/* BACKGROUND GLOW */}
  <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-blue-600/10 blur-[130px]" />
  <div className="pointer-events-none absolute right-0 top-20 h-96 w-96 rounded-full bg-cyan-500/10 blur-[130px]" />

  {/* LEFT CONTENT */}
  <motion.div
    initial={{ opacity: 0, x: -40 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.8 }}
    className="relative z-10 pb-8 lg:pb-16"
  >
    {/* AVAILABILITY */}
    <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-400/5 px-4 py-2 text-xs font-medium text-emerald-300 sm:mb-7 sm:gap-3 sm:py-2.5 sm:text-sm">
      <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-400" />
      Available for Opportunities
    </div>

    {/* HEADING */}
    <h1 className="text-[42px] font-extrabold leading-[1.12] tracking-tight sm:text-6xl xl:text-[76px]">
      Hi, I'm{" "}
      <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-blue-600 bg-clip-text text-transparent">
        Aadarsh Shukla
      </span>
    </h1>

    {/* DESIGNATION */}
    <h2 className="mt-5 text-lg font-bold leading-snug sm:mt-6 sm:text-2xl md:text-3xl">
      AI/ML Engineer
      <span className="text-blue-500"> | </span>
      Co-Founder & CTO
      <span className="text-blue-400">   @ CoreBase</span>
    </h2>

    {/* TAGLINE */}
    <div className="mt-6 border-l-4 border-blue-500 pl-4 sm:mt-7 sm:pl-5">
      <p className="text-base italic leading-relaxed text-gray-300 sm:text-xl md:text-2xl">
        Building Intelligent AI Solutions & Scalable Products.
      </p>
    </div>

    {/* DESCRIPTION */}
    <p className="mt-5 max-w-3xl text-sm leading-7 text-gray-400 sm:mt-6 sm:text-base sm:leading-8 md:text-lg">
      I build AI-powered applications, intelligent agents,
      machine learning solutions and scalable software
      products that solve real business problems.
    </p>

    {/* BUTTONS AND SOCIAL */}
    <div className="mt-7 flex flex-col items-stretch gap-4 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center">

      {/* PRIMARY BUTTON */}
      <a
        href="#projects"
        className="group flex items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-blue-500 to-blue-700 px-6 py-4 text-sm font-bold shadow-[0_0_30px_rgba(37,99,235,0.4)] transition hover:-translate-y-1 hover:shadow-[0_0_40px_rgba(37,99,235,0.6)] sm:px-7 sm:text-base"
      >
        <Rocket size={19} />
        Explore My Work
        <ArrowRight
          size={19}
          className="transition group-hover:translate-x-1"
        />
      </a>

      {/* RESUME BUTTON */}
      <a
        href="/resume.pdf"
        download
        className="flex items-center justify-center gap-3 rounded-2xl border border-gray-500 px-6 py-4 text-sm font-semibold transition hover:border-blue-400 hover:bg-blue-500/10 sm:text-base"
      >
        <Download size={19} />
        Download Resume
      </a>

      {/* SOCIAL LINKS */}
      <div className="flex items-center justify-center gap-3 sm:justify-start">
        <SocialLink
          href="https://www.linkedin.com/in/aadarsh-shukla-803147370/"
          icon={<FaLinkedin />}
          label="LinkedIn"
        />

        <SocialLink
          href="https://github.com/Aadarshshukla18"
          icon={<FaGithub />}
          label="GitHub"
        />

        <SocialLink
          href="https://www.youtube.com/channel/UCbFoVX02bxUI6_dSBTuM2Jg"
          icon={<FaYoutube />}
          label="YouTube"
        />

        <SocialLink
          href="https://www.instagram.com/thealbabyte/"
          icon={<FaInstagram />}
          label="Instagram"
        />
      </div>
    </div>

    {/* STATS */}
    <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-7 sm:mt-14 sm:grid-cols-4 sm:gap-y-8">
      {stats.map((stat, index) => (
  <div
    key={stat.label}
    className="flex min-w-0 flex-col items-start justify-start"
  >
    {/* ICON + NUMBER */}
    <div className="mb-2 flex items-center gap-3">
      <span className="shrink-0 text-blue-500">
        {stat.icon}
      </span>

      <strong className="text-2xl font-bold text-white sm:text-3xl">
        {stat.number}
      </strong>
    </div>

    {/* LABEL */}
    <span className="text-xs leading-5 text-gray-400 sm:text-sm">
      {stat.label}
    </span>
  </div>
))}
    </div>
  </motion.div> 

        {/* RIGHT PROFILE IMAGE */}
<motion.div
  initial={{ opacity: 0, x: 50 }}
  animate={{ opacity: 1, x: 0 }}
  transition={{ duration: 1, delay: 0.2 }}
  className="relative flex min-h-[390px] items-end justify-center sm:min-h-[500px] lg:min-h-[560px]"
>
  {/* BLUE GLOW */}
  <div className="absolute bottom-8 h-[280px] w-[280px] rounded-full bg-blue-600/40 blur-[90px] sm:h-[380px] sm:w-[380px] lg:h-[420px] lg:w-[420px]" />

  {/* GLASS FRAME */}
  <div className="absolute bottom-8 h-[340px] w-[250px] rotate-[-7deg] rounded-[35px] border border-cyan-400/70 bg-gradient-to-br from-blue-500/40 to-blue-900/20 shadow-[0_0_50px_rgba(37,99,235,0.4)] sm:h-[440px] sm:w-[330px] sm:rounded-[45px] lg:h-[520px] lg:w-[380px]" />

  {/* PROFILE IMAGE CARD */}
  <div className="relative z-10 mx-auto h-[360px] w-full max-w-[270px] overflow-hidden rounded-[30px] border border-cyan-400/20 bg-gradient-to-b from-blue-900/30 to-[#06101f] sm:h-[480px] sm:max-w-[350px] lg:h-[560px] lg:max-w-[440px]">
    <Image
      src="/aadarsh.png"
      alt="Aadarsh Shukla"
      fill
      priority
      sizes="(max-width: 640px) 270px, (max-width: 1024px) 350px, 440px"
      className="object-contain object-bottom"
    />
  </div>
</motion.div>

        {/* BOTTOM LIGHT */}
        <div className="pointer-events-none absolute bottom-0 left-0 h-[2px] w-full bg-gradient-to-r from-transparent via-blue-500 to-transparent shadow-[0_0_20px_5px_rgba(37,99,235,0.3)]" />

      </section>

      {/* TECHNOLOGY BAR */}
<section
  id="tech-stack"
  className="border-b border-white/10 bg-[#06101f]/70 py-10 sm:py-8"
>
  <div className="mx-auto max-w-[1500px] px-5 lg:px-12">

    {/* Heading */}
    <h3 className="mb-6 flex items-center justify-center gap-3 text-lg font-bold sm:text-xl lg:mb-0 lg:justify-start">
      <Code2 className="text-blue-500" size={22} />
      Tech I Work With
    </h3>

    {/* Technology Cards */}
    <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 lg:gap-4">

      {technologies.map((tech) => (
        <div
          key={tech.name}
className={`flex min-h-[65px] items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3 py-3 text-sm font-semibold text-gray-200 transition hover:-translate-y-1 hover:border-blue-500 hover:bg-blue-500/10 sm:gap-3 sm:text-base ${
  tech.name === "+ More"
    ? "col-span-2 mx-auto w-full max-w-[240px] lg:col-span-1 lg:mx-0 lg:max-w-none"
    : ""
}`}        >
          <span className="text-lg text-blue-400 sm:text-xl">
            {tech.icon}
          </span>

          <span className="text-center">
            {tech.name}
          </span>
        </div>
      ))}

    </div>
  </div>
</section>
      {/* ABOUT SECTION */}
<section
  id="about"
  className="mx-auto max-w-8x1 px-6 py-20 lg:px-10"
>
  <div className="grid items-center gap-14 lg:grid-cols-2">

    {/* LEFT CONTENT */}
    <div>
      <SectionHeading title="About Me" />

      <p className="mt-8 text-lg leading-8 text-gray-300">
  I'm Aadarsh Shukla, an AI/ML Engineer and Co-Founder at
  CoreBase, former Data Scientist
  at High Technologies Solutions, I have professional experience in Data Science
  and building AI-powered applications and scalable software
  products.
</p>

<p className="mt-5 text-lg leading-8 text-gray-400">
  My technical interests include Machine Learning, Deep Learning,
  NLP, Large Language Models, RAG systems and AI Agents.
  I enjoy turning complex AI concepts into practical solutions
  that solve real-world business problems.
</p>

      <a
        href="#projects"
        className="mt-8 inline-flex items-center gap-3 rounded-xl bg-blue-600 px-6 py-3 font-semibold transition hover:bg-blue-700"
      >
        Explore My Projects
        <ArrowRight size={18} />
      </a>
    </div>

    {/* RIGHT CARDS */}
    <div className="grid gap-5 sm:grid-cols-2">

      <div className="rounded-3xl border border-blue-500/20 bg-blue-500/5 p-7 transition hover:-translate-y-2 hover:border-blue-500/50">
        <Brain className="mb-5 text-blue-400" size={35} />
        <h3 className="text-xl font-bold">
          AI & Machine Learning
        </h3>
        <p className="mt-3 leading-7 text-gray-400">
          Engineering intelligent solutions using Machine Learning, Deep Learning, neural networks, and modern AI technologies.
        </p>
      </div>

      <div className="rounded-3xl border border-blue-500/20 bg-blue-500/5 p-7 transition hover:-translate-y-2 hover:border-blue-500/50">
        <Rocket className="mb-5 text-blue-400" size={35} />
        <h3 className="text-xl font-bold">
          Product Development
        </h3>
        <p className="mt-3 leading-7 text-gray-400">
          Building end-to-end software products, transforming ideas into scalable applications with a focus on functionality and user experience. 
        </p>
      </div>

      <div className="rounded-3xl border border-blue-500/20 bg-blue-500/5 p-7 transition hover:-translate-y-2 hover:border-blue-500/50">
        <Code2 className="mb-5 text-blue-400" size={35} />
        <h3 className="text-xl font-bold">
          Data Scientist
        </h3>
        <p className="mt-3 leading-7 text-gray-400">
           Professional experience in data analysis, statistical
    modeling, machine learning, predictive analytics
    and extracting actionable insights from data.
        </p>
      </div>

      <div className="rounded-3xl border border-blue-500/20 bg-blue-500/5 p-7 transition hover:-translate-y-2 hover:border-blue-500/50">
        <Users className="mb-5 text-blue-400" size={35} />
        <h3 className="text-xl font-bold">
          Tech Content Creator
        </h3>
        <p className="mt-3 leading-7 text-gray-400">
          Simplifying complex concepts in AI, Machine Learning, and programming through practical tutorials and educational content.
        </p>
      </div>

    </div>
  </div>
</section>

{/* TECHNICAL SKILLS SECTION */}
<section
  id="skills"
  className="mx-auto max-w-8xl px-6 py-24 lg:px-12"
>
  <div className="mb-14 text-center">
    <p className="text-sm font-semibold uppercase tracking-[4px] text-blue-400">
      My Expertise
    </p>

    <h2 className="mt-4 text-4xl font-extrabold md:text-5xl">
      Technical{" "}
      <span className="bg-gradient-to-r from-cyan-400 to-blue-600 bg-clip-text text-transparent">
        Skills
      </span>
    </h2>

    <p className="mx-auto mt-5 max-w-2xl leading-7 text-gray-400">
      Technologies and tools I use to build intelligent applications,
      machine learning solutions and scalable software products.
    </p>
  </div>

  <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

    <SkillCard
      icon={<Code2 size={30} />}
      title="Programming"
      description="Writing clean, efficient code and working with data structures, databases, and modern programming technologies."
      skills={["Python", "SQL","TypeScript"]}
    />

    <SkillCard
  icon={<Brain size={30} />}
  title="Machine Learning"
  description="Building predictive models using supervised and unsupervised learning, feature engineering, and model optimization."
  skills={["Scikit-learn", "XGBoost", "Feature Engineering", "Model Evaluation"]}
/>

    <SkillCard
      icon={<Database size={30} />}
      title="Deep Learning"
      description="Developing neural network architectures for complex learning tasks, including computer vision and deep learning applications."
      skills={["TensorFlow", "PyTorch", "CNN", "Neural Networks"]}
    />

    <SkillCard
      icon={<Sparkles size={30} />}
      title="Generative AI"
      description="Building intelligent AI applications using LLMs, RAG pipelines, LangChain, LangGraph, and autonomous AI agents."
      skills={["LLMs", "RAG", "LangChain", "LangGraph", "AI Agents"]}
    />

    <SkillCard
      icon={<BarChart3 size={30} />}
      title="Data Analytics"
      description="Transforming raw data into actionable insights through data analysis, visualization, reporting, and business intelligence."
      skills={["Pandas", "NumPy", "Power BI", "Excel", "Matplotlib"]}
    />

    <SkillCard
      icon={<Wrench size={30} />}
      title="Development & Tools"
      description="Developing and deploying scalable applications using modern frameworks, APIs, databases, and cloud technologies."
      skills={["Next.js", "Supabase", "FastAPI", "Git", "GitHub"]}
    />

  </div>
</section>


      {/* PROJECTS SECTION */}
<section id="projects" className="relative py-24 px-6">
  <div className="max-w-8xl mx-auto">

    <SectionHeading
      eyebrow="MY WORK"
      title="Featured Projects"
      description="Explore my work across Artificial Intelligence, Machine Learning and Generative AI."
    />

    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-14">

      {projects.map((project, index) => (
        <motion.div
          key={project.title}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-cyan-400/40 hover:bg-white/[0.06]"
        >

          <div className="flex items-center justify-between mb-6">
            <span className="text-xs text-cyan-400">
              {project.category}
            </span>

            <FaGithub className="w-5 h-5 text-gray-400 group-hover:text-cyan-400" />
          </div>

          <h3 className="text-xl font-semibold text-white mb-3">
            {project.title}
          </h3>

          <p className="text-sm leading-7 text-gray-400 min-h-[100px]">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-2 mt-5 mb-7">
            {project.tech.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-gray-300"
              >
                {tech}
              </span>
            ))}
          </div>

          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-cyan-400 hover:text-white"
          >
            View on GitHub
            <ExternalLink className="w-4 h-4" />
          </a>

        </motion.div>
      ))}

    </div>
  </div>
</section>

      {/* EXPERIENCE */}
      <section
        id="experience"
        className="mx-auto max-w-8x2 px-6 py-24"
      >
        <SectionHeading title="Experience" />

        <div className="mt-10 space-y-6">

          <ExperienceCard
            title="Co-Founder | AI/ML Engineer"
            company="CoreBase Software Solutions LLP"
            duration="April 2026 – Present"
            description="Architected and developed a SaaS-based Business Operating System with integrated CRM capabilities.

Developed CoreX AI, an AI-powered assistant capable of interacting with CRM data and executing business workflows.

Implemented AI Agent workflows using LangChain and LangGraph.

Integrated Google Gemini LLM APIs for intelligent conversational interactions.

Designed multi-tenant application architecture and database integrations using Supabase.

Built full-stack product features using Next.js, TypeScript and modern backend technologies.

Worked on AI-powered lead management, intelligent search and workflow automation."
          />

          <ExperienceCard
            title="Data Scientist with Gen AI"
            company="High Technologies Solutions"
            duration="Feb 2026 – Aug 2026"
            description="Performed Exploratory Data Analysis (EDA) and data preprocessing on structured datasets using Python, Pandas and NumPy.

Developed and evaluated Machine Learning models using Scikit-learn for predictive analytics and data-driven decision-making.

Applied feature engineering, data cleaning and statistical techniques to improve data quality and model performance.

Utilized SQL to extract, manipulate and analyze datasets for business insights.

Created interactive dashboards and reports using Power BI and Excel to communicate analytical findings."
          />

          <ExperienceCard
            title="Data Science Intern"
            company="Oasis Infobyte"
            duration="Dec 2025 – Jan 2026"
            description="Worked on real-world Data Science assignments involving data preprocessing, analysis and visualization.

Utilized Python libraries including Pandas, NumPy, Matplotlib and Seaborn for data manipulation and analysis.

Implemented Machine Learning algorithms using Scikit-learn for predictive modeling.

Conducted Exploratory Data Analysis (EDA) to discover meaningful patterns and relationships in datasets."
          />

          <ExperienceCard
            title="Data Science Intern"
            company="Cognifyz Technologies"
            duration="Nov 2025 – Dec 2025"
            description="Implemented data cleaning, preprocessing and feature engineering using Python, Pandas and NumPy.

Developed Machine Learning models using Scikit-learn for predictive analytics and classification tasks.

Applied data visualization techniques using Matplotlib and Seaborn to communicate analytical findings.

Evaluated model performance using appropriate statistical and machine learning evaluation metrics.

Completed practical data science tasks involving data analysis, visualization and model development."
          />

        </div>
      </section>

      {/* EDUCATION */}
<section
  id="education"
  className="mx-auto max-w-7x2 px-6 py-24"
>
  <SectionHeading title="Education" />

  <div className="mt-10 grid gap-6 md:grid-cols-2">

    {/* MCA */}
    <ExperienceCard
      title="MCA – Artificial Intelligence & Machine Learning"
      company="Manipal University Jaipur"
      duration="Pursuing"
      description="Pursuing MCA in Artificial Intelligence & Machine Learning with a strong focus on Python, Machine Learning, Deep Learning, Data Science, and AI technologies. Passionate about building intelligent systems, solving real-world problems, and continuously improving skills in software development and modern AI tools."
    />

    {/* B.Sc */}
    <ExperienceCard
      title="B.Sc – Bachelor of Science"
      company="Dr. Ram Manohar Lohia Avadh University"
      duration="2023 – 2026"
      description="Completed graduation in Biology from Dr. Ram Manohar Lohia Avadh University. Alongside academics, independently learned data analytics and data science through structured courses, projects, and continuous practice. Experience includes data cleaning, EDA, dashboard creation, and building basic ML models."
    />

    {/* 12th */}
    <ExperienceCard
      title="Intermediate – Class 12th (PCB)"
      company="Saraswati Vidya Mandir Inter College, Akbarpur"
      duration="2022"
      description="Completed Intermediate education with Physics, Chemistry, and Biology (PCB). Developed a strong foundation in scientific concepts, analytical thinking, and problem-solving."
    />

    {/* 10th */}
    <ExperienceCard
      title="High School – Class 10th"
      company="Saraswati Vidya Mandir Inter College, Akbarpur"
      duration="2020"
      description="Completed secondary education, building a strong academic foundation across core subjects and developing discipline, curiosity, and learning skills."
    />

  </div>
</section>

      {/* CONTACT */}
      <section
        id="contact"
        className="mx-auto max-w-7xl px-6 py-24"
      >
        <div className="rounded-[35px] border border-blue-500/30 bg-gradient-to-br from-blue-900/30 to-[#06101f] p-10 text-center md:p-16">

          <h2 className="text-4xl font-bold md:text-5xl">
            Let's Build Something
            <span className="block text-blue-400">
              Amazing Together.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-gray-400">
            Have a project, opportunity or collaboration in mind?
            Let's connect and build something meaningful.
          </p>

          <a
            href="https://www.linkedin.com/in/aadarsh-shukla-803147370/"
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex items-center gap-3 rounded-xl bg-blue-600 px-8 py-4 font-bold transition hover:bg-blue-700"
          >
            Let's Connect
            <ArrowRight size={19} />
          </a>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 py-8 text-center text-sm text-gray-500">
        © 2026 Aadarsh Shukla. All Rights Reserved.
      </footer>

    </main>
  );
}

/* SOCIAL LINK */
function SocialLink({
  href,
  icon,
  label,
}: {
  href: string;
  icon: ReactNode;
  label: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      title={label}
      className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-xl transition hover:-translate-y-1 hover:border-blue-400 hover:bg-blue-500/20 hover:text-blue-400"
    >
      {icon}
    </a>
  );
}

/* SECTION HEADING */
function SectionHeading({
  title,
  eyebrow,
  description,
}: {
  title: string;
  eyebrow?: string;
  description?: string;
}) {
  return (
    <h2 className="text-4xl font-extrabold md:text-5xl">
      {title}
      <span className="text-blue-500">.</span>
    </h2>
  );
}

/* PROJECT CARD */
function ProjectCard({
  icon,
  title,
  description,
  tech,
}: {
  icon: ReactNode;
  title: string;
  description: string;
  tech: string;
}) {
  return (
    <div className="group rounded-3xl border border-white/10 bg-white/[0.03] p-7 transition duration-300 hover:-translate-y-2 hover:border-blue-500/50 hover:bg-blue-500/[0.05]">

      <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/15 text-blue-400">
        {icon}
      </div>

      <h3 className="text-xl font-bold">
        {title}
      </h3>

      <p className="mt-4 leading-7 text-gray-400">
        {description}
      </p>

      <p className="mt-6 text-sm font-semibold text-blue-400">
        {tech}
      </p>

    </div>
  );
}

/* EXPERIENCE CARD */
function ExperienceCard({
  title,
  company,
  duration,
  description,
}: {
  title: string;
  company: string;
  duration: string;
  description: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-7 transition hover:border-blue-500/40">

      <div className="flex flex-wrap items-center justify-between gap-3">

        <h3 className="text-xl font-bold">
          {title}
        </h3>

        <span className="rounded-full bg-blue-500/10 px-4 py-2 text-sm text-blue-400">
          {duration}
        </span>

      </div>

      <p className="mt-2 font-semibold text-gray-300">
        {company}
      </p>

      <p className="mt-4 leading-7 text-gray-400">
        {description}
      </p>

    </div>
  );
}

/* SKILL CARD */
function SkillCard({
  icon,
  title,
  description,
  skills,
}: {
  icon: ReactNode;
  title: string;
  description: string;
  skills: string[];
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5 }}
      className="group rounded-3xl border border-blue-500/20 bg-[#071326]/80 p-7 transition duration-300 hover:-translate-y-2 hover:border-blue-400/60 hover:bg-blue-500/5 hover:shadow-[0_0_35px_rgba(37,99,235,0.12)]"
    >
      <div className="mb-6 inline-flex rounded-2xl border border-blue-500/20 bg-blue-500/10 p-4 text-blue-400 transition group-hover:bg-blue-500 group-hover:text-white">
        {icon}
      </div>

      <h3 className="text-xl font-bold text-white">
        {title}
      </h3>

      <p className="mt-3 min-h-12 text-sm leading-6 text-gray-400">
        {description}
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        {skills.map((skill) => (
          <span
            key={skill}
            className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs font-medium text-gray-300 transition hover:border-blue-400/50 hover:text-blue-300"
          >
            {skill}
          </span>
        ))}
      </div>
    </motion.div>
  );
}