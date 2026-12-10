import { WorldCanvas } from "@world/3d-engine";

const spaces = [
  { name: "Creator Plaza", category: "Community", status: "Coming soon" },
  { name: "Digital Atelier", category: "Showcase", status: "Coming soon" },
  { name: "World Gallery", category: "Discovery", status: "Coming soon" },
];

export default function App() {
  return (
    <main className="shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="WORLD home">WORLD<span>.</span></a>
        <nav aria-label="Main navigation">
          <a href="#discover">Discover</a>
          <a href="#creators">Creators</a>
          <a href="#about">About</a>
        </nav>
        <button className="connect" type="button">Sign in</button>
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
        <div className="space-grid">
          {spaces.map((space, index) => (
            <article className="space-card" key={space.name}>
              <div className={`card-art art-${index + 1}`}><span>0{index + 1}</span></div>
              <div className="card-meta"><div><h3>{space.name}</h3><p>{space.category}</p></div><span className="coming">{space.status}</span></div>
            </article>
          ))}
        </div>
      </section>
      <footer id="about"><span className="brand">WORLD<span>.</span></span><span>Built for imagination.</span></footer>
    </main>
  );
}
