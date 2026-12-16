'use client'

import { useEffect, useState } from "react";

// Edit these before going live
const BUSINESS = "Your Business Name";
const EMAIL = "you@example.com";

const SERVICES = [
  ["Custom web applications", "Job tracking, scheduling, customer portals and reporting, built around your process."],
  ["Process automation", "Replace paper forms and manual steps with digital forms and automated workflows."],
  ["APIs and integrations", "Connect payments, accounting, CRMs and other services, or share data securely with partners."],
  ["Database services", "Design, tuning, migration, backups and troubleshooting for SQL Server, MySQL and PostgreSQL."],
  ["Websites", "Fast, easy-to-update sites built with WordPress, React or Next.js."],
  ["Ongoing support", "Monthly plans for updates, monitoring, fixes and improvements."],
];

const STEPS = [
  ["Talk", "We go over what’s slowing you down."],
  ["Plan", "You get a clear scope, price and timeline."],
  ["Build", "You see progress and give feedback along the way."],
  ["Support", "I keep it running and improving."],
];

const CARE = [
  ["Updates and security", "Regular patches to keep your application protected."],
  ["Backups", "Scheduled backups, with checks that they can be restored."],
  ["Monitoring", "Watching for errors and downtime."],
  ["Database care", "Routine maintenance to keep things running smoothly."],
  ["Integration upkeep", "Adjustments when connected services change."],
  ["Small improvements", "Time set aside for tweaks as your needs grow."],
];

const PAGES = [
  ["home", "Home"],
  ["about", "About"],
  ["portfolio", "Portfolio"],
  ["care-plans", "Care plans"],
  ["privacy", "Privacy policy"],
];

// Replace with real projects you have permission to describe
const PROJECTS = [1, 2].map((n) => ({
  title: `[Project ${n} name]`,
  image: "", // Image path or URL, e.g. "/images/project.jpg"
  problem: "[What was slow or manual]",
  built: "[What you built]",
  result: "[What changed for the client]",
}));

const PRIVACY = [
  ["What is collected", "If you email me, I receive your email address and whatever you include in your message."],
  ["How it is used", "I use it to reply to you and to provide services you ask for. I don’t sell it."],
  ["Third parties", "This site loads fonts from Google Fonts, so your browser sends Google your IP address. Email and hosting providers also process data: [list them]."],
  ["How long it is kept", "[How long you keep inquiries]"],
  ["Your choices", "You can ask to see, correct or delete your information by emailing me."],
];

const viewFromHash = () => {
  const id = typeof window !== "undefined" ? window.location.hash.slice(1) : "";
  return PAGES.some(([page]) => page === id) ? id : "home";
};

const FIELDS = [
  ["Customer", "Sample Plumbing Co."],
  ["Job", "Replace water heater"],
  ["Scheduled", "Tuesday, 9:00 AM"],
  ["Status", "Ready to invoice"],
];

