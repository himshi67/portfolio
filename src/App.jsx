import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Github,
  Linkedin,
  Mail,
  FileText,
  Trophy,
  Code2,
  Rocket,
  Search,
  ArrowUpRight,
  MapPin,
} from "lucide-react";

// Single-file React portfolio (Tailwind + Framer Motion).
// How to use quickly (Vite):
// 1) npm create vite@latest my-portfolio -- --template react
// 2) cd my-portfolio && npm i && npm i framer-motion lucide-react
// 3) Replace src/App.jsx with this file, then npm run dev

const fadeUp = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0 },
};

const chips = [
  "Algorithms",
  "Competitive Programming",
  "Data Structures",
  "Problem Solving",
  "React",
  "Python",
  "C++",
];

export default function App() {
  const [query, setQuery] = useState("");
  const [activeTag, setActiveTag] = useState("All");

  // ---- EDIT THESE ----
const profile = {
  name: "Himshikhar Bhandari",
  location: "Nepal",
  email: "your-email@example.com",
  githubUrl: "https://github.com/himshi67",
  linkedinUrl: "#",
  resumeUrl: "#",
}


  const highlights = [
    {
      icon: Trophy,
      title: "Bronze — International Computer Science Olympiad",
      desc: "Recognized for strong algorithmic thinking and problem-solving under pressure.",
    },
    {
      icon: Rocket,
      title: "Hackathon Participant",
      desc: "Built a practical prototype with a team under a tight deadline.",
    },
    {
      icon: Code2,
      title: "On the Road to IOI",
      desc: "Studying algorithms and practicing daily to qualify for national selection.",
    },
  ];

  const timeline = [
    {
      time: "Break (after Grade 10 → A1)",
      title: "Intensive Computer Class",
      points: [
        "Strengthened fundamentals: programming basics, logic, and problem-solving",
        "Started competitive programming habits and practice routines",
      ],
    },
    {
      time: "Now",
      title: "Algorithms & IOI Preparation",
      points: [
        "Focused on DSA, graph algorithms, DP, greedy, and math",
        "Tracking progress via weekly problem sets + mock contests",
      ],
    },
  ];

  // Since many projects are offline, we present them as case studies with optional private links.
  const projects = [
    {
      title: "Offline Project Case Study #1",
      blurb:
        "A practical system I built offline. Includes architecture, constraints, and what I’d improve next.",
      tags: ["Algorithms", "Python"],
      impact: "Improved accuracy / speed / usability (add your metric).",
      links: [
        { label: "Read Case Study", href: "#" },
        { label: "Request Demo", href: "#contact" },
      ],
    },
    {
      title: "Offline Project Case Study #2",
      blurb:
        "Another project that demonstrates real-world problem solving—data, logic, and engineering tradeoffs.",
      tags: ["React", "Problem Solving"],
      impact: "Reduced manual work / simplified workflow (add your metric).",
      links: [{ label: "Read Case Study", href: "#" }],
    },
    {
      title: "Competitive Programming Toolkit",
      blurb:
        "My personal templates + notes: fast I/O, graphs, DP patterns, and debugging checklists.",
      tags: ["Competitive Programming", "C++"],
      impact: "Faster contest iteration and fewer WA/TLE errors.",
      links: [{ label: "Overview", href: "#" }],
    },
  ];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      const matchesTag = activeTag === "All" || p.tags.includes(activeTag);
      const matchesQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.blurb.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q));
      return matchesTag && matchesQuery;
    });
  }, [projects, query, activeTag]);

  const tags = useMemo(() => {
    const t = new Set(["All"]);
    projects.forEach((p) => p.tags.forEach((x) => t.add(x)));
    return Array.from(t);
  }, [projects]);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <Background />

      <Header profile={profile} />

      <main className="mx-auto w-full max-w-6xl px-4 pb-16">
        <Hero profile={profile} />

        <Section id="about" title="About">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-120px" }}
            transition={{ duration: 0.5 }}
            className="grid gap-4 md:grid-cols-3"
          >
            <Card className="md:col-span-2">
              <h3 className="text-lg font-semibold">What I do</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                I’m focused on algorithmic problem solving and building practical software.
                I enjoy breaking down problems, designing clean solutions, and validating them
                through tests and performance checks.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                Most of my projects are offline, so I share them as <span className="text-zinc-100">case studies</span>
                with architecture notes, key decisions, and measurable outcomes.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {chips.map((c) => (
                  <span
                    key={c}
                    className="rounded-full border border-zinc-800 bg-zinc-900/40 px-3 py-1 text-xs text-zinc-200"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </Card>

            <Card>
              <h3 className="text-lg font-semibold">Quick facts</h3>
              <ul className="mt-3 space-y-2 text-sm text-zinc-300">
                <li className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  <span>{profile.location}</span>
                </li>
                <li className="flex items-center gap-2">
                  <Trophy className="h-4 w-4" />
                  <span>Bronze — International CS Olympiad</span>
                </li>
                <li className="flex items-center gap-2">
                  <Rocket className="h-4 w-4" />
                  <span>Hackathon participation</span>
                </li>
                <li className="flex items-center gap-2">
                  <Code2 className="h-4 w-4" />
                  <span>Preparing for IOI</span>
                </li>
              </ul>
              <a
                href="#contact"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-zinc-100 px-4 py-2 text-sm font-semibold text-zinc-950 shadow-sm transition hover:opacity-90"
              >
                Let’s connect <ArrowUpRight className="h-4 w-4" />
              </a>
            </Card>
          </motion.div>
        </Section>

        <Section id="achievements" title="Highlights">
          <div className="grid gap-4 md:grid-cols-3">
            {highlights.map((h, i) => (
              <motion.div
                key={h.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-120px" }}
                transition={{ duration: 0.45, delay: i * 0.06 }}
              >
                <Card>
                  <div className="flex items-start gap-3">
                    <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-2">
                      <h.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold">{h.title}</h3>
                      <p className="mt-1 text-sm text-zinc-300">{h.desc}</p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </Section>

        <Section id="projects" title="Projects">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="relative w-full md:max-w-sm">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search projects (title, tags, keywords)…"
                className="w-full rounded-2xl border border-zinc-800 bg-zinc-900/40 py-2 pl-10 pr-3 text-sm text-zinc-100 placeholder:text-zinc-500 outline-none focus:border-zinc-600"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {tags.map((t) => (
                <button
                  key={t}
                  onClick={() => setActiveTag(t)}
                  className={
                    "rounded-full px-3 py-1 text-xs transition " +
                    (activeTag === t
                      ? "bg-zinc-100 text-zinc-950"
                      : "border border-zinc-800 bg-zinc-900/40 text-zinc-200 hover:border-zinc-700")
                  }
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {filtered.map((p, i) => (
              <motion.div
                key={p.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-120px" }}
                transition={{ duration: 0.45, delay: i * 0.05 }}
              >
                <Card>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-base font-semibold">{p.title}</h3>
                      <p className="mt-2 text-sm text-zinc-300">{p.blurb}</p>
                    </div>
                    <div className="hidden rounded-2xl border border-zinc-800 bg-zinc-900/50 p-2 md:block">
                      <Code2 className="h-5 w-5" />
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-zinc-800 bg-zinc-900/40 px-3 py-1 text-xs text-zinc-200"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 rounded-2xl border border-zinc-800 bg-zinc-900/30 p-3">
                    <p className="text-xs uppercase tracking-wide text-zinc-400">Impact</p>
                    <p className="mt-1 text-sm text-zinc-200">{p.impact}</p>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {p.links.map((l) => (
                      <a
                        key={l.label}
                        href={l.href}
                        className="inline-flex items-center gap-2 rounded-2xl border border-zinc-800 bg-zinc-900/40 px-4 py-2 text-sm text-zinc-100 transition hover:border-zinc-700"
                      >
                        {l.label} <ArrowUpRight className="h-4 w-4" />
                      </a>
                    ))}
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="mt-8 rounded-2xl border border-zinc-800 bg-zinc-900/30 p-6 text-sm text-zinc-300">
              No projects matched your search. Try a different keyword or tag.
            </div>
          )}
        </Section>

        <Section id="journey" title="Journey">
          <div className="grid gap-4 md:grid-cols-2">
            {timeline.map((t, i) => (
              <motion.div
                key={t.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-120px" }}
                transition={{ duration: 0.45, delay: i * 0.06 }}
              >
                <Card>
                  <p className="text-xs uppercase tracking-wide text-zinc-400">{t.time}</p>
                  <h3 className="mt-2 text-base font-semibold">{t.title}</h3>
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-zinc-300">
                    {t.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </Card>
              </motion.div>
            ))}
          </div>
        </Section>

        <Section id="contact" title="Contact">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-120px" }}
            transition={{ duration: 0.5 }}
            className="grid gap-4 md:grid-cols-3"
          >
            <Card className="md:col-span-2">
              <h3 className="text-lg font-semibold">Say hi</h3>
              <p className="mt-2 text-sm text-zinc-300">
                Want to collaborate, ask about a project, or share contest resources? Send a
                message.
              </p>

              <form
                className="mt-4 grid gap-3"
                onSubmit={(e) => {
                  e.preventDefault();
                  // Simple client-side demo: opens mail app.
                  const fd = new FormData(e.currentTarget);
                  const name = String(fd.get("name") || "");
                  const msg = String(fd.get("message") || "");
                  const subject = encodeURIComponent(`Portfolio message from ${name || "Someone"}`);
                  const body = encodeURIComponent(msg);
                  window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
                }}
              >
                <div className="grid gap-3 md:grid-cols-2">
                  <input
                    name="name"
                    placeholder="Your name"
                    className="rounded-2xl border border-zinc-800 bg-zinc-900/40 px-4 py-2 text-sm text-zinc-100 placeholder:text-zinc-500 outline-none focus:border-zinc-600"
                  />
                  <input
                    name="email"
                    placeholder="Your email (optional)"
                    className="rounded-2xl border border-zinc-800 bg-zinc-900/40 px-4 py-2 text-sm text-zinc-100 placeholder:text-zinc-500 outline-none focus:border-zinc-600"
                  />
                </div>
                <textarea
                  name="message"
                  rows={4}
                  placeholder="What would you like to talk about?"
                  className="rounded-2xl border border-zinc-800 bg-zinc-900/40 px-4 py-2 text-sm text-zinc-100 placeholder:text-zinc-500 outline-none focus:border-zinc-600"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-zinc-100 px-4 py-2 text-sm font-semibold text-zinc-950 shadow-sm transition hover:opacity-90"
                >
                  Send via email <Mail className="h-4 w-4" />
                </button>
              </form>

              <p className="mt-3 text-xs text-zinc-500">
                Tip: Replace the mailto form with a real backend (e.g., Formspree, Netlify
                Forms) when you deploy.
              </p>
            </Card>

            <Card>
              <h3 className="text-lg font-semibold">Links</h3>
              <div className="mt-4 grid gap-2">
                <a
                  className="inline-flex items-center justify-between rounded-2xl border border-zinc-800 bg-zinc-900/40 px-4 py-2 text-sm transition hover:border-zinc-700"
                  href={profile.githubUrl}
                >
                  GitHub <Github className="h-4 w-4" />
                </a>
                <a
                  className="inline-flex items-center justify-between rounded-2xl border border-zinc-800 bg-zinc-900/40 px-4 py-2 text-sm transition hover:border-zinc-700"
                  href={profile.linkedinUrl}
                >
                  LinkedIn <Linkedin className="h-4 w-4" />
                </a>
                <a
                  className="inline-flex items-center justify-between rounded-2xl border border-zinc-800 bg-zinc-900/40 px-4 py-2 text-sm transition hover:border-zinc-700"
                  href={`mailto:${profile.email}`}
                >
                  Email <Mail className="h-4 w-4" />
                </a>
                <a
                  className="inline-flex items-center justify-between rounded-2xl border border-zinc-800 bg-zinc-900/40 px-4 py-2 text-sm transition hover:border-zinc-700"
                  href={profile.resumeUrl}
                >
                  Resume <FileText className="h-4 w-4" />
                </a>
              </div>
            </Card>
          </motion.div>
        </Section>

        <Footer profile={profile} />
      </main>
    </div>
  );
}

function Header({ profile }) {
  const items = [
    { label: "About", href: "#about" },
    { label: "Highlights", href: "#achievements" },
    { label: "Projects", href: "#projects" },
    { label: "Journey", href: "#journey" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <div className="sticky top-0 z-50 border-b border-zinc-900/70 bg-zinc-950/70 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3">
        <a href="#" className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-2xl border border-zinc-800 bg-zinc-900/50" />
          <div className="leading-tight">
            <div className="text-sm font-semibold">{profile.name}</div>
            <div className="text-xs text-zinc-400">Portfolio</div>
          </div>
        </a>
        <nav className="hidden items-center gap-1 md:flex">
          {items.map((it) => (
            <a
              key={it.href}
              href={it.href}
              className="rounded-2xl px-3 py-2 text-sm text-zinc-300 transition hover:bg-zinc-900/40 hover:text-zinc-100"
            >
              {it.label}
            </a>
          ))}
        </nav>
        <a
          href="#projects"
          className="inline-flex items-center gap-2 rounded-2xl bg-zinc-100 px-4 py-2 text-sm font-semibold text-zinc-950 shadow-sm transition hover:opacity-90"
        >
          See work <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </div>
  );
}

function Hero({ profile }) {
  return (
    <section className="pt-10 md:pt-14">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
        className="grid gap-5 md:grid-cols-2"
      >
        <div className="rounded-3xl border border-zinc-900 bg-zinc-950/40 p-6 shadow-sm">
          <p className="text-xs uppercase tracking-wide text-zinc-400">Competitive programming + real projects</p>
          <h1 className="mt-3 text-3xl font-semibold leading-tight md:text-4xl">
            {profile.tagline}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-zinc-300">
            Bronze in an international CS olympiad, hackathon experience, and a strong focus
            on algorithms. I’m building a portfolio that shows both contest skills and real-world
            engineering.
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-2xl bg-zinc-100 px-4 py-2 text-sm font-semibold text-zinc-950 shadow-sm transition hover:opacity-90"
            >
              View projects <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-2xl border border-zinc-800 bg-zinc-900/40 px-4 py-2 text-sm text-zinc-100 transition hover:border-zinc-700"
            >
              Contact <Mail className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3 text-xs text-zinc-400">
            <span className="inline-flex items-center gap-2">
              <Github className="h-4 w-4" />
              <a className="hover:text-zinc-200" href={profile.githubUrl}>
                GitHub
              </a>
            </span>
            <span className="inline-flex items-center gap-2">
              <Linkedin className="h-4 w-4" />
              <a className="hover:text-zinc-200" href={profile.linkedinUrl}>
                LinkedIn
              </a>
            </span>
            <span className="inline-flex items-center gap-2">
              <FileText className="h-4 w-4" />
              <a className="hover:text-zinc-200" href={profile.resumeUrl}>
                Resume
              </a>
            </span>
          </div>
        </div>

        <div className="grid gap-4">
          <Card>
            <p className="text-xs uppercase tracking-wide text-zinc-400">What I’m optimizing for</p>
            <h3 className="mt-2 text-lg font-semibold">Proof, clarity, and impact</h3>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-zinc-300">
              <li>Clear writeups: problem → approach → results</li>
              <li>Strong fundamentals: DSA and algorithms</li>
              <li>Practical builds: prototypes that people can use</li>
            </ul>
          </Card>
          <Card>
            <p className="text-xs uppercase tracking-wide text-zinc-400">If you’re reviewing me for…</p>
            <h3 className="mt-2 text-lg font-semibold">Internships / scholarships / teams</h3>
            <p className="mt-2 text-sm text-zinc-300">
              I can share additional details privately (offline projects, code samples, and demos)
              on request.
            </p>
          </Card>
        </div>
      </motion.div>
    </section>
  );
}

function Section({ id, title, children }) {
  return (
    <section id={id} className="pt-12">
      <div className="mb-4 flex items-end justify-between gap-3">
        <h2 className="text-xl font-semibold md:text-2xl">{title}</h2>
        <div className="h-px flex-1 bg-zinc-900" />
      </div>
      {children}
    </section>
  );
}

function Card({ children, className = "" }) {
  return (
    <div
      className={
        "rounded-3xl border border-zinc-900 bg-zinc-950/40 p-6 shadow-sm " + className
      }
    >
      {children}
    </div>
  );
}

function Footer({ profile }) {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-14 border-t border-zinc-900/70 pt-8">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <p className="text-sm text-zinc-400">
          © {year} {profile.name}. Built with React.
        </p>
        <div className="flex flex-wrap items-center gap-3 text-sm">
          <a className="inline-flex items-center gap-2 text-zinc-300 hover:text-zinc-100" href={profile.githubUrl}>
            <Github className="h-4 w-4" /> GitHub
          </a>
          <a
            className="inline-flex items-center gap-2 text-zinc-300 hover:text-zinc-100"
            href={profile.linkedinUrl}
          >
            <Linkedin className="h-4 w-4" /> LinkedIn
          </a>
          <a
            className="inline-flex items-center gap-2 text-zinc-300 hover:text-zinc-100"
            href={`mailto:${profile.email}`}
          >
            <Mail className="h-4 w-4" /> Email
          </a>
        </div>
      </div>
    </footer>
  );
}

function Background() {
  // Soft gradient blobs + subtle grid.
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute -top-40 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-zinc-800/20 blur-3xl" />
      <div className="absolute -bottom-56 right-[-80px] h-[520px] w-[520px] rounded-full bg-zinc-700/15 blur-3xl" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:48px_48px] opacity-[0.12]" />
      <div className="absolute inset-0 bg-gradient-to-b from-zinc-950 via-zinc-950/70 to-zinc-950" />
    </div>
  );
}
