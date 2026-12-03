"use client";

import { useMemo, useState } from "react";

const tools = [
  { name: "AI Chat", category: "Create", icon: "✦", description: "Think through ideas, ask questions, and draft content." },
  { name: "Writing Studio", category: "Create", icon: "✎", description: "Create and refine emails, articles, and documents." },
  { name: "Image Studio", category: "Create", icon: "▧", description: "Plan visual concepts and manage image workflows." },
  { name: "Code Assistant", category: "Build", icon: "</>", description: "Explore code, debug issues, and plan software." },
  { name: "Website Builder", category: "Build", icon: "⌘", description: "Plan pages, layouts, and website experiences." },
  { name: "Presentation Maker", category: "Create", icon: "▤", description: "Turn an outline into a presentation plan." },
  { name: "Research Assistant", category: "Work", icon: "⌕", description: "Organize research questions and findings." },
  { name: "Workflow Automation", category: "Work", icon: "↗", description: "Design repeatable workflows for everyday tasks." },
];

const categories = ["All tools", "Create", "Build", "Work"];

export default function Home() {
  const [active, setActive] = useState("All tools");
  const [query, setQuery] = useState("");
  const [prompt, setPrompt] = useState("");
  const [notice, setNotice] = useState("");

  const filtered = useMemo(() => tools.filter((tool) => {
    const matchesCategory = active === "All tools" || tool.category === active;
    const text = `${tool.name} ${tool.description}`.toLowerCase();
    return matchesCategory && text.includes(query.toLowerCase());
  }), [active, query]);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!prompt.trim()) return;
    setNotice("Your workspace is ready. Connect an AI provider in the backend to enable live AI responses.");
  }

  return (
    <main className="shell">
      <aside className="sidebar">
        <a className="brand" href="#" aria-label="NextGenAI home"><span className="brand-mark">N</span><span>NextGen<span className="brand-ai">AI</span></span></a>
        <div className="workspace-label">WORKSPACE</div>
        <nav className="side-nav" aria-label="Main navigation">
          <a className="nav-item selected" href="#"><span>▦</span> Overview</a>
          <a className="nav-item" href="#tools"><span>✦</span> AI tools</a>
          <a className="nav-item" href="#projects"><span>▣</span> Projects</a>
          <a className="nav-item" href="#activity"><span>◷</span> Activity</a>
        </nav>
        <div className="sidebar-bottom">
          <div className="plan-card"><div className="plan-icon">✧</div><strong>Your AI workspace</strong><p>One place for ideas, projects, and productivity.</p></div>
          <div className="profile"><div className="avatar">U</div><div><strong>Your account</strong><small>Workspace member</small></div><span className="profile-dots">•••</span></div>
        </div>
      </aside>

      <section className="main">
        <header className="topbar"><div className="mobile-brand"><span className="brand-mark">N</span> NextGenAI</div><div className="breadcrumb">Workspace <span>/</span> Overview</div><div className="top-actions"><button className="icon-button" aria-label="Notifications">♧</button><div className="avatar">U</div></div></header>
        <div className="content">
          <section className="welcome">
            <div><div className="eyebrow"><span className="status-dot" /> YOUR INTELLIGENT WORKSPACE</div><h1>Make room for <span>what’s next.</span></h1><p>Bring your ideas, tools, and work together in one intelligent workspace.</p></div>
            <div className="welcome-orb"><div className="orb-inner">✦</div></div>
          </section>

          <section className="prompt-panel">
            <div className="prompt-heading"><div><span className="sparkle">✦</span><strong>Start with an idea</strong></div><span className="powered-label">AI WORKSPACE</span></div>
            <form onSubmit={handleSubmit}>
              <textarea value={prompt} onChange={(e) => setPrompt(e.target.value)} placeholder="What would you like to create or work on today?" rows={3} />
              <div className="prompt-footer"><span className="prompt-hint">Describe a task, idea, or question</span><button className="primary-button" type="submit">Get started <span>→</span></button></div>
            </form>
            {notice && <p className="notice" role="status">{notice}</p>}
          </section>

          <section id="tools" className="tools-section">
            <div className="section-heading"><div><div className="eyebrow">YOUR TOOLKIT</div><h2>Explore AI tools</h2><p>Choose a workspace to move your work forward.</p></div><input className="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="⌕  Search tools" aria-label="Search tools" /></div>
            <div className="filters">{categories.map((category) => <button key={category} onClick={() => setActive(category)} className={`filter ${active === category ? "active" : ""}`}>{category}</button>)}</div>
            <div className="tool-grid">{filtered.map((tool) => <article className="tool-card" key={tool.name}><div className="tool-card-top"><div className="tool-icon">{tool.icon}</div><span className="tool-category">{tool.category}</span></div><h3>{tool.name}</h3><p>{tool.description}</p><button className="text-link" onClick={() => setNotice(`${tool.name} workspace selected. Connect its service integration to activate it.`)}>Open tool <span>↗</span></button></article>)}</div>
            {filtered.length === 0 && <div className="empty-state">No tools match that search. Try another term.</div>}
          </section>

          <section className="bottom-grid" id="projects">
            <article className="small-panel"><div className="panel-title"><div><div className="eyebrow">KEEP MOVING</div><h2>Recent projects</h2></div><span className="panel-symbol">▣</span></div><p>Your projects will appear here as you create and save work.</p><button className="subtle-button" onClick={() => setNotice("Project creation will be enabled when project storage is connected.")}>＋ New project</button></article>
            <article className="small-panel" id="activity"><div className="panel-title"><div><div className="eyebrow">YOUR WORKSPACE</div><h2>Activity</h2></div><span className="panel-symbol">◷</span></div><p>Your recent workspace activity will be shown here.</p><div className="activity-line"><span className="status-dot" /> Workspace created</div></article>
          </section>
          <footer>© 2026 NextGenAI <span>Built for ideas that move you forward.</span></footer>
        </div>
      </section>
    </main>
  );
}