const css = `
@import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,800&family=Source+Sans+3:wght@400;600&display=swap');
.lp{--ink:#14284b;--paper:#fff;--mist:#eef2f8;--carbon:#ffe27a;--blue:#2457d6;
  background:var(--paper);color:var(--ink);font:400 1.1rem/1.6 'Source Sans 3',system-ui,sans-serif;width:100%;min-height:100vh;min-height:100dvh;display:flex;flex-direction:column;text-align:left}
.lp *{box-sizing:border-box;margin:0;padding:0}
.lp h1,.lp h2,.lp h3{font-family:'Bricolage Grotesque',system-ui,sans-serif;line-height:1.1}
.lp h1{font-size:clamp(2.3rem,6vw,4rem);font-weight:800}
.lp h2{font-size:2rem;margin-bottom:1.5rem}
.lp h3{font-size:1.25rem;margin-bottom:.35rem}
.lp main{flex:1;display:flex;flex-direction:column}
.lp main>section:last-child{flex-grow:1}
.lp .wrap{width:100%;padding:clamp(2.5rem,6vw,6rem) clamp(1.25rem,6vw,8rem)}
.lp header{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:1rem;width:100%;padding:1.25rem clamp(1.25rem,6vw,8rem)}
.lp .hero{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,420px),1fr));gap:3rem;align-items:center}
.lp .lead{margin:1.25rem 0 2rem;max-width:34rem}
.lp .btn{display:inline-block;background:var(--blue);color:#fff;text-decoration:none;font-weight:600;padding:.8rem 1.4rem;border-radius:6px}
.lp img{max-width:100%}
.lp h1,.lp h3,.lp p,.lp .row span{overflow-wrap:anywhere}
.lp a:focus-visible,.lp button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
.lp .tabs{display:flex;gap:.5rem;margin-bottom:1rem}
.lp .tabs button{font:600 1rem 'Source Sans 3',system-ui,sans-serif;color:var(--ink);background:var(--mist);border:0;border-radius:99px;padding:.5rem 1.1rem;cursor:pointer}
.lp .tabs button[aria-pressed="true"]{background:var(--ink);color:#fff}
.lp .sheet{min-height:21rem;padding:1.75rem}
.lp .before{background:var(--carbon);transform:rotate(-1.5deg);box-shadow:8px 8px 0 #f3c9d2}
.lp .after{background:var(--mist);border-radius:12px;border:2px solid var(--ink)}
.lp .row{display:flex;justify-content:space-between;gap:1rem;padding:.7rem 0;border-bottom:1px solid #14284b55}
.lp .before .row span:last-child{font-family:'Comic Sans MS','Segoe Print',cursive}
.lp .note{margin-top:1rem;font-weight:600}
.lp .band{background:var(--mist)}
.lp .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:2rem}
.lp .grid article{border-top:3px solid var(--ink);padding-top:1rem}
.lp ol{list-style-position:inside}
.lp ol li{font:800 1.25rem 'Bricolage Grotesque',system-ui,sans-serif}
.lp ol li p{font:400 1.05rem 'Source Sans 3',system-ui,sans-serif;margin-top:.4rem}
.lp .cta{background:var(--ink);color:#fff}
.lp .cta p{margin:0 0 1.75rem;max-width:36rem}
.lp .cta .btn{background:var(--carbon);color:var(--ink)}
.lp .cta a:focus-visible{outline-color:#fff}
.lp .thumb{display:flex;align-items:center;justify-content:center;width:100%;aspect-ratio:16/9;object-fit:cover;
  background:var(--mist);border-radius:8px;margin:.75rem 0 1rem}
.lp nav{display:flex;align-items:center;gap:1.25rem;flex-wrap:wrap}
.lp .link{color:var(--ink);font-weight:600;text-underline-offset:4px}
.lp .link[aria-current="page"]{text-decoration-thickness:3px}
@media (max-width:640px){
  .lp .btn{text-align:center}
  .lp main .btn{display:block;width:100%}
}
.lp .menu-btn{display:none;font:600 1rem 'Source Sans 3',system-ui,sans-serif;color:var(--ink);background:var(--mist);
  border:0;border-radius:6px;padding:.65rem 1rem;cursor:pointer}
@media (max-width:900px){
  .lp .menu-btn{display:block}
  .lp nav{display:none;width:100%;flex-direction:column;align-items:stretch;gap:0}
  .lp nav.open{display:flex}
  .lp nav .link{padding:.8rem 0;border-bottom:1px solid var(--mist)}
  .lp nav .btn{margin-top:1rem;text-align:center}
}
`;

