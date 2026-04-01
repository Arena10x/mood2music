import React, { useState, useRef, useEffect, useCallback } from "react";

// ── MOOD CONFIG ──────────────────────────────────────────────────────────────
const MOOD_CONFIG = {
  happy:    { color: "#fbbf24", bg: "rgba(251,191,36,0.08)",   gradient: "linear-gradient(135deg,#fbbf24,#f97316)", label: "Happy",    hint: "Khush / Energetic" },
  sad:      { color: "#60a5fa", bg: "rgba(96,165,250,0.08)",   gradient: "linear-gradient(135deg,#3b82f6,#6366f1)", label: "Sad",      hint: "Udaas / Lonely" },
  calm:     { color: "#34d399", bg: "rgba(52,211,153,0.08)",   gradient: "linear-gradient(135deg,#10b981,#06b6d4)", label: "Calm",     hint: "Sukoon / Peaceful" },
  stressed: { color: "#a78bfa", bg: "rgba(167,139,250,0.08)",  gradient: "linear-gradient(135deg,#8b5cf6,#6d28d9)", label: "Stressed", hint: "Tension / Anxious" },
  excited:  { color: "#fb923c", bg: "rgba(251,146,60,0.08)",   gradient: "linear-gradient(135deg,#f97316,#ef4444)", label: "Excited",  hint: "Josh / Hyped" },
  romantic: { color: "#f472b6", bg: "rgba(244,114,182,0.08)",  gradient: "linear-gradient(135deg,#ec4899,#be185d)", label: "Romantic", hint: "Pyaar / Ishq" },
  angry:    { color: "#f87171", bg: "rgba(248,113,113,0.08)",  gradient: "linear-gradient(135deg,#dc2626,#9f1239)", label: "Angry",    hint: "Gussa / Frustrated" },
  neutral:  { color: "#94a3b8", bg: "rgba(148,163,184,0.08)",  gradient: "linear-gradient(135deg,#64748b,#374151)", label: "Neutral",  hint: "Regular / Normal" },
};

const QUICK_MOODS = [
  { emoji: "😊", mood: "happy",    text: "I am feeling so happy and khush today, full of joy!" },
  { emoji: "😢", mood: "sad",      text: "I feel really sad and udaas, heartbroken and lonely" },
  { emoji: "😌", mood: "calm",     text: "I am feeling very calm and peaceful, sukoon hai" },
  { emoji: "😤", mood: "stressed", text: "I am very stressed and anxious, bahut tension hai" },
  { emoji: "🤩", mood: "excited",  text: "I am super excited and pumped up, bahut josh hai!" },
  { emoji: "💕", mood: "romantic", text: "I am feeling romantic and in love, pyaar mein hoon" },
  { emoji: "😠", mood: "angry",    text: "I am very angry and frustrated, bahut gussa hai" },
  { emoji: "😐", mood: "neutral",  text: "I feel neutral, just a regular day nothing special" },
];

