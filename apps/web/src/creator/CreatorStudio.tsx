import "./CreatorStudio.css";

const workflow = [
  { number: "01", title: "Create a world", description: "Start with a scene and add your first 3D assets." },
  { number: "02", title: "Prepare assets", description: "Upload models and review processing results." },
  { number: "03", title: "Submit for review", description: "Check your listing details before moderation." },
  { number: "04", title: "Publish", description: "Approved worlds can appear in public discovery." },
];

export function CreatorStudio() {
  return (
    <main className="creator-studio">
      <aside className="studio-sidebar">
        <a className="studio-brand" href="/">WORLD<span>.</span></a>
        <p className="studio-overline">CREATOR WORKSPACE</p>
        <nav aria-label="Creator workspace navigation">
          <a className="studio-nav-active" href="#overview">Overview</a>
          <a href="#worlds">My worlds</a>
          <a href="#assets">Asset library</a>
          <a href="#publishing">Publishing</a>
          <a href="#profile">Profile</a>
        </nav>
        <a className="studio-back" href="/">← Back to discovery</a>
      </aside>
      <section className="studio-main" id="overview">
        <header className="studio-header">
          <div><p className="studio-overline">YOUR CREATOR SPACE</p><h1>Creator overview</h1><p>Build, organize and publish your worlds.</p></div>
          <span className="studio-status">Workspace preview</span>
        </header>
        <div className="studio-notice" role="status">
          <strong>Creator tools are in development.</strong>
          <span>Uploads, account verification and publishing actions are not enabled in this preview.</span>
        </div>
        <section className="studio-metrics" aria-label="Workspace summary">
          <article><span>WORLDS</span><strong>—</strong><small>No worlds yet</small></article>
          <article><span>ASSETS</span><strong>—</strong><small>Asset library not connected</small></article>
          <article><span>LISTINGS</span><strong>—</strong><small>Nothing submitted</small></article>
        </section>
        <section className="studio-panel" id="worlds">
          <div className="studio-panel-heading"><div><p className="studio-overline">YOUR PROJECTS</p><h2>My worlds</h2></div><button type="button" disabled>New world · coming soon</button></div>
          <div className="studio-empty"><div className="studio-empty-icon">◇</div><h3>Your first world starts here</h3><p>Create a 3D space, add assets and prepare it for the WORLD community.</p></div>
        </section>
        <div className="studio-lower">
          <section className="studio-panel" id="assets"><p className="studio-overline">CONTENT LIBRARY</p><h2>Asset library</h2><p className="studio-muted">GLB/GLTF models, textures and media will be managed here after secure upload processing is implemented.</p><button type="button" disabled>Upload asset · coming soon</button></section>
          <section className="studio-panel" id="profile"><p className="studio-overline">CREATOR IDENTITY</p><h2>Profile setup</h2><p className="studio-muted">Your public creator profile will be separate from account credentials and verification status.</p><button type="button" disabled>Edit profile · coming soon</button></section>
        </div>
        <section className="studio-panel" id="publishing">
          <p className="studio-overline">FROM IDEA TO DISCOVERY</p><h2>Publishing workflow</h2>
          <ol className="studio-workflow">{workflow.map((step) => <li key={step.number}><span>{step.number}</span><div><strong>{step.title}</strong><p>{step.description}</p></div></li>)}</ol>
        </section>
      </section>
    </main>
  );
}

export default CreatorStudio;