export default function LandingPage() {
  const [after, setAfter] = useState(false);
  const [view, setView] = useState(viewFromHash);

  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event) => event.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  useEffect(() => setMenuOpen(false), [view]);

  useEffect(() => {
    const sync = () => setView(viewFromHash());
    window.addEventListener("popstate", sync);
    window.addEventListener("hashchange", sync);
    return () => {
      window.removeEventListener("popstate", sync);
      window.removeEventListener("hashchange", sync);
    };
  }, []);

  const go = (next) => (event) => {
    event.preventDefault();
    setView(next);
    setMenuOpen(false);
    try {
      window.history.pushState(null, "", `#${next}`);
    } catch {
      // Some sandboxed previews block history changes
    }
    window.scrollTo(0, 0);
  };

  const contact = `mailto:${EMAIL}?subject=Free%20consultation`;

  return (
    <div className="lp">
      <style>{css}</style>
      <header>
        <h3>{BUSINESS}</h3>
        <button type="button" className="menu-btn" aria-expanded={menuOpen}
          aria-controls="site-nav" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? "✕ Close" : "☰ Menu"}
        </button>
        <nav id="site-nav" className={menuOpen ? "open" : undefined}>
          {PAGES.map(([id, label]) => (
            <a key={id} className="link" href={`#${id}`} onClick={go(id)}
              aria-current={view === id ? "page" : undefined}>{label}</a>
          ))}
          <a className="btn" href={contact}>Email me</a>
        </nav>
      </header>

      {view === "about" && (
      <main>
        <section className="wrap">
          <h1>About</h1>
          <p className="lead">
            I’m [Your name], a software developer with more than 15 years of experience
            building business applications and working with databases.
          </p>
          <p className="lead">
            I like turning slow, manual work into software people can rely on. When you
            work with me, you talk directly to the person building your project.
          </p>
          <a className="btn" href={contact}>Schedule a free consultation</a>
        </section>
      </main>
      )}

      {view === "portfolio" && (
      <main>
        <section className="wrap">
          <h1>Portfolio</h1>
          <div className="grid" style={{ marginTop: "2rem" }}>
            {PROJECTS.map((project) => (
              <article key={project.title}>
                <h3>{project.title}</h3>
                {project.image ? (
                  <img className="thumb" src={project.image} alt={`Screenshot of ${project.title}`} />
                ) : (
                  <div className="thumb">Thumbnail image</div>
                )}
                <p><strong>Problem:</strong> {project.problem}</p>
                <p><strong>Solution:</strong> {project.built}</p>
                <p><strong>Result:</strong> {project.result}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
      )}

      {view === "privacy" && (
      <main>
        <section className="wrap">
          <h1>Privacy policy</h1>
          <p className="lead">{BUSINESS}. Last updated [date].</p>
          {PRIVACY.map(([title, text]) => (
            <div key={title} style={{ maxWidth: "40rem", marginBottom: "1.5rem" }}>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
          <a className="link" href={contact}>Contact me about privacy</a>
        </section>
      </main>
      )}

      {view === "care-plans" && (
      <main>
        <section className="wrap">
          <h1>Care plans</h1>
          <p className="lead">
            Your software should keep working long after launch. A monthly care plan
            keeps it secure, backed up and up to date, so you can focus on your business.
          </p>
          <div className="grid">
            {CARE.map(([title, text]) => (
              <article key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
          <p className="lead">
            Every application is different, so we’ll choose the level of support that
            fits yours. Coverage varies by plan.
          </p>
          <a className="btn" href={`mailto:${EMAIL}?subject=Care%20plans`}>Ask about care plans</a>
        </section>
      </main>
      )}

      {view === "home" && (
      <main>
        <section className="wrap hero">
          <div>
            <h1>Software that works the way your business does</h1>
            <p className="lead">
              I turn paperwork, spreadsheets and disconnected systems into reliable
              applications that save your team time.
            </p>
            <a className="btn" href={contact}>Schedule a free consultation</a>
          </div>

          <div>
            <div className="tabs">
              <button aria-pressed={!after} onClick={() => setAfter(false)}>On paper</button>
              <button aria-pressed={after} onClick={() => setAfter(true)}>As software</button>
            </div>
            <div className={`sheet ${after ? "after" : "before"}`} aria-live="polite">
              <h3>{after ? "Job #1042" : "Work order"}</h3>
              {FIELDS.map(([label, value]) => (
                <div className="row" key={label}>
                  <span>{label}</span>
                  <span>{value}</span>
                </div>
              ))}
              <p className="note">
                {after
                  ? "Entered once. The office and the field see the same record."
                  : "Retyped into a spreadsheet, then again for the invoice."}
              </p>
            </div>
          </div>
        </section>

        <section className="band">
          <div className="wrap">
            <h2>Services</h2>
            <div className="grid">
              {SERVICES.map(([title, text]) => (
                <article key={title}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="wrap">
          <h2>How it works</h2>
          <ol className="grid">
            {STEPS.map(([title, text]) => (
              <li key={title}>
                {title}
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="cta">
          <div className="wrap">
            <h2>Tell me what you’re still doing by hand</h2>
            <p>
              More than 15 years of building business software. You work directly with
              the developer, from the first conversation through launch and beyond.
            </p>
            <a className="btn" href={contact}>Schedule a free consultation</a>
          </div>
        </section>
      </main>
      )}
    </div>
  );
}
