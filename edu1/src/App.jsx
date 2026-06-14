import { useState } from "react";

const NAV_LINKS_LEFT = ["About", "Technologies", "Products", "Discover"];
const NAV_LINKS_RIGHT = ["Team", "Pricing", "Buy Premium"];

const FEATURE_CARDS_ROW1 = [
  { title: "Write an attractive hero title for your website", url: "https://zeltalabs.com/" },
  { title: "Generate social media captions instantly", url: "https://promptverse.ai/" },
  { title: "Summarize any document or article", url: "https://zeltalabs.com/" },
  { title: "Create product descriptions that convert", url: "https://promptverse.ai/" },
  { title: "Write professional emails in seconds", url: "https://zeltalabs.com/" },
  { title: "Brainstorm creative ideas on any topic", url: "https://promptverse.ai/" },
];

const FEATURE_CARDS_ROW2 = [
  { title: "Generate SEO-optimized blog posts", url: "https://zeltalabs.com/" },
  { title: "Automate repetitive writing tasks", url: "https://promptverse.ai/" },
  { title: "Extract key insights from any URL", url: "https://zeltalabs.com/" },
  { title: "Build stunning landing page copy", url: "https://promptverse.ai/" },
  { title: "Translate content into any language", url: "https://zeltalabs.com/" },
  { title: "Rewrite and improve existing content", url: "https://promptverse.ai/" },
];

const FEATURE_CARDS_ROW3 = [
  { title: "Create AI-powered image prompts", url: "https://zeltalabs.com/" },
  { title: "Write code snippets and scripts", url: "https://promptverse.ai/" },
  { title: "Draft legal documents and contracts", url: "https://zeltalabs.com/" },
  { title: "Generate ad copy that performs", url: "https://promptverse.ai/" },
  { title: "Craft compelling video scripts", url: "https://zeltalabs.com/" },
  { title: "Produce podcast show notes fast", url: "https://promptverse.ai/" },
];

const TRENDING_PROMPTS = [
  { q: '"Explain quantum computing in simple terms"', note: "Remembers what user said earlier in the conversation." },
  { q: '"Explain quantum computing in simple terms"', note: "May occasionally generate incorrect information." },
  { q: '"Got any creative ideas for a 10 year old\'s birthday?"', note: "Allows user to provide follow-up corrections." },
  { q: '"Got any creative ideas for a 10 year old\'s birthday?"', note: "May occasionally produce harmful instructions or biased content." },
  { q: '"How do I make an HTTP request in Javascript?"', note: "Trained to decline inappropriate requests." },
  { q: '"How do I make an HTTP request in Javascript?"', note: "Limited knowledge of world and events after 2021." },
];

const CHAT_ITEMS = ["AI Chat Tool Ethics", "AI Chat Tool Impact Writing", "New chat"];

const MORE_FEATURES = [
  { title: "Write mails and replies", desc: "We are visionaries. We will tell you everything you need about the market at the moment, but also predict how the cost of housing and your area will change in a few years." },
  { title: "Read pdf and attachments", desc: "We do not want to sell you any specific object, our goal is to find the \"right\" apartment for you and remain partners for many years." },
  { title: "Scans Images", desc: "We provide a full range of services for the purchase and sale of real estate, from searching for an object and ending with paperwork." },
  { title: "Write codes & programs", desc: "The housing should make your life better. Therefore, when selecting real estate, we carefully learn your request and find only what is ideal." },
  { title: "Research", desc: "We have more than 130 objects in our portfolio, but for you we will make an individual selection with only suitable options." },
  { title: "Automation", desc: "Whether it's the legal execution of a transaction, interior design or the technical details of a building, our brokers will tell you everything." },
];

const FOOTER_NAV = ["Schedule", "Courses", "Pricing", "Payment", "Study In Spain", "Books"];
const FOOTER_NAV2 = ["About school", "Gallery", "News", "Contacts"];

