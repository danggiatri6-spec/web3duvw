import { useMemo, useState } from "react";
import { WorldCanvas } from "@world/3d-engine";

const spaces = [
  { name: "Creator Plaza", category: "Community", status: "Coming soon", description: "A shared meeting place for the WORLD community." },
  { name: "Digital Atelier", category: "Showcase", status: "Coming soon", description: "A studio for original digital experiences." },
  { name: "World Gallery", category: "Discovery", status: "Coming soon", description: "A curated collection of creator-built spaces." },
];

const creators = [
  { name: "Studio North", handle: "@studionorth", focus: "Spatial design", initials: "SN" },
  { name: "Forma Lab", handle: "@formalab", focus: "3D experiences", initials: "FL" },
  { name: "Mira Works", handle: "@miraworks", focus: "Digital art", initials: "MW" },
];

export default function App() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const filteredSpaces = useMemo(() => spaces.filter((space) => {
    const matchesQuery = `${space.name} ${space.description}`.toLowerCase().includes(query.toLowerCase());
    return matchesQuery && (category === "All" || space.category === category);
  }), [query, category]);

  return (
    <main className="shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="WORLD home">WORLD<span>.</span></a>
        <nav aria-label="Main navigation">
          <a href="#discover">Discover</a>
          <a href="#creators">Creators</a>
          <a href="#about">About</a>
        </nav>
        <a className="connect" href="#creator-studio">Creator access</a>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">A universe built by creators</p>
          <h1>Step into<br /><em>new worlds.</em></h1>
          <p className="intro">Discover immersive 3D spaces, meet their creators, and explore a universe that grows with its community.</p>
          <a className="primary" href="#discover">Explore WORLD <span>↗</span></a>
        </div>
        <div className="scene-frame" aria-label="Interactive 3D preview">
          <WorldCanvas />
          <div className="scene-label"><span className="live-dot" /> 3D PREVIEW <small>WORLD / 001</small></div>
        </div>
      </section>

      <section className="discover" id="discover">
        <div className="section-heading">
          <div><p className="eyebrow">THE UNIVERSE</p><h2>Places to explore</h2></div>
          <span className="muted">A first look at what’s coming</span>
        </div>
        <div className="discovery-tools">
          <label className="search-label" htmlFor="space-search">Search spaces</label>
          <input id="space-search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by name or description" />
          <div className="filters" aria-label="Filter by category">
            {["All", "Community", "Showcase", "Discovery"].map((item) => (
              <button type="button" key={item} className={category === item ? "filter active" : "filter"} onClick={() => setCategory(item)} aria-pressed={category === item}>{item}</button>
            ))}
          </div>
        </div>
        <div className="space-grid">
          {filteredSpaces.map((space, index) => (
            <article className="space-card" key={space.name}>
              <div className={`card-art art-${spaces.indexOf(space) + 1}`}><span>0{spaces.indexOf(space) + 1}</span></div>
              <div className="card-meta"><div><h3>{space.name}</h3><p>{space.category}</p></div><span className="coming">{space.status}</span></div>
              <p className="card-description">{space.description}</p>
            </article>
          ))}
          {filteredSpaces.length === 0 && <p className="empty-state">No spaces match this search yet.</p>}
        </div>
      </section>

      <section className="creator-section" id="creators">
        <div className="section-heading">
          <div><p className="eyebrow">THE PEOPLE BEHIND THE WORLDS</p><h2>Meet the creators</h2></div>
          <span className="muted">Creator profiles are coming soon</span>
        </div>
        <div className="creator-grid">
          {creators.map((creator) => (
            <article className="creator-card" key={creator.handle}>
              <div className="creator-avatar" aria-hidden="true">{creator.initials}</div>
              <div><h3>{creator.name}</h3><p>{creator.handle}</p><span>{creator.focus}</span></div>
            </article>
          ))}
        </div>
      </section>

      <section className="creator-cta" id="creator-studio">
        <div><p className="eyebrow">MAKE SOMETHING THAT LASTS</p><h2>Your world starts here.</h2><p>Build a space, share your perspective, and bring your community together.</p></div>
        <button className="primary creator-waitlist" type="button" disabled>Creator waitlist opening soon</button>
      </section>
      <footer id="about"><span className="brand">WORLD<span>.</span></span><span>Built for imagination.</span></footer>
    </main>
  );
}