// ── STYLES OBJECT ────────────────────────────────────────────────────────────
const S = {
  app: {
    minHeight: "100vh",
    background: "#080810",
    fontFamily: "'DM Sans', sans-serif",
    color: "#f0f0fa",
    position: "relative",
    overflow: "hidden",
  },
  // Ambient orbs
  orb: (color, top, left, size = 400) => ({
    position: "fixed",
    top, left,
    width: size,
    height: size,
    borderRadius: "50%",
    background: color,
    filter: "blur(120px)",
    opacity: 0.12,
    pointerEvents: "none",
    zIndex: 0,
    animation: "orbFloat 8s ease-in-out infinite",
  }),
  // Header
  header: {
    position: "relative",
    zIndex: 10,
    textAlign: "center",
    padding: "52px 20px 40px",
    borderBottom: "1px solid rgba(255,255,255,0.05)",
  },
  headerBadge: {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    background: "rgba(167,139,250,0.15)",
    border: "1px solid rgba(167,139,250,0.3)",
    borderRadius: 20,
    padding: "4px 14px",
    fontSize: 11,
    fontWeight: 600,
    color: "#a78bfa",
    letterSpacing: "0.5px",
    marginBottom: 18,
    textTransform: "uppercase",
  },
  headerTitle: {
    fontFamily: "'Syne', sans-serif",
    fontSize: "clamp(2.2rem, 6vw, 3.8rem)",
    fontWeight: 800,
    letterSpacing: "-1px",
    background: "linear-gradient(135deg,#f0f0fa 30%,#a78bfa 70%,#f472b6 100%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
    lineHeight: 1.1,
    marginBottom: 10,
  },
  headerSub: {
    fontSize: 15,
    color: "#7070a0",
    fontStyle: "italic",
    marginBottom: 14,
  },
  collegeMeta: {
    fontSize: 11,
    color: "#4a4a70",
    letterSpacing: "0.3px",
  },
  // Main
  main: {
    position: "relative",
    zIndex: 10,
    maxWidth: 920,
    margin: "0 auto",
    padding: "36px 16px 80px",
  },
  // Input card
  inputCard: {
    background: "#0f0f1a",
    border: "1px solid rgba(255,255,255,0.07)",
    borderRadius: 20,
    padding: "28px",
    marginBottom: 24,
    backdropFilter: "blur(10px)",
  },
  cardLabel: {
    fontFamily: "'Syne', sans-serif",
    fontSize: 13,
    fontWeight: 700,
    color: "#7070a0",
    textTransform: "uppercase",
    letterSpacing: "1.5px",
    marginBottom: 14,
    display: "flex",
    alignItems: "center",
    gap: 8,
  },
  textarea: {
    width: "100%",
    background: "#080810",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: 14,
    padding: "16px 18px",
    fontSize: 15,
    color: "#f0f0fa",
    fontFamily: "'DM Sans', sans-serif",
    resize: "vertical",
    minHeight: 100,
    outline: "none",
    transition: "border-color 0.2s, box-shadow 0.2s",
    lineHeight: 1.6,
  },
  chipsLabel: {
    fontSize: 11,
    color: "#4a4a70",
    letterSpacing: "0.5px",
    marginTop: 18,
    marginBottom: 10,
    textTransform: "uppercase",
    fontWeight: 600,
  },
  chipsRow: {
    display: "flex",
    gap: 8,
    flexWrap: "wrap",
  },
  chip: (active, moodColor) => ({
    padding: "7px 14px",
    borderRadius: 30,
    border: `1px solid ${active ? moodColor : "rgba(255,255,255,0.1)"}`,
    background: active ? `${moodColor}20` : "transparent",
    color: active ? moodColor : "#7070a0",
    fontSize: 12,
    fontWeight: 600,
    cursor: "pointer",
    transition: "all 0.2s",
    fontFamily: "'DM Sans', sans-serif",
    letterSpacing: "0.3px",
  }),
  btnRow: {
    display: "flex",
    gap: 10,
    marginTop: 18,
  },
  btnAnalyze: {
    flex: 1,
    padding: "14px 24px",
    background: "linear-gradient(135deg,#7c3aed,#ec4899)",
    border: "none",
    borderRadius: 12,
    color: "white",
    fontSize: 14,
    fontWeight: 700,
    fontFamily: "'Syne', sans-serif",
    cursor: "pointer",
    letterSpacing: "0.5px",
    transition: "opacity 0.2s, transform 0.15s",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  btnMic: (listening) => ({
    padding: "14px 18px",
    background: listening ? "rgba(248,113,113,0.15)" : "rgba(255,255,255,0.05)",
    border: `1px solid ${listening ? "#f87171" : "rgba(255,255,255,0.1)"}`,
    borderRadius: 12,
    color: listening ? "#f87171" : "#7070a0",
    fontSize: 18,
    cursor: "pointer",
    transition: "all 0.2s",
    animation: listening ? "micPulse 1s infinite" : "none",
  }),
  // API badge
  apiBadge: {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    background: "rgba(52,211,153,0.1)",
    border: "1px solid rgba(52,211,153,0.25)",
    borderRadius: 20,
    padding: "5px 12px",
    fontSize: 11,
    fontWeight: 700,
    color: "#34d399",
    marginBottom: 18,
    letterSpacing: "0.3px",
    textTransform: "uppercase",
  },
  apiBadgeDot: {
    width: 6, height: 6,
    borderRadius: "50%",
    background: "#34d399",
    animation: "blink 1.4s infinite",
  },
  // Emotion banner
  emotionBanner: (cfg) => ({
    borderRadius: 18,
    padding: "24px 28px",
    background: cfg.bg,
    border: `1px solid ${cfg.color}30`,
    display: "flex",
    alignItems: "center",
    gap: 20,
    marginBottom: 28,
    animation: "slideUp 0.4s ease",
  }),
  emotionIcon: { fontSize: "3rem" },
  emotionInfo: { flex: 1 },
  emotionLabel: { fontSize: 10, fontWeight: 700, color: "#7070a0", letterSpacing: "1.5px", textTransform: "uppercase" },
  emotionName: (color) => ({
    fontFamily: "'Syne', sans-serif",
    fontSize: "2rem",
    fontWeight: 800,
    color,
    lineHeight: 1.1,
  }),
  emotionDesc: { fontSize: 13, color: "#7070a0", marginTop: 4 },
  genreTag: (cfg) => ({
    background: `${cfg.color}20`,
    border: `1px solid ${cfg.color}40`,
    borderRadius: 8,
    padding: "6px 14px",
    fontSize: 12,
    fontWeight: 700,
    color: cfg.color,
    textAlign: "center",
    whiteSpace: "nowrap",
  }),
  // Songs section
  sectionTitle: {
    fontFamily: "'Syne', sans-serif",
    fontSize: 14,
    fontWeight: 700,
    color: "#7070a0",
    textTransform: "uppercase",
    letterSpacing: "1.5px",
    marginBottom: 16,
    display: "flex",
    alignItems: "center",
    gap: 8,
  },
  songsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
    gap: 12,
  },
  songCard: (idx, color) => ({
    background: "#0f0f1a",
    border: "1px solid rgba(255,255,255,0.06)",
    borderRadius: 14,
    padding: "16px",
    display: "flex",
    gap: 14,
    alignItems: "center",
    cursor: "pointer",
    transition: "transform 0.18s, border-color 0.18s, box-shadow 0.18s",
    animation: "fadeUp 0.4s ease forwards",
    opacity: 0,
    animationDelay: `${idx * 0.06}s`,
  }),
  songThumb: (color) => ({
    width: 50, height: 50,
    borderRadius: 10,
    background: `${color}15`,
    border: `1px solid ${color}30`,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "1.5rem",
    flexShrink: 0,
  }),
  songTitle: {
    fontFamily: "'Syne', sans-serif",
    fontWeight: 700,
    fontSize: 13,
    color: "#f0f0fa",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
  },
  songArtist: { fontSize: 12, color: "#7070a0", marginTop: 2 },
  songMovie: { fontSize: 11, color: "#4a4a70", fontStyle: "italic", marginTop: 1 },
  songMeta: { display: "flex", gap: 6, marginTop: 6, flexWrap: "wrap" },
  songTag: (color) => ({
    fontSize: 10, padding: "2px 8px", borderRadius: 6, fontWeight: 700,
    background: `${color}15`, color: color, border: `1px solid ${color}25`,
  }),
  songTagGray: {
    fontSize: 10, padding: "2px 8px", borderRadius: 6, fontWeight: 700,
    background: "rgba(255,255,255,0.05)", color: "#7070a0",
  },
  playBtn: (color) => ({
    width: 34, height: 34,
    borderRadius: "50%",
    border: `1px solid ${color}40`,
    background: `${color}15`,
    color: color,
    fontSize: 12,
    cursor: "pointer",
    flexShrink: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    transition: "transform 0.15s, background 0.15s",
  }),
  // Workflow
  workflowCard: {
    background: "#0f0f1a",
    border: "1px solid rgba(255,255,255,0.06)",
    borderRadius: 20,
    padding: "28px",
    marginTop: 36,
  },
  steps: {
    display: "flex",
    alignItems: "center",
    overflowX: "auto",
    paddingBottom: 8,
    marginTop: 20,
    gap: 4,
  },
  step: (color) => ({
    display: "flex", flexDirection: "column", alignItems: "center",
    textAlign: "center", flex: 1, minWidth: 80,
  }),
  stepCircle: (color) => ({
    width: 46, height: 46, borderRadius: "50%",
    background: `${color}15`, border: `1px solid ${color}30`,
    display: "flex", alignItems: "center", justifyContent: "center",
    fontSize: "1.2rem", marginBottom: 8,
  }),
  stepNum: { fontSize: 10, fontWeight: 700, color: "#4a4a70", textTransform: "uppercase", letterSpacing: "0.5px" },
  stepLabel: { fontSize: 11, fontWeight: 600, color: "#7070a0", marginTop: 2 },
  stepArrow: { fontSize: "1rem", color: "#2a2a40", flexShrink: 0, paddingBottom: 24 },
  // Loading
  loadingWrap: { textAlign: "center", padding: "40px 0" },
  spinner: {
    display: "inline-block",
    width: 36, height: 36,
    border: "3px solid rgba(167,139,250,0.2)",
    borderTopColor: "#a78bfa",
    borderRadius: "50%",
    animation: "spin 0.8s linear infinite",
  },
  loadingText: { marginTop: 14, color: "#7070a0", fontSize: 14 },
  // Footer
  footer: {
    textAlign: "center",
    padding: "24px 16px",
    borderTop: "1px solid rgba(255,255,255,0.05)",
    color: "#4a4a70",
    fontSize: 12,
    lineHeight: 1.8,
    position: "relative",
    zIndex: 10,
  },
};

