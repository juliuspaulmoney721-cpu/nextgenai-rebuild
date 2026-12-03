"use client";

import { useState } from "react";

const tools = [
  { icon: "✦", name: "AI Assistant", description: "Your intelligent personal assistant.", category: "Popular" },
  { icon: "✍️", name: "Writing Studio", description: "Create emails, articles and documents.", category: "Create" },
  { icon: "🎨", name: "Image Studio", description: "Turn creative ideas into images.", category: "Create" },
  { icon: "💻", name: "Code Assistant", description: "Write, understand and debug code.", category: "Build" },
  { icon: "🌐", name: "Website Builder", description: "Plan and create websites.", category: "Build" },
  { icon: "📊", name: "Presentation Maker", description: "Create professional presentations.", category: "Create" },
  { icon: "🔎", name: "Research Assistant", description: "Organize research and discover insights.", category: "Work" },
  { icon: "⚡", name: "Workflow Automation", description: "Design smarter workflows.", category: "Work" },
];

export default function Home() {
  const [search, setSearch] = useState("");
  const [prompt, setPrompt] = useState("");
  const [selected, setSelected] = useState("All");
  const [message, setMessage] = useState("");

  const filteredTools = tools.filter((tool) => {
    const matchesSearch = tool.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = selected === "All" || tool.category === selected;
    return matchesSearch && matchesCategory;
  });

  function startAssistant(event: React.FormEvent) {
    event.preventDefault();
    if (!prompt.trim()) return;
    setMessage("Your request is ready. Connect a secure AI backend to enable live responses.");
  }

  return (
    <main className="min-h-screen bg-[#090b16] text-white">
      <header className="flex items-center justify-between border-b border-white/10 px-6 py-5 md:px-12">
        <a href="#" className="text-2xl font-extrabold tracking-tight">
          NextGen<span className="text-violet-400">AI</span>
        </a>
        <div className="flex items-center gap-4">
          <span className="hidden text-sm text-gray-400 sm:block">Your intelligent workspace</span>
          <div className="grid h-10 w-10 place-items-center rounded-full bg-violet-500/20 text-violet-300">U</div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 py-12 md:px-10">
        <section className="mb-12">
          <p className="mb-4 text-xs font-bold tracking-[0.25em] text-violet-400">
            WELCOME TO THE FUTURE
          </p>
          <h1 className="max-w-3xl text-4xl font-extrabold leading-tight md:text-6xl">
            Think Smarter.
            <br />
            <span className="bg-gradient-to-r from-violet-400 to-cyan-300 bg-clip-text text-transparent">
              Live Better.
            </span>
          </h1>
          <p className="mt-5 max-w-xl text-gray-400">
            One intelligent platform. Powerful tools. Endless possibilities.
            Welcome to your NextGenAI workspace.
          </p>
        </section>

        <section className="mb-14 rounded-3xl border border-violet-400/20 bg-gradient-to-br from-violet-950/60 to-[#12182a] p-6 md:p-9">
          <div className="mb-5 flex items-center gap-3">
            <span className="text-2xl text-violet-300">✦</span>
            <h2 className="text-xl font-bold">NextGenAI Assistant</h2>
          </div>

          <p className="mb-5 text-sm text-gray-400">
            What would you like to accomplish today?
          </p>

          <form onSubmit={startAssistant}>
            <textarea
              value={prompt}
              onChange={(event) => setPrompt(event.target.value)}
              placeholder="Ask a question, describe an idea or tell us what you need..."
              className="min-h-28 w-full resize-y rounded-xl border border-white/10 bg-black/30 p-4 text-white outline-none placeholder:text-gray-500 focus:border-violet-400"
            />
            <div className="mt-4 flex justify-end">
              <button className="rounded-xl bg-violet-500 px-6 py-3 font-bold transition hover:bg-violet-400">
                Get Started →
              </button>
            </div>
          </form>
          {message && <p className="mt-4 text-sm text-cyan-300">{message}</p>}
        </section>

        <section>
          <div className="mb-7 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold tracking-widest text-violet-400">YOUR TOOLKIT</p>
              <h2 className="mt-2 text-3xl font-bold">Explore AI Tools</h2>
              <p className="mt-2 text-sm text-gray-400">Everything you need in one place.</p>
            </div>

            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search tools..."
              className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none focus:border-violet-400"
            />
          </div>

          <div className="mb-7 flex flex-wrap gap-3">
            {["All", "Popular", "Create", "Build", "Work"].map((category) => (
              <button
                key={category}
                onClick={() => setSelected(category)}
                className={`rounded-lg border px-5 py-2 text-sm ${
                  selected === category
                    ? "border-violet-400 bg-violet-500/20 text-violet-200"
                    : "border-white/10 text-gray-400 hover:bg-white/5"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {filteredTools.map((tool) => (
              <article
                key={tool.name}
                className="rounded-2xl border border-white/10 bg-[#111625] p-6 transition hover:-translate-y-1 hover:border-violet-400/50"
              >
                <div className="mb-5 text-3xl">{tool.icon}</div>
                <h3 className="mb-2 font-bold">{tool.name}</h3>
                <p className="mb-5 min-h-10 text-xs leading-5 text-gray-400">
                  {tool.description}
                </p>
                <button
                  onClick={() => setMessage(`${tool.name} selected. Its service integration is not connected yet.`)}
                  className="text-sm font-semibold text-violet-300 hover:text-violet-200"
                >
                  Explore tool →
                </button>
              </article>
            ))}
          </div>
        </section>

        <footer className="mt-20 border-t border-white/10 py-8 text-center text-xs text-gray-500">
          © 2026 NextGenAI. Think Smarter. Live Better. Go Beyond.
        </footer>
      </div>
    </main>
  );
}