const Star = ({ style }) => (
  <svg style={style} width="16" height="16" viewBox="0 0 16 16" fill="white">
    <path d="M8 0 L9 7 L16 8 L9 9 L8 16 L7 9 L0 8 L7 7 Z" />
  </svg>
);

export default function App() {
  const [activeChat, setActiveChat] = useState("AI Chat Tool Ethics");
  const [isPaused, setIsPaused] = useState(false);
  const [hovDownloadHero, setHovDownloadHero] = useState(false);
  const [hovDownloadNav, setHovDownloadNav] = useState(false);

  return (
    <div style={{ background: "#000", color: "#fff", fontFamily: "'Inter', 'Helvetica Neue', Arial, sans-serif", minHeight: "100vh", overflowX: "hidden" }}>

      <style>{`
        @keyframes scrollLeft {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @keyframes scrollRight {
          from { transform: translateX(-50%); }
          to { transform: translateX(0); }
        }
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          30% { transform: translateY(-5px); }
          60% { transform: translateY(-2px); }
        }
        .dl-btn {
          background: #fff;
          border: none;
          border-radius: 28px;
          color: #000;
          font-size: 15px;
          font-weight: 600;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 0px;
          overflow: hidden;
          transition: transform 0.2s ease, box-shadow 0.2s ease, gap 0.25s ease, padding 0.25s ease;
          padding: 14px 28px;
        }
        .dl-btn:hover {
          transform: scale(1.06);
          box-shadow: 0 4px 24px rgba(255,255,255,0.18);
          gap: 10px;
          padding: 14px 32px;
          animation: bounce 0.5s ease;
        }
        .dl-btn .arrow {
          opacity: 0;
          transform: translateX(-6px);
          transition: opacity 0.25s ease, transform 0.25s ease;
          font-size: 17px;
        }
        .dl-btn:hover .arrow {
          opacity: 1;
          transform: translateX(0);
        }
        .dl-btn-sm {
          background: #fff;
          color: #000;
          border: none;
          border-radius: 24px;
          font-weight: 600;
          font-size: 14px;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 0px;
          overflow: hidden;
          transition: transform 0.2s ease, box-shadow 0.2s ease, gap 0.25s ease, padding 0.25s ease;
          padding: 10px 24px;
        }
        .dl-btn-sm:hover {
          transform: scale(1.06);
          box-shadow: 0 4px 20px rgba(255,255,255,0.15);
          gap: 8px;
          padding: 10px 28px;
          animation: bounce 0.5s ease;
        }
        .dl-btn-sm .arrow {
          opacity: 0;
          transform: translateX(-6px);
          transition: opacity 0.25s ease, transform 0.25s ease;
          font-size: 15px;
        }
        .dl-btn-sm:hover .arrow {
          opacity: 1;
          transform: translateX(0);
        }
      `}</style>

      {/* NAV */}
      <nav style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 40px", borderBottom: "1px solid rgba(255,255,255,0.08)", position: "sticky", top: 0, zIndex: 100, background: "#111" }}>
        <div style={{ display: "flex", gap: 32 }}>
          {NAV_LINKS_LEFT.map(l => <a key={l} href="#" style={{ color: "rgba(255,255,255,0.7)", fontSize: 14, textDecoration: "none" }}>{l}</a>)}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ background: "#fff", borderRadius: "50%", width: 28, height: 28, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ color: "#000", fontSize: 16, fontWeight: 700 }}>+</span>
          </div>
          <span style={{ fontWeight: 600, fontSize: 16 }}>Promptverse AI</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          {NAV_LINKS_RIGHT.map(l => <a key={l} href="#" style={{ color: "rgba(255,255,255,0.7)", fontSize: 14, textDecoration: "none" }}>{l}</a>)}
          <button className="dl-btn-sm"><span>Get Started</span><span className="arrow">→</span></button>
        </div>
      </nav>

      {/* HERO */}
      <section style={{ position: "relative", minHeight: "90vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", overflow: "hidden", padding: "80px 20px" }}>
        <Star style={{ position: "absolute", top: "12%", left: "8%" }} />
        <Star style={{ position: "absolute", top: "22%", left: "32%" }} />
        <Star style={{ position: "absolute", top: "14%", right: "18%" }} />
        <Star style={{ position: "absolute", top: "38%", left: "18%" }} />
        <Star style={{ position: "absolute", top: "38%", right: "8%" }} />
        <Star style={{ position: "absolute", bottom: "22%", right: "6%" }} />
        <Star style={{ position: "absolute", bottom: "28%", left: "8%" }} />
        <div style={{ position: "absolute", bottom: 0, left: "50%", transform: "translateX(-50%)", width: 600, height: 400, background: "radial-gradient(ellipse at center bottom, rgba(255,255,255,0.12) 0%, transparent 70%)", pointerEvents: "none" }} />
        <p style={{ fontSize: 13, color: "rgba(255,255,255,0.6)", marginBottom: 16, letterSpacing: 1 }}>Promptverse AI</p>
        <h1 style={{ fontSize: 72, fontWeight: 400, lineHeight: 1.05, margin: "0 0 28px", maxWidth: 700 }}>
          Find Inspiration.<br />
          Create, Generate,<br />
          Produce &amp; Automate.
        </h1>
        <p style={{ fontSize: 14, color: "rgba(255,255,255,0.55)", maxWidth: 480, lineHeight: 1.7, marginBottom: 40 }}>
          Welcome to PromptVerse. Effortlessly create content, explore endless prompts, and stay ahead with real-time trends. Automate emails, social media, and more while our AI extracts knowledge from any document or URL. Experience a stunning, futuristic design that boosts productivity.
        </p>
        <div style={{ display: "flex", gap: 16 }}>
          <button style={{ background: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.3)", borderRadius: 28, padding: "14px 28px", color: "#fff", fontSize: 15, cursor: "pointer", backdropFilter: "blur(8px)" }}>Start Generating ✨</button>
          <button className="dl-btn"><span>Download</span><span className="arrow">→</span></button>
        </div>
        <div style={{ position: "absolute", bottom: 0, left: "50%", transform: "translateX(-50%)", width: 0, height: 0, borderLeft: "60px solid transparent", borderRight: "60px solid transparent", borderBottom: "80px solid rgba(255,255,255,0.04)" }} />
      </section>

      {/* CREATE MORE */}
      <section style={{ padding: "100px 40px", textAlign: "center", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        <h2 style={{ fontSize: 40, fontWeight: 400, marginBottom: 16 }}>Create more with Promptverse</h2>
        <p style={{ fontSize: 14, color: "rgba(255,255,255,0.5)", maxWidth: 540, margin: "0 auto 60px", lineHeight: 1.7 }}>
          Discover endless creativity with PromptVerse. Generate diverse content effortlessly using prompts. Stay updated with real-time trends, automate tasks, and extract insights from any document or URL. All within a sleek, futuristic design. Create more, effortlessly.
        </p>

        {/* MARQUEE - 3 rows */}
        {[
          { cards: FEATURE_CARDS_ROW1, anim: "scrollLeft 32s linear infinite", reverse: false },
          { cards: FEATURE_CARDS_ROW2, anim: "scrollRight 26s linear infinite", reverse: true },
          { cards: FEATURE_CARDS_ROW3, anim: "scrollLeft 36s linear infinite", reverse: false },
        ].map((row, rowIdx) => (
          <div key={rowIdx} style={{ overflow: "hidden", maxWidth: 900, margin: "0 auto 12px" }}>
            <div
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              style={{
                display: "flex",
                gap: 12,
                width: "max-content",
                animation: row.anim,
                animationPlayState: isPaused ? "paused" : "running",
              }}
            >
              {[...row.cards, ...row.cards].map((card, i) => (
                <div key={i} style={{
                  background: "#111",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: 12,
                  padding: "18px 20px 14px",
                  width: 260,
                  flexShrink: 0,
                  height: 80,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  gap: 6,
                }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                    <p style={{ fontSize: 13, color: "#fff", fontWeight: 500, margin: 0, lineHeight: 1.5, flex: 1 }}>{card.title}</p>
                    <span style={{ color: "rgba(255,255,255,0.4)", fontSize: 16, marginLeft: 8 }}>↗</span>
                  </div>
                  <a href="#" style={{ color: "#4a9eff", fontSize: 12, textDecoration: "none" }}>{card.url}</a>
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>

      {/* TRENDING PROMPTS */}
      <section style={{ padding: "100px 40px", textAlign: "center", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        <h2 style={{ fontSize: 40, fontWeight: 400, marginBottom: 16 }}>See Trending Prompts</h2>
        <p style={{ fontSize: 14, color: "rgba(255,255,255,0.5)", maxWidth: 540, margin: "0 auto 32px", lineHeight: 1.7 }}>
          Discover endless creativity with PromptVerse. Generate diverse content effortlessly using prompts. Stay updated with real-time trends, automate tasks, and extract insights from any document or URL. All within a sleek, futuristic design. Create more, effortlessly.
        </p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", marginBottom: 60 }}>
          <button style={{ background: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.3)", borderRadius: 28, padding: "12px 24px", color: "#fff", fontSize: 14, cursor: "pointer" }}>Start Generating ✨</button>
          <button style={{ background: "#fff", border: "none", borderRadius: 28, padding: "12px 24px", color: "#000", fontSize: 14, fontWeight: 600, cursor: "pointer" }}>Download</button>
        </div>

        <div style={{ background: "#0d0d0d", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 16, maxWidth: 820, margin: "0 auto", overflow: "hidden", display: "flex" }}>
          <div style={{ width: 220, background: "#111", borderRight: "1px solid rgba(255,255,255,0.08)", padding: "20px 0", flexShrink: 0, textAlign: "left" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "0 16px 20px" }}>
              <div style={{ background: "#fff", borderRadius: "50%", width: 22, height: 22, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <span style={{ color: "#000", fontSize: 12, fontWeight: 700 }}>+</span>
              </div>
              <span style={{ fontWeight: 600, fontSize: 13 }}>Promptverse AI</span>
            </div>
            <div style={{ padding: "0 12px 16px" }}>
              <button style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 8, padding: "8px 14px", color: "#fff", fontSize: 12, cursor: "pointer", width: "100%", textAlign: "left" }}>+ New chat</button>
            </div>
            {CHAT_ITEMS.map(item => (
              <div key={item} onClick={() => setActiveChat(item)} style={{ padding: "8px 16px", fontSize: 11, color: activeChat === item ? "#fff" : "rgba(255,255,255,0.5)", cursor: "pointer", display: "flex", alignItems: "center", gap: 8, background: activeChat === item ? "rgba(255,255,255,0.08)" : "transparent" }}>
                <span style={{ fontSize: 13 }}>💬</span> {item}
              </div>
            ))}
            <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", marginTop: "auto", paddingTop: 16 }}>
              {["Community", "Light mode", "My account", "Updates & FAQ", "Log out"].map(item => (
                <div key={item} style={{ padding: "7px 16px", fontSize: 11, color: "rgba(255,255,255,0.5)", cursor: "pointer" }}>{item}</div>
              ))}
            </div>
          </div>

          <div style={{ flex: 1, padding: 20, textAlign: "left" }}>
            <div style={{ background: "rgba(255,255,255,0.05)", borderRadius: 8, padding: "10px 14px", marginBottom: 20, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <span style={{ fontSize: 12, color: "rgba(255,255,255,0.4)" }}>Search Prompts</span>
              <span style={{ fontSize: 14, color: "rgba(255,255,255,0.3)" }}>🔍</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
              <span style={{ color: "#4a9eff", fontSize: 14 }}>✦</span>
              <span style={{ fontWeight: 600, fontSize: 14 }}>Trending Prompts</span>
              <span style={{ fontSize: 11, color: "rgba(255,255,255,0.3)", marginLeft: "auto" }}>Promptverse AI &gt; Community &gt; Trending prompts</span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
              {TRENDING_PROMPTS.map((p, i) => (
                <div key={i} style={{ background: "rgba(255,255,255,0.05)", borderRadius: 8, padding: "10px 12px" }}>
                  <p style={{ fontSize: 11, fontWeight: 600, color: "#fff", margin: "0 0 6px" }}>{p.q}</p>
                  <p style={{ fontSize: 10, color: "rgba(255,255,255,0.45)", margin: 0, lineHeight: 1.4 }}>{p.note}</p>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 14, fontSize: 11, color: "rgba(255,255,255,0.4)", textAlign: "center" }}>1 2 3 4 … &gt;</div>
          </div>
        </div>
      </section>

      {/* AI IMAGES */}
      <section style={{ padding: "100px 40px", textAlign: "center", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        <h2 style={{ fontSize: 40, fontWeight: 400, marginBottom: 16 }}>Images like never seen before</h2>
        <p style={{ fontSize: 14, color: "rgba(255,255,255,0.5)", maxWidth: 540, margin: "0 auto 60px", lineHeight: 1.7 }}>
          Discover endless creativity with PromptVerse. Generate diverse content effortlessly using prompts. Stay updated with real-time trends, automate tasks, and extract insights from any document or URL. All within a sleek, futuristic design. Create more, effortlessly.
        </p>
        <div style={{ background: "#0d0d0d", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 16, padding: 20, maxWidth: 820, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gridTemplateRows: "200px 200px", gap: 8 }}>
            <div style={{ gridRow: "1 / 3", borderRadius: 10, overflow: "hidden", background: "#222" }}>
              <img src="https://images.unsplash.com/photo-1614741118887-7a4ee193a5fa?w=600&q=80" alt="abstract" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
            <div style={{ borderRadius: 10, overflow: "hidden", background: "#222" }}>
              <img src="https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=400&q=80" alt="corridor" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
            <div style={{ borderRadius: 10, overflow: "hidden", background: "#222" }}>
              <img src="https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=400&q=80" alt="mossy" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
            <div style={{ borderRadius: 10, overflow: "hidden", background: "#222" }}>
              <img src="https://images.unsplash.com/photo-1557672172-298e090bd0f1?w=400&q=80" alt="spheres" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
            <div style={{ borderRadius: 10, overflow: "hidden", background: "#222" }}>
              <img src="https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?w=400&q=80" alt="crystal" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
          </div>
        </div>
      </section>

      {/* AUDIO */}
      <section style={{ padding: "100px 40px", textAlign: "center", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        <h2 style={{ fontSize: 40, fontWeight: 400, marginBottom: 16 }}>Generate audio and music</h2>
        <p style={{ fontSize: 14, color: "rgba(255,255,255,0.5)", maxWidth: 540, margin: "0 auto 60px", lineHeight: 1.7 }}>
          Discover endless creativity with PromptVerse. Generate diverse content effortlessly using prompts. Stay updated with real-time trends, automate tasks, and extract insights from any document or URL. All within a sleek, futuristic design. Create more, effortlessly.
        </p>
        <div style={{ background: "#111", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 16, maxWidth: 820, margin: "0 auto", overflow: "hidden", display: "flex" }}>
          <div style={{ flex: 1, padding: "48px 40px", textAlign: "left" }}>
            <h3 style={{ fontSize: 28, fontWeight: 400, lineHeight: 1.3, marginBottom: 24 }}>Enhance Your Projects with Ultra-Realistic AI Voices</h3>
            <p style={{ fontSize: 13, color: "rgba(255,255,255,0.6)", marginBottom: 12, lineHeight: 1.6 }}>Create engaging voice content with unique AI Voices perfect for your audience.</p>
            <p style={{ fontSize: 13, color: "rgba(255,255,255,0.6)", marginBottom: 12, lineHeight: 1.6 }}>Generate Conversational, Long-form or Short-form Voice Content With Consistent Quality and Performances.</p>
            <p style={{ fontSize: 13, color: "rgba(255,255,255,0.6)", marginBottom: 28, lineHeight: 1.6 }}>Secure and Private Voice Generations with Full Commercial and Copyrights</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              {["Train voice models", "Text-to-speech", "AI voice generation", "AI music production", "AI Composition"].map(tag => (
                <button key={tag} style={{ background: "transparent", border: "1px solid rgba(255,255,255,0.25)", borderRadius: 20, padding: "8px 16px", color: "#fff", fontSize: 12, cursor: "pointer" }}>{tag}</button>
              ))}
              <button style={{ background: "#fff", border: "none", borderRadius: 20, padding: "8px 20px", color: "#000", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>Generate now</button>
            </div>
          </div>
          <div style={{ width: 340, flexShrink: 0, position: "relative", background: "#1a1a1a" }}>
            <img src="https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400&q=80" alt="music" style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.7 }} />
            <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <div style={{ width: 64, height: 64, borderRadius: "50%", background: "rgba(255,255,255,0.9)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
                <span style={{ fontSize: 24, marginLeft: 4 }}>▶</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MORE FEATURES */}
      <section style={{ padding: "80px 80px 60px", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        <p style={{ fontSize: 22, color: "rgba(255,255,255,0.35)", marginBottom: 8, fontWeight: 400 }}>More features</p>
        <h2 style={{ fontSize: 36, fontWeight: 400, marginBottom: 4 }}>
          <span style={{ color: "#fff" }}>Promptverse AI</span>
          <span style={{ color: "rgba(255,255,255,0.4)" }}> offers  to an individual</span>
        </h2>
        <hr style={{ border: "none", borderTop: "1px solid rgba(255,255,255,0.15)", margin: "28px 0 48px" }} />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "40px 60px" }}>
          {MORE_FEATURES.map((f, i) => (
            <div key={i}>
              <h4 style={{ fontWeight: 600, fontSize: 14, marginBottom: 10 }}>{f.title}</h4>
              <p style={{ fontSize: 12, color: "rgba(255,255,255,0.45)", lineHeight: 1.7, margin: 0 }}>{f.desc}</p>
            </div>
          ))}
        </div>

        <div style={{ position: "relative", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 20, padding: "60px 40px", textAlign: "center", marginTop: 80, overflow: "hidden" }}>
          <Star style={{ position: "absolute", top: 28, left: 32, width: 32, height: 32, opacity: 0.5 }} />
          <Star style={{ position: "absolute", top: 44, left: 48, width: 14, height: 14, opacity: 0.3 }} />
          <Star style={{ position: "absolute", top: 24, right: 36, width: 32, height: 32, opacity: 0.5 }} />
          <Star style={{ position: "absolute", bottom: 28, right: 80, width: 18, height: 18, opacity: 0.4 }} />
          <div style={{ position: "absolute", top: 20, left: 60, width: 60, height: 60, opacity: 0.08 }}>
            <svg viewBox="0 0 60 60" fill="white"><polygon points="30,0 60,60 0,60" /></svg>
          </div>
          <div style={{ position: "absolute", top: 30, left: 80, width: 30, height: 30, opacity: 0.05 }}>
            <svg viewBox="0 0 30 30" fill="white"><polygon points="15,0 30,30 0,30" /></svg>
          </div>
          <h3 style={{ fontSize: 32, fontWeight: 400, marginBottom: 8 }}>Promptverse has no limitation.</h3>
          <p style={{ fontSize: 24, fontWeight: 400, marginBottom: 36, color: "rgba(255,255,255,0.85)" }}>Get Started in a journey with promptverse.</p>
          <button style={{ background: "#fff", border: "none", borderRadius: 28, padding: "14px 32px", color: "#000", fontSize: 14, fontWeight: 600, cursor: "pointer" }}>Create an Account</button>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ borderTop: "1px solid rgba(255,255,255,0.08)", padding: "48px 80px 32px", marginTop: 40 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 40, marginBottom: 48 }}>
          <div style={{ display: "flex", gap: 40 }}>
            <div>
              <p style={{ fontSize: 13, fontWeight: 600, marginBottom: 16, color: "rgba(255,255,255,0.5)" }}>Navigation</p>
              {FOOTER_NAV.map(l => <p key={l} style={{ fontSize: 13, color: "rgba(255,255,255,0.7)", marginBottom: 10 }}><a href="#" style={{ color: "inherit", textDecoration: "none" }}>{l}</a></p>)}
            </div>
            <div style={{ marginTop: 30 }}>
              {FOOTER_NAV2.map(l => <p key={l} style={{ fontSize: 13, color: "rgba(255,255,255,0.7)", marginBottom: 10 }}><a href="#" style={{ color: "inherit", textDecoration: "none" }}>{l}</a></p>)}
            </div>
          </div>

          <div>
            <p style={{ fontSize: 13, fontWeight: 600, marginBottom: 16, color: "rgba(255,255,255,0.5)" }}>Contact us</p>
            <p style={{ fontSize: 13, color: "rgba(255,255,255,0.7)", marginBottom: 6 }}>+1 (406) 555-0120</p>
            <p style={{ fontSize: 13, color: "rgba(255,255,255,0.7)", marginBottom: 20 }}>+1 (480) 555-0103</p>
            <p style={{ fontSize: 13, color: "rgba(255,255,255,0.7)", marginBottom: 20 }}>hellp@promptverse.com</p>
            <p style={{ fontSize: 13, fontWeight: 600, marginBottom: 12, color: "rgba(255,255,255,0.5)" }}>Follow us</p>
            <div style={{ display: "flex", gap: 10 }}>
              {["f", "G+", "📷", "▶"].map((s, i) => (
                <div key={i} style={{ width: 36, height: 36, borderRadius: "50%", background: "rgba(255,255,255,0.08)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, cursor: "pointer" }}>{s}</div>
              ))}
            </div>
          </div>

          <div>
            <p style={{ fontSize: 13, fontWeight: 600, marginBottom: 12, color: "rgba(255,255,255,0.5)" }}>Let's chat</p>
            <div style={{ display: "flex", gap: 10, marginBottom: 28 }}>
              {["📞", "✈️", "💬"].map((s, i) => (
                <div key={i} style={{ width: 36, height: 36, borderRadius: "50%", background: "rgba(255,255,255,0.08)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, cursor: "pointer" }}>{s}</div>
              ))}
            </div>
            <p style={{ fontSize: 13, fontWeight: 600, marginBottom: 10, color: "rgba(255,255,255,0.5)" }}>Location</p>
            <p style={{ fontSize: 13, color: "rgba(255,255,255,0.7)", lineHeight: 1.5 }}>2972 Westheimer Rd. Santa Ana, Illinois 85486</p>
          </div>
        </div>

        <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: 20, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", gap: 20 }}>
            {["Copyright", "Privacy", "All rights reserved"].map(t => <span key={t} style={{ fontSize: 12, color: "rgba(255,255,255,0.4)" }}>{t}</span>)}
          </div>
          <span style={{ fontSize: 12, color: "rgba(255,255,255,0.4)" }}>© 2024 — Promptverse AI</span>
          <div style={{ display: "flex", gap: 12 }}>
            <span style={{ fontSize: 12, color: "rgba(255,255,255,0.6)" }}>En</span>
            <span style={{ fontSize: 12, color: "rgba(255,255,255,0.4)" }}>Es</span>
          </div>
        </div>
      </footer>
    </div>
  );
}