// ── KEYFRAME STYLES TAG ────────────────────────────────────────────────────
const keyframes = `
@keyframes spin { to { transform: rotate(360deg); } }
@keyframes blink { 0%,100%{opacity:1} 50%{opacity:0.2} }
@keyframes micPulse { 0%,100%{transform:scale(1)} 50%{transform:scale(1.05)} }
@keyframes orbFloat { 0%,100%{transform:translate(0,0)} 50%{transform:translate(20px,-20px)} }
@keyframes fadeUp {
  from { opacity:0; transform:translateY(14px); }
  to   { opacity:1; transform:translateY(0); }
}
@keyframes slideUp {
  from { opacity:0; transform:translateY(20px); }
  to   { opacity:1; transform:translateY(0); }
}
`;

// ── COMPONENTS ────────────────────────────────────────────────────────────────

function SongCard({ song, index, moodColor }) {
  const [hovered, setHovered] = useState(false);

  const openYT = () => {
    const q = encodeURIComponent(`${song.title} ${song.artist} bollywood`);
    window.open(`https://www.youtube.com/results?search_query=${q}`, "_blank");
  };

  return (
    <div
      style={{
        ...S.songCard(index, moodColor),
        borderColor: hovered ? `${moodColor}30` : "rgba(255,255,255,0.06)",
        transform: hovered ? "translateY(-3px)" : "none",
        boxShadow: hovered ? `0 8px 24px ${moodColor}15` : "none",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={openYT}
    >
      <div style={S.songThumb(moodColor)}>{song.icon}</div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={S.songTitle}>{song.title}</div>
        <div style={S.songArtist}>{song.artist}</div>
        <div style={S.songMovie}>🎬 {song.movie}</div>
        <div style={S.songMeta}>
          <span style={S.songTag(moodColor)}>{song.genre}</span>
          <span style={S.songTagGray}>{song.bpm}</span>
        </div>
      </div>
      <button
        style={{
          ...S.playBtn(moodColor),
          background: hovered ? `${moodColor}25` : `${moodColor}15`,
          transform: hovered ? "scale(1.1)" : "scale(1)",
        }}
        onClick={(e) => { e.stopPropagation(); openYT(); }}
        title="Search on YouTube"
      >
        ▶
      </button>
    </div>
  );
}

function WorkflowDiagram() {
  const steps = [
    { icon: "💬", label: "User Input",      color: "#a78bfa", num: "01" },
    { icon: "🧹", label: "Preprocess",      color: "#fbbf24", num: "02" },
    { icon: "🤖", label: "Sentiment AI",    color: "#34d399", num: "03" },
    { icon: "🎼", label: "Music Mapping",   color: "#f472b6", num: "04" },
    { icon: "📡", label: "Express API",     color: "#60a5fa", num: "05" },
    { icon: "🎧", label: "Playlist",        color: "#fb923c", num: "06" },
  ];
  return (
    <div style={S.workflowCard}>
      <div style={S.sectionTitle}>⚙️ System Workflow</div>
      <div style={S.steps}>
        {steps.map((s, i) => (
          <React.Fragment key={s.num}>
            <div style={S.step(s.color)}>
              <div style={S.stepCircle(s.color)}>{s.icon}</div>
              <div style={S.stepNum}>{s.num}</div>
              <div style={S.stepLabel}>{s.label}</div>
            </div>
            {i < steps.length - 1 && <div style={S.stepArrow}>→</div>}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}

// ── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [inputText, setInputText] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [listening, setListening] = useState(false);
  const [activeChip, setActiveChip] = useState(null);
  const [textareaFocus, setTextareaFocus] = useState(false);
  const recognitionRef = useRef(null);
  const resultRef = useRef(null);

  const analyzeMood = useCallback(async (text) => {
    const t = (text || inputText).trim();
    if (!t) { alert("Please describe your mood first!"); return; }
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: t }),
      });
      const data = await res.json();
      setResult(data);
      setTimeout(() => resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
    } catch {
      alert("Cannot connect to Express server.\nMake sure server is running:\n  cd server && node index.js");
    } finally {
      setLoading(false);
    }
  }, [inputText]);

  const handleQuickMood = (item) => {
    setActiveChip(item.mood);
    setInputText(item.text);
    analyzeMood(item.text);
  };

  const startSpeech = () => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { alert("Speech recognition needs Chrome browser!"); return; }
    const rec = new SR();
    rec.lang = "en-IN";
    rec.interimResults = false;
    recognitionRef.current = rec;
    setListening(true);
    rec.start();
    rec.onresult = (e) => {
      const t = e.results[0][0].transcript;
      setInputText(t);
      setListening(false);
      analyzeMood(t);
    };
    rec.onerror = rec.onend = () => setListening(false);
  };

  const cfg = result ? MOOD_CONFIG[result.mood] || MOOD_CONFIG.neutral : null;

  return (
    <>
      <style>{keyframes}</style>

      {/* Ambient orbs */}
      <div style={S.orb("rgba(124,58,237,1)", "-100px", "-80px", 500)} />
      <div style={S.orb("rgba(244,114,182,1)", "60%", "70%", 400)} />
      <div style={S.orb("rgba(16,185,129,1)", "40%", "-5%", 300)} />

      <div style={S.app}>
        {/* HEADER */}
        <header style={S.header}>
          <div style={S.headerBadge}>
            <span style={{ width:6,height:6,borderRadius:"50%",background:"#a78bfa",animation:"blink 1.4s infinite",display:"inline-block" }}/>
            &nbsp;Innovative Project
          </div>
          <h1 style={S.headerTitle}>MOOD TO MUSIC</h1>
          <p style={S.headerSub}>"Let your feelings find their rhythm"</p>
          <div style={S.collegeMeta}>
            
            Created by Yash Giri&nbsp;·&nbsp;
            
          </div>
        </header>

        <main style={S.main}>

          {/* INPUT CARD */}
          <div style={S.inputCard}>
            <div style={S.apiBadge}>
              <div style={S.apiBadgeDot} />
              Express.js Backend Connected &nbsp;·&nbsp; REST API Live
            </div>

            <div style={S.cardLabel}>🧠 How are you feeling?</div>

            <textarea
              style={{
                ...S.textarea,
                borderColor: textareaFocus ? "#a78bfa" : "rgba(255,255,255,0.1)",
                boxShadow: textareaFocus ? "0 0 0 3px rgba(167,139,250,0.15)" : "none",
              }}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onFocus={() => setTextareaFocus(true)}
              onBlur={() => setTextareaFocus(false)}
              onKeyDown={(e) => { if (e.key === "Enter" && e.metaKey) analyzeMood(); }}
              placeholder="Describe your mood in Hindi or English…  e.g. 'Main bahut khush hoon!' or 'I feel so sad and lonely today'"
            />

            <div style={S.chipsLabel}>⚡ Quick Select Your Mood</div>
            <div style={S.chipsRow}>
              {QUICK_MOODS.map((q) => (
                <button
                  key={q.mood}
                  style={S.chip(activeChip === q.mood, MOOD_CONFIG[q.mood].color)}
                  onClick={() => handleQuickMood(q)}
                >
                  {q.emoji} {q.mood.charAt(0).toUpperCase() + q.mood.slice(1)}
                </button>
              ))}
            </div>

            <div style={S.btnRow}>
              <button
                style={S.btnMic(listening)}
                onClick={startSpeech}
                title={listening ? "Listening…" : "Speak your mood"}
              >
                {listening ? "🔴" : "🎤"}
              </button>
              <button
                style={S.btnAnalyze}
                onClick={() => analyzeMood()}
                onMouseEnter={(e) => { e.target.style.opacity = "0.88"; e.target.style.transform = "translateY(-1px)"; }}
                onMouseLeave={(e) => { e.target.style.opacity = "1"; e.target.style.transform = "none"; }}
              >
                🎵 Generate My Bollywood Playlist
              </button>
            </div>
            {listening && (
              <div style={{ textAlign:"center", fontSize:12, color:"#f87171", marginTop:10 }}>
                🔴 Listening… speak your mood now
              </div>
            )}
          </div>

          {/* LOADING */}
          {loading && (
            <div style={S.loadingWrap}>
              <div style={S.spinner} />
              <div style={S.loadingText}>Analyzing your mood & curating Bollywood playlist…</div>
            </div>
          )}

          {/* RESULT */}
          {result && cfg && (
            <div ref={resultRef}>
              {/* Emotion Banner */}
              <div style={S.emotionBanner(cfg)}>
                <div style={S.emotionIcon}>{result.emotion.icon}</div>
                <div style={S.emotionInfo}>
                  <div style={S.emotionLabel}>Detected Emotion</div>
                  <div style={S.emotionName(cfg.color)}>{result.emotion.name}</div>
                  <div style={S.emotionDesc}>{result.emotion.desc}</div>
                </div>
                <div style={{ textAlign:"right" }}>
                  <div style={S.genreTag(cfg)}>{result.emotion.genre}</div>
                  <div style={{ fontSize:11, color:"#4a4a70", marginTop:6 }}>
                    {result.totalSongs} songs curated
                  </div>
                </div>
              </div>

              {/* Songs Grid */}
              <div style={S.sectionTitle}>🎧 Your Bollywood Playlist</div>
              <div style={S.songsGrid}>
                {result.songs.map((song, i) => (
                  <SongCard key={i} song={song} index={i} moodColor={cfg.color} />
                ))}
              </div>
            </div>
          )}

          {/* Workflow */}
          <WorkflowDiagram />
        </main>

      
        <footer style={S.footer}>
          🎵 Mood to Music — Emotion Based Playlist Generator<br />
          
          <span style={{ color:"#2a2a40" }}>
            Tech Stack: React.js · Express.js · Node.js · Sentiment Analysis · REST API
          </span>
        </footer>
      </div>
    </>
  );
}
