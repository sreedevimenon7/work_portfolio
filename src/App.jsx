import React, { useState } from 'react'
import {
  Sparkles,
  ArrowRight,
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  ShieldCheck,
  Briefcase,
  Award,
  GraduationCap,
  Cpu,
  CheckCircle2,
  Printer,
  ChevronRight,
} from 'lucide-react'
import {
  profile,
  heroStats,
  prototypeCategories,
  prototypes,
  experienceDomains,
  experiences,
  skillGroups,
  education,
  certifications,
} from './data/portfolioData'
import PrototypeVisual from './components/PrototypeVisual'
import PrototypeModal from './components/PrototypeModal'

const accentClasses = {
  indigo: 'border-indigo-500/25 bg-indigo-500/10 text-indigo-300',
  emerald: 'border-emerald-500/25 bg-emerald-500/10 text-emerald-300',
  cyan: 'border-cyan-500/25 bg-cyan-500/10 text-cyan-300',
  violet: 'border-violet-500/25 bg-violet-500/10 text-violet-300',
}

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedDomain, setSelectedDomain] = useState('All Domains')
  const [activePrototype, setActivePrototype] = useState(null)

  const filteredPrototypes =
    selectedCategory === 'All'
      ? prototypes
      : prototypes.filter((p) => p.category === selectedCategory)

  const filteredExperiences =
    selectedDomain === 'All Domains'
      ? experiences
      : experiences.filter((e) => e.domain === selectedDomain)

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 bg-grid-pattern relative overflow-x-hidden">
      {/* Ambient top glow */}
      <div
        className="pointer-events-none fixed inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl"
        aria-hidden="true"
      >
        <div className="relative left-1/2 -translate-x-1/2 aspect-[1155/678] w-[72rem] bg-gradient-to-tr from-indigo-600/25 via-cyan-500/15 to-emerald-500/20 opacity-70" />
      </div>

      {/* Sticky Navigation */}
      <nav className="sticky top-0 z-40 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-2.5 group">
            <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center font-bold text-sm text-white shadow-lg shadow-indigo-500/20">
              {profile.shortName}
            </span>
            <span className="font-semibold text-white tracking-tight group-hover:text-indigo-300 transition-colors">
              {profile.name}
            </span>
          </a>

          <div className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-300">
            <a href="#prototypes" className="hover:text-white transition-colors">
              AI Prototypes
            </a>
            <a href="#experience" className="hover:text-white transition-colors">
              Experience
            </a>
            <a href="#capabilities" className="hover:text-white transition-colors">
              Capabilities
            </a>
            <a href="#contact" className="hover:text-white transition-colors">
              Contact
            </a>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => window.print()}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-700 bg-slate-900/80 text-xs font-medium text-slate-300 hover:text-white hover:border-slate-600 transition-colors cursor-pointer"
              title="Print or Save as PDF"
            >
              <Printer className="w-3.5 h-3.5" />
              Print / PDF
            </button>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-indigo-500 hover:bg-indigo-400 text-xs sm:text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all"
            >
              Let&apos;s Connect
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header id="top" className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-8 sm:pt-10 sm:pb-10">
        <div className="max-w-5xl">
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.12]">
            {profile.name}
            <span className="block mt-1.5 text-2xl sm:text-4xl font-bold bg-gradient-to-r from-indigo-400 via-cyan-300 to-emerald-300 bg-clip-text text-transparent">
              {profile.role}
            </span>
          </h1>

          <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed max-w-5xl">
            {profile.tagline}
          </p>

          {/* Cross-industry pills */}
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {profile.industries.map((ind) => (
              <span
                key={ind}
                className="px-3 py-1 rounded-full bg-slate-900/90 border border-slate-700/80 text-xs font-medium text-slate-300"
              >
                {ind}
              </span>
            ))}
          </div>
        </div>

        {/* KPI Metric Strip — Sleek & Compact */}
        <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-3">
          {heroStats.map((stat, idx) => {
            const statGradients = [
              'from-indigo-400 to-cyan-300',
              'from-violet-400 to-fuchsia-300',
              'from-emerald-400 to-teal-300',
              'from-amber-300 to-cyan-300',
            ]
            return (
              <div
                key={stat.label}
                className="rounded-xl bg-slate-900/65 border border-slate-800/80 px-4 py-3.5 backdrop-blur-sm hover:border-indigo-500/40 transition-colors"
              >
                <div
                  className={`text-2xl sm:text-3xl font-extrabold bg-gradient-to-r ${statGradients[idx % statGradients.length]} bg-clip-text text-transparent leading-none`}
                >
                  {stat.value}
                </div>
                <div className="mt-1.5 text-xs sm:text-sm font-semibold text-slate-200 leading-snug">{stat.label}</div>
                <div className="mt-0.5 text-[11px] text-slate-400 leading-snug">{stat.detail}</div>
              </div>
            )
          })}
        </div>
      </header>

      {/* AI Prototype Showcase Section */}
      <section id="prototypes" className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 border-t border-slate-800/80">
        <div className="mb-8">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-indigo-400 mb-2">
            <Cpu className="w-3.5 h-3.5" />
            Hands-On AI Portfolio
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            AI Prototypes &amp; Agentic Workflows
          </h2>
          <p className="mt-2.5 text-slate-400 max-w-2xl">
            Working prototypes built with Cursor, Claude, ChatGPT, Vision LLMs, and Web 3D to validate product
            strategy, accelerate teams, and turn emerging AI into tangible business value.
          </p>
          <div className="mt-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900/90 border border-slate-800 text-xs text-slate-400">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
            <span>Generic concept models used throughout — zero proprietary brand IP</span>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {prototypeCategories.map((cat) => {
            const count = cat === 'All' ? prototypes.length : prototypes.filter((p) => p.category === cat).length
            const active = selectedCategory === cat
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                  active
                    ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/25'
                    : 'bg-slate-900/80 text-slate-300 border border-slate-800 hover:border-slate-700 hover:text-white'
                }`}
              >
                {cat} <span className={`ml-1 font-mono text-xs ${active ? 'text-indigo-100' : 'text-slate-500'}`}>({count})</span>
              </button>
            )
          })}
        </div>

        {/* Prototypes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPrototypes.map((proto) => (
            <article
              key={proto.id}
              onClick={() => setActivePrototype(proto)}
              className="group rounded-2xl bg-slate-900/75 border border-slate-800/90 hover:border-indigo-500/50 p-5 flex flex-col justify-between transition-all hover:-translate-y-1 hover:shadow-2xl hover:shadow-indigo-950/50 cursor-pointer"
            >
              <div>
                <PrototypeVisual type={proto.visualType} videoUrl={proto.videoUrl} />

                <div className="mt-4 flex items-center justify-between gap-2">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-indigo-300">
                    {proto.category}
                  </span>
                </div>

                <h3 className="mt-1.5 text-lg font-bold text-white group-hover:text-indigo-300 transition-colors">
                  {proto.title}
                </h3>

                <p className="mt-2 text-sm text-slate-400 leading-relaxed">{proto.tagline}</p>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-800/80">
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {proto.techStack.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded-md bg-slate-950 border border-slate-800 text-[11px] font-mono text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between text-xs font-semibold text-indigo-400 group-hover:text-indigo-300">
                  <span>Inspect Case Study &amp; Workflow</span>
                  <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Experience & Cross-Industry Impact Section */}
      <section id="experience" className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 border-t border-slate-800/80">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-emerald-400 mb-2">
              <Briefcase className="w-3.5 h-3.5" />
              Proven Track Record
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Cross-Industry Leadership Experience
            </h2>
            <p className="mt-2.5 text-slate-400 max-w-2xl">
              Equally at home modernizing regulated Healthcare &amp; Medicaid systems and scaling global D2C
              e-commerce, cloud connected-data platforms, and AI product portfolios.
            </p>
          </div>

          {/* Domain filter */}
          <div className="flex flex-wrap gap-2">
            {experienceDomains.map((dom) => {
              const active = selectedDomain === dom
              return (
                <button
                  key={dom}
                  onClick={() => setSelectedDomain(dom)}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                    active
                      ? 'bg-emerald-500 text-slate-950 font-semibold shadow-lg shadow-emerald-500/20'
                      : 'bg-slate-900/80 text-slate-300 border border-slate-800 hover:border-slate-700'
                  }`}
                >
                  {dom}
                </button>
              )
            })}
          </div>
        </div>

        <div className="space-y-6">
          {filteredExperiences.map((exp) => (
            <div
              key={exp.id}
              className="rounded-2xl bg-slate-900/75 border border-slate-800/90 p-6 sm:p-8 hover:border-slate-700 transition-colors"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                <div>
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-slate-800 text-xs font-mono text-indigo-300 mb-2">
                    {exp.domain}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-white">{exp.role}</h3>
                  <p className="text-sm font-medium text-slate-300 mt-0.5">
                    {exp.company} · {exp.location}
                  </p>
                </div>
                <span className="font-mono text-xs sm:text-sm text-slate-400 bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800 self-start">
                  {exp.period}
                </span>
              </div>

              <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">{exp.summary}</p>

              {/* Key Metric Badges */}
              <div className="mt-4 flex flex-wrap gap-2">
                {exp.metrics.map((metric) => (
                  <span
                    key={metric}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-xs font-semibold text-emerald-300"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {metric}
                  </span>
                ))}
              </div>

              {/* Bullet Highlights */}
              <ul className="mt-5 space-y-2.5">
                {exp.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-300 leading-relaxed">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-indigo-400 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Capabilities, Education & Certifications */}
      <section id="capabilities" className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 border-t border-slate-800/80">
        <div className="mb-10">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-cyan-400 mb-2">
            <Award className="w-3.5 h-3.5" />
            Toolkit &amp; Credentials
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            AI Stack, Leadership &amp; Technical Depth
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="rounded-2xl bg-slate-900/75 border border-slate-800/90 p-6"
            >
              <h3 className="text-lg font-bold text-white mb-4">{group.title}</h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className={`px-3 py-1.5 rounded-lg border text-xs font-medium ${accentClasses[group.accent]}`}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Education & Certifications Row */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl bg-slate-900/75 border border-slate-800/90 p-6 flex items-start gap-4">
            <div className="p-3 rounded-xl bg-indigo-500/15 border border-indigo-500/25 text-indigo-300">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <span className="font-mono text-xs uppercase tracking-wider text-slate-400">Education</span>
              <h3 className="text-lg font-bold text-white mt-1">{education.degree}</h3>
              <p className="text-sm text-slate-400 mt-0.5">{education.school}</p>
            </div>
          </div>

          <div className="rounded-2xl bg-slate-900/75 border border-slate-800/90 p-6 flex items-start gap-4">
            <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/25 text-emerald-300">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <span className="font-mono text-xs uppercase tracking-wider text-slate-400">Certifications</span>
              <div className="mt-2 flex flex-wrap gap-2">
                {certifications.map((cert) => (
                  <span
                    key={cert}
                    className="px-2.5 py-1 rounded-md bg-slate-950 border border-slate-800 text-xs font-medium text-slate-200"
                  >
                    {cert}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact & Footer */}
      <footer id="contact" className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-12 border-t border-slate-800/80">
        <div className="rounded-3xl bg-gradient-to-br from-indigo-950/80 via-slate-900 to-slate-950 border border-indigo-500/25 p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-xl">
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Ready to build high-impact AI products together?
            </h2>
            <p className="mt-3 text-slate-300 text-sm sm:text-base leading-relaxed">
              Whether you&apos;re hiring for a Principal Product Manager, Director of Product, or AI Transformation
              Leader across Healthcare, E-Commerce, or Enterprise SaaS—I&apos;d love to walk through these prototypes
              live.
            </p>
          </div>

          <div className="flex flex-col gap-3 min-w-[260px]">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white text-slate-950 font-semibold text-sm hover:bg-indigo-100 transition-colors"
            >
              <Mail className="w-4 h-4" />
              {profile.email}
            </a>
            <div className="flex items-center justify-center gap-4 text-xs text-slate-300 pt-1">
              <span className="inline-flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-indigo-400" />
                {profile.phone}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-indigo-400" />
                {profile.location}
              </span>
            </div>
            <div className="flex items-center justify-center gap-3 pt-1">
              {profile.githubUrl && (
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-slate-300 hover:text-white transition-colors"
                >
                  <Github className="w-3.5 h-3.5" />
                  GitHub
                </a>
              )}
              {profile.linkedinUrl && (
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-slate-300 hover:text-white transition-colors"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                  LinkedIn
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <span>© {new Date().getFullYear()} {profile.name}. All rights reserved.</span>
          <span>All vehicle &amp; product prototypes use generic concept models to protect company IP.</span>
        </div>
      </footer>

      {/* Case Study Modal */}
      <PrototypeModal prototype={activePrototype} onClose={() => setActivePrototype(null)} />
    </div>
  )
}
