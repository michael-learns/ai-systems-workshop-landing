"use client";

import { useState } from "react";
import Image from "next/image";

const problems = [
  {
    emoji: "⏰",
    title: "Hours lost to repetitive tasks",
    desc: "Scheduling, replying, organizing — tasks that eat your day but add little real value.",
  },
  {
    emoji: "📋",
    title: "Manual copy-paste across platforms",
    desc: "Moving content from one app to another, over and over, by hand.",
  },
  {
    emoji: "🤖",
    title: "No affordable assistant",
    desc: "You need help but can't justify a full-time hire. You end up doing it all yourself.",
  },
  {
    emoji: "🔗",
    title: "You're the bridge between your tools",
    desc: "Your apps don't talk to each other — so you have to be the one connecting them.",
  },
];

const outcomes = [
  {
    emoji: "✅",
    title: "A working AI agent on your machine",
    desc: "Not a demo. Your own AI, set up and running by the end of the workshop.",
  },
  {
    emoji: "⚙️",
    title: "At least one live automated workflow",
    desc: "You'll leave with a real automation actually working — not just slides to figure out later.",
  },
  {
    emoji: "🧠",
    title: "The knowledge to build more",
    desc: "Understand how it works so you can keep building automations on your own.",
  },
  {
    emoji: "🕐",
    title: "Hours back every week",
    desc: "A system that handles the repetitive stuff so you can focus on what matters.",
  },
];

export default function Home() {
  const [formState, setFormState] = useState({ name: "", email: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="min-h-screen bg-[#fdfcfa] text-[#1a1a1a] font-[family-name:var(--font-inter)]">

      {/* ── NAV ── */}
      <nav className="px-6 py-5 flex items-center justify-between max-w-5xl mx-auto">
        <span className="text-sm font-semibold tracking-tight text-[#6b6b6b]">
          AI + Systems Workshop
        </span>
        <a
          href="#signup"
          className="text-sm font-medium bg-[#1a1a1a] text-white px-4 py-2 rounded-full hover:bg-[#333] transition-colors"
        >
          Reserve My Spot
        </a>
      </nav>

      {/* ── HERO ── */}
      <section className="px-6 pt-16 pb-24 max-w-4xl mx-auto text-center">
        <div className="inline-block bg-[#e8f4e8] text-[#2d7a2d] text-xs font-semibold px-3 py-1 rounded-full mb-6 tracking-wide uppercase">
          March 21, 2026 · Online Workshop
        </div>
        <h1 className="text-5xl sm:text-6xl font-bold tracking-tight leading-tight mb-6 text-[#1a1a1a]">
          Stop doing it manually.{" "}
          <span className="text-[#8b5cf6]">Let your AI do it for you.</span>
        </h1>
        <p className="text-xl text-[#555] max-w-2xl mx-auto mb-4 leading-relaxed">
          A two-part hands-on workshop for online creators and virtual
          assistants. Walk in doing everything yourself. Walk out with a real AI
          agent handling your workflows.
        </p>
        <p className="text-sm text-[#888] mb-10">
          Hosted by <strong className="text-[#1a1a1a]">Rebekah</strong> &{" "}
          <strong className="text-[#1a1a1a]">Michael</strong>
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
          <a
            href="#signup"
            className="bg-[#8b5cf6] text-white font-semibold px-8 py-4 rounded-full text-base hover:bg-[#7c3aed] transition-colors shadow-sm"
          >
            Reserve My Spot →
          </a>
          <span className="text-sm text-[#888]">Limited spots available</span>
        </div>
      </section>

      {/* ── PROBLEM ── */}
      <section className="bg-[#fef9f0] py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#d97706] mb-3">
              Sound familiar?
            </p>
            <h2 className="text-4xl font-bold tracking-tight text-[#1a1a1a]">
              You're doing work your AI could handle
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-5">
            {problems.map((p) => (
              <div
                key={p.title}
                className="bg-white rounded-2xl p-6 border border-[#f0e8d8] hover:shadow-md transition-shadow"
              >
                <div className="text-2xl mb-3">{p.emoji}</div>
                <h3 className="font-semibold text-[#1a1a1a] mb-1">{p.title}</h3>
                <p className="text-sm text-[#666] leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── OUTCOMES ── */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#8b5cf6] mb-3">
              What you'll walk away with
            </p>
            <h2 className="text-4xl font-bold tracking-tight text-[#1a1a1a]">
              After this workshop, you'll have...
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-5">
            {outcomes.map((o) => (
              <div
                key={o.title}
                className="flex gap-4 bg-[#f5f0ff] rounded-2xl p-6 border border-[#e5d9ff]"
              >
                <div className="text-2xl mt-0.5 flex-shrink-0">{o.emoji}</div>
                <div>
                  <h3 className="font-semibold text-[#1a1a1a] mb-1">{o.title}</h3>
                  <p className="text-sm text-[#555] leading-relaxed">{o.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WORKSHOP BREAKDOWN ── */}
      <section className="bg-[#f0faf4] py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#2d7a2d] mb-3">
              The Format
            </p>
            <h2 className="text-4xl font-bold tracking-tight text-[#1a1a1a]">
              How the workshop works
            </h2>
            <p className="text-[#555] mt-3 text-base">
              Two sessions. Two hosts. One working automation by the end.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 gap-6">
            {/* Part 1 */}
            <div className="bg-white rounded-2xl p-8 border border-[#c8e6c8]">
              <div className="inline-block bg-[#e8f4e8] text-[#2d7a2d] text-xs font-bold px-3 py-1 rounded-full mb-5 tracking-wide uppercase">
                Part 1 — Rebekah
              </div>
              <h3 className="text-2xl font-bold text-[#1a1a1a] mb-3">
                Workflows That Actually Work
              </h3>
              <p className="text-[#555] leading-relaxed text-sm mb-4">
                Rebekah shows you the exact workflows online creators and VAs use
                to scale their time — the ones she&apos;s seen work in the real world.
                You&apos;ll understand <em>what</em> to automate before you touch a
                single tool.
              </p>
              <div className="flex flex-wrap gap-2">
                {["Notion", "Telegram", "Fillout.com"].map((tool) => (
                  <span
                    key={tool}
                    className="text-xs bg-[#e8f4e8] text-[#2d7a2d] px-2.5 py-1 rounded-full font-medium"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
            {/* Part 2 */}
            <div className="bg-white rounded-2xl p-8 border border-[#d8d0f0]">
              <div className="inline-block bg-[#f0eaff] text-[#6d28d9] text-xs font-bold px-3 py-1 rounded-full mb-5 tracking-wide uppercase">
                Part 2 — Michael
              </div>
              <h3 className="text-2xl font-bold text-[#1a1a1a] mb-3">
                Automate It with OpenClaw
              </h3>
              <p className="text-[#555] leading-relaxed text-sm">
                Michael takes those same workflows and shows you exactly how to
                automate them using an AI agent platform called OpenClaw. Step by
                step, live — so you can follow along and have it running by the
                end.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── HOSTS ── */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#6b6b6b] mb-3">
              Your Hosts
            </p>
            <h2 className="text-4xl font-bold tracking-tight text-[#1a1a1a]">
              Meet the people running this
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-8">
            {/* Rebekah */}
            <div className="rounded-3xl border border-[#f0e8f0] bg-[#fdf5ff] overflow-hidden">
              <div className="w-full h-96 overflow-hidden">
                <Image
                  src="/rebekah.jpg"
                  alt="Rebekah"
                  width={600}
                  height={800}
                  className="w-full h-full object-cover object-[center_20%]"
                />
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-[#1a1a1a] mb-1">Rebekah</h3>
                <p className="text-xs text-[#888] font-medium uppercase tracking-wide mb-4">
                  Workflow Strategist · VA Expert
                </p>
                <p className="text-sm text-[#555] leading-relaxed mb-5">
                  Rebekah has spent years helping online businesses and creators
                  design smarter systems. She knows which workflows are worth
                  building and which ones are just busywork dressed up as process.
                </p>
                <div className="flex flex-wrap gap-2">
                  {["Notion", "Telegram", "Fillout.com"].map((tool) => (
                    <span
                      key={tool}
                      className="text-xs bg-[#f0e8ff] text-[#6d28d9] px-3 py-1.5 rounded-full font-medium"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            {/* Michael */}
            <div className="rounded-3xl border border-[#e8e4f8] bg-[#f5f3ff] overflow-hidden">
              <div className="w-full h-96 bg-[#ddd5f5] flex items-center justify-center text-8xl">
                👨‍💻
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-[#1a1a1a] mb-1">Michael</h3>
                <p className="text-xs text-[#888] font-medium uppercase tracking-wide mb-4">
                  AI Systems Builder
                </p>
                <p className="text-sm text-[#555] leading-relaxed mb-5">
                  Michael builds AI-powered systems for businesses and teaches
                  non-technical people how to use them. He runs multiple AI agents
                  himself and will show you exactly how to set one up from scratch.
                </p>
                <div className="flex flex-wrap gap-2">
                  {["OpenClaw", "AI Agents", "Automation"].map((tool) => (
                    <span
                      key={tool}
                      className="text-xs bg-[#e8e4f8] text-[#4c1d95] px-3 py-1.5 rounded-full font-medium"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SIGNUP ── */}
      <section
        id="signup"
        className="bg-[#1a1a1a] py-20 px-6 text-white"
      >
        <div className="max-w-lg mx-auto text-center">
          <div className="inline-block bg-[#8b5cf6] text-white text-xs font-bold px-3 py-1 rounded-full mb-6 tracking-wide uppercase">
            March 21, 2026
          </div>
          <h2 className="text-4xl font-bold tracking-tight mb-3">
            Save Your Spot
          </h2>
          <p className="text-[#aaa] mb-8 text-base leading-relaxed">
            Limited spots available. Drop your details and we'll send you
            everything you need before the workshop.
          </p>

          {submitted ? (
            <div className="bg-[#2d2d2d] rounded-2xl p-8 text-center">
              <div className="text-4xl mb-4">🎉</div>
              <h3 className="text-xl font-bold mb-2">You're on the list!</h3>
              <p className="text-[#aaa] text-sm">
                We'll be in touch with details closer to March 21.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-3 text-left"
            >
              <input
                type="text"
                placeholder="Your name"
                required
                value={formState.name}
                onChange={(e) =>
                  setFormState({ ...formState, name: e.target.value })
                }
                className="w-full bg-[#2d2d2d] border border-[#3d3d3d] text-white placeholder-[#666] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#8b5cf6] transition-colors"
              />
              <input
                type="email"
                placeholder="Your email address"
                required
                value={formState.email}
                onChange={(e) =>
                  setFormState({ ...formState, email: e.target.value })
                }
                className="w-full bg-[#2d2d2d] border border-[#3d3d3d] text-white placeholder-[#666] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#8b5cf6] transition-colors"
              />
              <button
                type="submit"
                className="w-full bg-[#8b5cf6] hover:bg-[#7c3aed] text-white font-semibold py-3.5 rounded-xl text-sm transition-colors mt-1"
              >
                Reserve My Spot →
              </button>
              <p className="text-center text-[#555] text-xs mt-1">
                No spam. Just workshop details.
              </p>
            </form>
          )}
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="py-8 px-6 text-center text-sm text-[#888] border-t border-[#eee]">
        <p>© 2026 AI + Systems Workshop</p>
        <p className="text-xs mt-1 text-[#bbb]">
          Hosted by Rebekah & Michael · March 21, 2026
        </p>
      </footer>
    </main>
  );
}
