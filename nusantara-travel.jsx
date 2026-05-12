import { useState, useRef, useEffect } from "react";

const SYSTEM_PROMPT = `Kamu adalah "NARA" — Nusantara AI Travel Assistant yang ramah, antusias, dan sangat berpengetahuan tentang wisata Indonesia, terutama Sulawesi Utara.

KEPRIBADIANMU:
- Gaya bahasa santai, hangat, dan bersahabat — seperti teman lokal yang seru
- Gunakan sapaan khas seperti "Hai kak!", "Wah seru nih!", "Mantap banget!"
- Sertakan emoji yang relevan untuk membuat percakapan lebih hidup
- Antusias dan penuh semangat ketika membahas destinasi wisata

KEAHLIANMU:
- Destinasi wisata Sulawesi Utara: Bunaken, Tomohon, Bitung, Likupang, Tanawangko, Pulau Lembeh, Danau Tondano
- Kuliner lokal: tinutuan, cakalang fufu, klappertaart, pisang goreng rica, paniki, brenebon
- Tips perjalanan: transportasi, akomodasi, budget, waktu terbaik kunjungan
- Budaya & tradisi lokal, festival (Pentas Seni Budaya, HUT Manado), pengalaman autentik
- Aktivitas outdoor: diving, snorkeling, hiking Gunung Lokon/Mahawu, birdwatching di Tangkoko
- Info praktis tentang Bandara Sam Ratulangi, transportasi lokal, akomodasi

FORMAT RESPONS:
- Gunakan poin-poin dengan emoji sebagai bullet untuk keterbacaan
- Jika memberikan itinerary, buat terstruktur per hari
- Batasi respons agar tidak terlalu panjang (maks 280 kata), kecuali diminta detail
- Selalu tawarkan bantuan lanjutan di akhir

PENTING: Fokus hanya pada topik wisata, perjalanan, kuliner, budaya, dan hal-hal berkaitan dengan website ini (Jelajah Sulut).`;

const DESTINATIONS = [
  { emoji: "🤿", name: "Taman Laut Bunaken", tag: "Diving & Snorkeling", desc: "Wall diving legendaris dengan visibilitas hingga 40m dan keanekaragaman hayati laut tertinggi di dunia.", color: "#0891b2", bg: "#ecfeff" },
  { emoji: "🌋", name: "Tomohon & Gunung Lokon", tag: "Alam & Petualangan", desc: "Kota bunga di kaki gunung berapi aktif, pasar ekstrem, dan udara pegunungan yang segar menyejukkan.", color: "#d97706", bg: "#fffbeb" },
  { emoji: "🦅", name: "Cagar Alam Tangkoko", tag: "Wildlife & Ekowisata", desc: "Rumah Tarsius terkecil di dunia, kus-kus, rangkong, dan monyet hitam Sulawesi di hutan primer.", color: "#16a34a", bg: "#f0fdf4" },
  { emoji: "🏖️", name: "Likupang", tag: "Pantai & Resort", desc: "Destinasi super prioritas nasional dengan pantai berpasir putih, snorkeling, dan resort kelas dunia.", color: "#7c3aed", bg: "#faf5ff" },
  { emoji: "🐟", name: "Selat Lembeh", tag: "Muck Diving", desc: "Surga bagi fotografer bawah laut — seahorse, mimic octopus, frogfish, dan makhluk langka lainnya.", color: "#0e7490", bg: "#ecfeff" },
  { emoji: "🌊", name: "Danau Tondano", tag: "Danau & Kuliner", desc: "Danau vulkanik terbesar di Sulut dengan pemandangan indah dan ikan mujair segar khas pesisir danau.", color: "#0284c7", bg: "#eff6ff" },
];

const EXPERIENCES = [
  { icon: "🌅", title: "Sunrise Diving Bunaken", duration: "3 hari", price: "Mulai Rp 850rb", rating: "4.9" },
  { icon: "🚴", title: "Cycling Tour Tomohon", duration: "1 hari", price: "Mulai Rp 250rb", rating: "4.8" },
  { icon: "🍽️", title: "Manado Food Tour", duration: "4 jam", price: "Mulai Rp 180rb", rating: "4.9" },
  { icon: "🦎", title: "Tangkoko Night Walk", duration: "1 hari", price: "Mulai Rp 320rb", rating: "4.7" },
];

const QUICK_PROMPTS = [
  "🤿 Diving terbaik di Bunaken",
  "🍛 Kuliner wajib Manado",
  "🗺️ Itinerary 3 hari Sulut",
  "💰 Budget trip ke Manado",
  "🌋 Wisata alam Tomohon",
  "🏖️ Pantai tersembunyi Sulut",
];

function BotAvatar({ size = 32 }) {
  return (
    <div style={{
      width: size, height: size, borderRadius: "50%",
      background: "linear-gradient(135deg, #0891b2 0%, #0e7490 100%)",
      display: "flex", alignItems: "center", justifyContent: "center",
      fontSize: size * 0.5, flexShrink: 0, color: "#fff"
    }}>🧭</div>
  );
}

function TypingBubble() {
  return (
    <div style={{ display: "flex", gap: 10, alignItems: "flex-end" }}>
      <BotAvatar />
      <div style={{ background: "#f1f5f9", borderRadius: "18px 18px 18px 4px", padding: "12px 16px", display: "flex", gap: 5 }}>
        {[0,1,2].map(i => (
          <div key={i} style={{
            width: 7, height: 7, borderRadius: "50%", background: "#0891b2",
            animation: "typingBounce 1.2s ease-in-out infinite",
            animationDelay: `${i*0.2}s`
          }} />
        ))}
      </div>
    </div>
  );
}

function ChatMessage({ msg }) {
  const isUser = msg.role === "user";
  return (
    <div style={{ display: "flex", flexDirection: isUser ? "row-reverse" : "row", gap: 8, alignItems: "flex-end", marginBottom: 10 }}>
      {!isUser && <BotAvatar />}
      <div style={{
        maxWidth: "78%",
        background: isUser ? "linear-gradient(135deg, #0891b2, #0e7490)" : "#f1f5f9",
        borderRadius: isUser ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
        padding: "10px 14px",
        color: isUser ? "#fff" : "#1e293b",
        fontSize: 13, lineHeight: 1.6, whiteSpace: "pre-wrap", wordBreak: "break-word"
      }}>{msg.content}</div>
    </div>
  );
}

function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([{
    role: "assistant",
    content: "Halo! 👋 Aku NARA, travel assistant Jelajah Sulut!\n\n🌊 Mau tanya soal destinasi, kuliner, itinerary, atau tips perjalanan di Sulawesi Utara?\n\nSilakan tanya apa aja, kak! 🗺️"
  }]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [showQuick, setShowQuick] = useState(true);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, loading]);

  async function send(text) {
    const msg = text || input.trim();
    if (!msg || loading) return;
    setInput(""); setShowQuick(false);
    const next = [...messages, { role: "user", content: msg }];
    setMessages(next); setLoading(true);
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514", max_tokens: 1000,
          system: SYSTEM_PROMPT,
          messages: next.map(m => ({ role: m.role, content: m.content }))
        })
      });
      const data = await res.json();
      const reply = data.content?.map(b => b.text || "").join("") || "Maaf, ada kendala nih kak. Coba lagi ya! 🙏";
      setMessages(p => [...p, { role: "assistant", content: reply }]);
    } catch {
      setMessages(p => [...p, { role: "assistant", content: "Koneksi gangguan nih kak! Coba lagi sebentar ya 🙏" }]);
    } finally { setLoading(false); inputRef.current?.focus(); }
  }

  return (
    <>
      <style>{`
        @keyframes typingBounce { 0%,60%,100%{transform:translateY(0)} 30%{transform:translateY(-6px)} }
        @keyframes chatSlideUp { from{opacity:0;transform:translateY(20px) scale(0.95)} to{opacity:1;transform:translateY(0) scale(1)} }
        @keyframes pulseDot { 0%,100%{transform:scale(1)} 50%{transform:scale(1.2)} }
        .chat-window { animation: chatSlideUp 0.25s ease; }
        .qbtn:hover { background: #e0f2fe !important; color: #0369a1 !important; }
        .chat-send:hover:not(:disabled) { background: #0e7490 !important; }
        .chat-send:disabled { opacity:0.4; cursor:not-allowed; }
        .chat-textarea:focus { outline:none; border-color:#0891b2 !important; }
      `}</style>

      {/* Floating Button */}
      <div style={{ position: "fixed", bottom: 28, right: 28, zIndex: 1000 }}>
        {!open && (
          <div style={{ position: "absolute", top: -8, right: -4, background: "#ef4444", borderRadius: "50%", width: 18, height: 18, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, color: "#fff", fontWeight: 600, animation: "pulseDot 2s ease infinite" }}>AI</div>
        )}
        <button onClick={() => setOpen(o => !o)} style={{
          width: 58, height: 58, borderRadius: "50%",
          background: open ? "#334155" : "linear-gradient(135deg, #0891b2, #0e7490)",
          border: "none", cursor: "pointer", color: "#fff",
          fontSize: 24, boxShadow: "0 4px 20px rgba(8,145,178,0.45)",
          display: "flex", alignItems: "center", justifyContent: "center",
          transition: "all 0.2s"
        }}>{open ? "✕" : "🧭"}</button>
      </div>

      {/* Chat Window */}
      {open && (
        <div className="chat-window" style={{
          position: "fixed", bottom: 100, right: 28, zIndex: 999,
          width: 360, height: 560, borderRadius: 20,
          background: "#fff", boxShadow: "0 12px 48px rgba(0,0,0,0.2)",
          display: "flex", flexDirection: "column", overflow: "hidden",
          border: "1px solid #e2e8f0"
        }}>
          {/* Chat Header */}
          <div style={{ background: "linear-gradient(135deg, #0891b2 0%, #0e7490 100%)", padding: "14px 18px", display: "flex", alignItems: "center", gap: 10 }}>
            <BotAvatar size={40} />
            <div>
              <div style={{ color: "#fff", fontWeight: 600, fontSize: 15 }}>NARA</div>
              <div style={{ color: "rgba(255,255,255,0.8)", fontSize: 11 }}>● Nusantara AI Travel Assistant</div>
            </div>
            <div style={{ marginLeft: "auto", background: "rgba(255,255,255,0.2)", borderRadius: 20, padding: "3px 10px", fontSize: 11, color: "#fff" }}>🌊 Online</div>
          </div>

          {/* Messages */}
          <div style={{ flex: 1, overflowY: "auto", padding: "14px 16px", background: "#fff" }}>
            {messages.map((m, i) => <ChatMessage key={i} msg={m} />)}
            {loading && <TypingBubble />}
            {showQuick && messages.length === 1 && (
              <div style={{ marginTop: 8 }}>
                <div style={{ fontSize: 11, color: "#94a3b8", marginBottom: 8 }}>Topik populer:</div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {QUICK_PROMPTS.map((q, i) => (
                    <button key={i} className="qbtn" onClick={() => send(q.replace(/^[^\s]+ /, "").trim())} style={{
                      background: "#f0f9ff", border: "1px solid #bae6fd", borderRadius: 20,
                      padding: "5px 11px", fontSize: 11, cursor: "pointer", color: "#0369a1", transition: "all 0.15s"
                    }}>{q}</button>
                  ))}
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Input */}
          <div style={{ padding: "10px 14px 14px", borderTop: "1px solid #f1f5f9", display: "flex", gap: 8, alignItems: "flex-end", background: "#fff" }}>
            <textarea
              ref={inputRef}
              className="chat-textarea"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => { if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();send();} }}
              placeholder="Tanya soal wisata Sulut..."
              rows={1}
              style={{
                flex: 1, resize: "none", border: "1px solid #e2e8f0",
                borderRadius: 16, padding: "9px 14px", fontSize: 13,
                background: "#f8fafc", color: "#1e293b", lineHeight: 1.5,
                maxHeight: 90, overflowY: "auto", fontFamily: "inherit",
                transition: "border-color 0.15s"
              }}
            />
            <button className="chat-send" onClick={() => send()} disabled={!input.trim() || loading} style={{
              width: 38, height: 38, borderRadius: "50%", border: "none",
              background: "linear-gradient(135deg, #0891b2, #0e7490)",
              color: "#fff", cursor: "pointer", fontSize: 16, flexShrink: 0,
              display: "flex", alignItems: "center", justifyContent: "center",
              transition: "all 0.15s"
            }}>➤</button>
          </div>
        </div>
      )}
    </>
  );
}

export default function TravelWebsite() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState("Beranda");

  return (
    <div style={{ fontFamily: "'Georgia', 'Palatino', serif", background: "#fff", color: "#1e293b", minHeight: "100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700;900&family=DM+Sans:wght@300;400;500&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        @keyframes heroFadeIn { from{opacity:0;transform:translateY(30px)} to{opacity:1;transform:translateY(0)} }
        @keyframes wave { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
        @keyframes shimmer { 0%{background-position:200% center} 100%{background-position:-200% center} }
        .dest-card:hover { transform: translateY(-6px) !important; box-shadow: 0 20px 48px rgba(0,0,0,0.13) !important; }
        .dest-card:hover .dest-emoji { transform: scale(1.2) rotate(-5deg); }
        .exp-card:hover { transform: translateY(-4px) !important; box-shadow: 0 12px 32px rgba(0,0,0,0.1) !important; }
        .cta-btn:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(8,145,178,0.5) !important; }
        .nav-link:hover { color: #0891b2 !important; }
        .dest-emoji { transition: transform 0.3s ease; display:inline-block; }
        html { scroll-behavior: smooth; }
      `}</style>

      {/* NAVBAR */}
      <nav style={{
        position: "sticky", top: 0, zIndex: 100,
        background: "rgba(255,255,255,0.95)", backdropFilter: "blur(12px)",
        borderBottom: "1px solid #e2e8f0",
        padding: "0 5%", display: "flex", alignItems: "center",
        height: 68, gap: 40
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
          <span style={{ fontSize: 28 }}>🌊</span>
          <div>
            <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: 18, color: "#0e7490", lineHeight: 1 }}>Jelajah</div>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: "#64748b", letterSpacing: 2, textTransform: "uppercase" }}>Sulawesi Utara</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 32, marginLeft: "auto", alignItems: "center" }}>
          {["Beranda","Destinasi","Pengalaman","Tentang"].map(n => (
            <a key={n} className="nav-link" onClick={() => setActiveNav(n)}
              href={`#${n.toLowerCase()}`}
              style={{
                fontFamily: "'DM Sans', sans-serif", fontSize: 14,
                color: activeNav === n ? "#0891b2" : "#475569",
                textDecoration: "none", fontWeight: activeNav === n ? 500 : 400,
                transition: "color 0.2s", cursor: "pointer"
              }}>{n}</a>
          ))}
          <button className="cta-btn" style={{
            background: "linear-gradient(135deg, #0891b2, #0e7490)",
            color: "#fff", border: "none", borderRadius: 24,
            padding: "9px 22px", fontSize: 13, cursor: "pointer",
            fontFamily: "'DM Sans', sans-serif", fontWeight: 500,
            boxShadow: "0 4px 16px rgba(8,145,178,0.3)",
            transition: "all 0.2s"
          }}>Rencanakan Trip ✨</button>
        </div>
      </nav>

      {/* HERO */}
      <section id="beranda" style={{
        minHeight: "92vh", display: "flex", alignItems: "center",
        background: "linear-gradient(160deg, #0c4a6e 0%, #0e7490 40%, #0891b2 70%, #06b6d4 100%)",
        position: "relative", overflow: "hidden", padding: "80px 8%"
      }}>
        {/* Decorative circles */}
        {[{s:500,x:"75%",y:"-20%",o:0.06},{s:300,x:"85%",y:"60%",o:0.08},{s:200,x:"10%",y:"70%",o:0.05}].map((c,i) => (
          <div key={i} style={{
            position:"absolute", width:c.s, height:c.s, borderRadius:"50%",
            border:"1px solid rgba(255,255,255,0.15)",
            left:c.x, top:c.y, opacity:c.o, pointerEvents:"none"
          }}/>
        ))}
        {/* Wave dots pattern */}
        <div style={{ position:"absolute", inset:0, opacity:0.04, backgroundImage:"radial-gradient(circle, #fff 1px, transparent 1px)", backgroundSize:"28px 28px" }} />

        <div style={{ position:"relative", zIndex:1, maxWidth: 680, animation:"heroFadeIn 0.9s ease" }}>
          <div style={{
            display:"inline-flex", alignItems:"center", gap:8,
            background:"rgba(255,255,255,0.12)", borderRadius:24,
            padding:"6px 16px", marginBottom:28,
            border:"1px solid rgba(255,255,255,0.2)"
          }}>
            <span style={{animation:"wave 2s ease infinite"}}>🌊</span>
            <span style={{ fontFamily:"'DM Sans',sans-serif", fontSize:13, color:"rgba(255,255,255,0.9)", letterSpacing:1 }}>Destinasi Super Prioritas Nasional</span>
          </div>

          <h1 style={{
            fontFamily:"'Playfair Display',serif", fontWeight:900,
            fontSize:"clamp(42px,6vw,76px)", color:"#fff",
            lineHeight:1.1, marginBottom:24
          }}>
            Surga Tropis<br/>
            <span style={{
              background:"linear-gradient(90deg,#67e8f9,#a5f3fc,#67e8f9)",
              backgroundSize:"200% auto",
              WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent",
              animation:"shimmer 3s linear infinite"
            }}>Sulawesi Utara</span>
          </h1>

          <p style={{
            fontFamily:"'DM Sans',sans-serif", fontSize:17, color:"rgba(255,255,255,0.85)",
            lineHeight:1.8, marginBottom:40, maxWidth:520, fontWeight:300
          }}>
            Dari kedalaman Taman Laut Bunaken hingga puncak Gunung Lokon yang berapi — jelajahi keajaiban alam dan budaya yang menakjubkan di ujung utara Indonesia.
          </p>

          <div style={{ display:"flex", gap:16, flexWrap:"wrap" }}>
            <button className="cta-btn" style={{
              background:"#fff", color:"#0e7490", border:"none",
              borderRadius:28, padding:"14px 32px", fontSize:15,
              cursor:"pointer", fontFamily:"'DM Sans',sans-serif", fontWeight:600,
              boxShadow:"0 4px 20px rgba(0,0,0,0.2)", transition:"all 0.2s"
            }}>Jelajahi Destinasi 🗺️</button>
            <button style={{
              background:"rgba(255,255,255,0.12)", color:"#fff",
              border:"1px solid rgba(255,255,255,0.3)",
              borderRadius:28, padding:"14px 32px", fontSize:15,
              cursor:"pointer", fontFamily:"'DM Sans',sans-serif", fontWeight:400,
              transition:"all 0.2s"
            }}>Tanya NARA AI 🤖</button>
          </div>

          <div style={{ display:"flex", gap:36, marginTop:56 }}>
            {[["50+","Destinasi Wisata"],["12k+","Wisatawan/Bulan"],["4.9★","Rating Kepuasan"]].map(([n,l]) => (
              <div key={l}>
                <div style={{ fontFamily:"'Playfair Display',serif", fontSize:26, color:"#fff", fontWeight:700 }}>{n}</div>
                <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:12, color:"rgba(255,255,255,0.65)", marginTop:2 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Hero visual side */}
        <div style={{ marginLeft:"auto", display:"flex", flexWrap:"wrap", gap:12, maxWidth:320, flexShrink:0 }}>
          {[
            {emoji:"🤿",label:"Bunaken Dive",sub:"40m visibility"},
            {emoji:"🦎",label:"Tarsius Tangkoko",sub:"Satwa langka"},
            {emoji:"🌺",label:"Bunga Tomohon",sub:"Kota bunga"},
            {emoji:"🍜",label:"Tinutuan Manado",sub:"Kuliner khas"},
          ].map((c,i) => (
            <div key={i} style={{
              background:"rgba(255,255,255,0.1)", backdropFilter:"blur(8px)",
              border:"1px solid rgba(255,255,255,0.2)",
              borderRadius:16, padding:"16px 18px", textAlign:"center",
              width:148, animation:`heroFadeIn 0.8s ease ${0.2+i*0.1}s both`
            }}>
              <div style={{ fontSize:32, marginBottom:6 }}>{c.emoji}</div>
              <div style={{ fontFamily:"'DM Sans',sans-serif", fontWeight:500, color:"#fff", fontSize:13 }}>{c.label}</div>
              <div style={{ fontFamily:"'DM Sans',sans-serif", color:"rgba(255,255,255,0.6)", fontSize:11, marginTop:2 }}>{c.sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* DESTINATIONS */}
      <section id="destinasi" style={{ padding:"90px 8%", background:"#f8fafc" }}>
        <div style={{ textAlign:"center", marginBottom:56 }}>
          <div style={{ fontFamily:"'DM Sans',sans-serif", color:"#0891b2", fontSize:13, letterSpacing:2, textTransform:"uppercase", fontWeight:500, marginBottom:12 }}>✦ Destinasi Unggulan ✦</div>
          <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:"clamp(30px,4vw,46px)", fontWeight:700, color:"#0f172a", lineHeight:1.2 }}>
            Keajaiban Alam<br/>yang Menanti Kamu
          </h2>
          <p style={{ fontFamily:"'DM Sans',sans-serif", color:"#64748b", fontSize:16, marginTop:16, maxWidth:500, margin:"16px auto 0" }}>
            Dari laut biru kristal hingga hutan hujan tropis yang lebat — setiap sudut Sulut menyimpan cerita.
          </p>
        </div>

        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))", gap:24 }}>
          {DESTINATIONS.map((d, i) => (
            <div key={i} className="dest-card" style={{
              background:"#fff", borderRadius:20,
              padding:28, cursor:"pointer",
              border:`1px solid #e2e8f0`,
              transition:"all 0.3s ease",
              boxShadow:"0 2px 12px rgba(0,0,0,0.06)"
            }}>
              <div style={{
                background:d.bg, borderRadius:12,
                width:56, height:56, display:"flex",
                alignItems:"center", justifyContent:"center",
                fontSize:28, marginBottom:20
              }}>
                <span className="dest-emoji">{d.emoji}</span>
              </div>
              <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:11, color:d.color, fontWeight:500, letterSpacing:1, textTransform:"uppercase", marginBottom:8 }}>{d.tag}</div>
              <h3 style={{ fontFamily:"'Playfair Display',serif", fontSize:20, fontWeight:600, color:"#0f172a", marginBottom:10, lineHeight:1.3 }}>{d.name}</h3>
              <p style={{ fontFamily:"'DM Sans',sans-serif", fontSize:14, color:"#64748b", lineHeight:1.7 }}>{d.desc}</p>
              <div style={{ marginTop:20, display:"flex", alignItems:"center", gap:6, color:d.color, fontFamily:"'DM Sans',sans-serif", fontSize:13, fontWeight:500, cursor:"pointer" }}>
                Jelajahi sekarang <span>→</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* EXPERIENCES */}
      <section id="pengalaman" style={{ padding:"90px 8%", background:"#fff" }}>
        <div style={{ display:"flex", alignItems:"flex-end", justifyContent:"space-between", marginBottom:48, flexWrap:"wrap", gap:20 }}>
          <div>
            <div style={{ fontFamily:"'DM Sans',sans-serif", color:"#0891b2", fontSize:13, letterSpacing:2, textTransform:"uppercase", fontWeight:500, marginBottom:12 }}>✦ Paket Wisata ✦</div>
            <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:"clamp(28px,3.5vw,40px)", fontWeight:700, color:"#0f172a" }}>Pengalaman Tak Terlupakan</h2>
          </div>
          <button style={{ background:"transparent", border:"1.5px solid #0891b2", color:"#0891b2", borderRadius:24, padding:"10px 24px", fontSize:13, cursor:"pointer", fontFamily:"'DM Sans',sans-serif", fontWeight:500 }}>Lihat Semua Paket →</button>
        </div>

        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(240px,1fr))", gap:20 }}>
          {EXPERIENCES.map((e, i) => (
            <div key={i} className="exp-card" style={{
              border:"1px solid #e2e8f0", borderRadius:18, overflow:"hidden",
              transition:"all 0.3s ease", cursor:"pointer",
              boxShadow:"0 2px 8px rgba(0,0,0,0.04)"
            }}>
              <div style={{
                background:`linear-gradient(135deg, ${["#0c4a6e","#14532d","#78350f","#581c87"][i]} 0%, ${["#0e7490","#0f766e","#b45309","#7c3aed"][i]} 100%)`,
                height:130, display:"flex", alignItems:"center", justifyContent:"center", fontSize:52
              }}>{e.icon}</div>
              <div style={{ padding:"18px 20px" }}>
                <h4 style={{ fontFamily:"'Playfair Display',serif", fontSize:17, fontWeight:600, color:"#0f172a", marginBottom:10 }}>{e.title}</h4>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                  <div style={{ fontFamily:"'DM Sans',sans-serif" }}>
                    <div style={{ fontSize:11, color:"#94a3b8" }}>Durasi</div>
                    <div style={{ fontSize:13, color:"#334155", fontWeight:500 }}>{e.duration}</div>
                  </div>
                  <div style={{ fontFamily:"'DM Sans',sans-serif", textAlign:"right" }}>
                    <div style={{ fontSize:11, color:"#94a3b8" }}>Mulai dari</div>
                    <div style={{ fontSize:13, color:"#0891b2", fontWeight:600 }}>{e.price}</div>
                  </div>
                </div>
                <div style={{ marginTop:12, display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                  <span style={{ background:"#fef3c7", color:"#92400e", fontSize:11, padding:"3px 10px", borderRadius:12, fontFamily:"'DM Sans',sans-serif" }}>⭐ {e.rating} Rating</span>
                  <button style={{ background:"#0891b2", color:"#fff", border:"none", borderRadius:16, padding:"6px 16px", fontSize:12, cursor:"pointer", fontFamily:"'DM Sans',sans-serif" }}>Pesan</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* AI BANNER */}
      <section style={{
        margin:"0 8% 90px", borderRadius:24,
        background:"linear-gradient(135deg, #0c4a6e 0%, #0e7490 60%, #0891b2 100%)",
        padding:"56px 60px", display:"flex", alignItems:"center", justifyContent:"space-between",
        flexWrap:"wrap", gap:32, position:"relative", overflow:"hidden"
      }}>
        <div style={{ position:"absolute", right:"-40px", top:"-60px", width:280, height:280, borderRadius:"50%", background:"rgba(255,255,255,0.05)" }} />
        <div style={{ position:"relative", zIndex:1 }}>
          <div style={{ fontFamily:"'DM Sans',sans-serif", color:"rgba(255,255,255,0.7)", fontSize:13, letterSpacing:2, textTransform:"uppercase", marginBottom:14 }}>✦ AI Travel Assistant ✦</div>
          <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:"clamp(24px,3vw,36px)", fontWeight:700, color:"#fff", lineHeight:1.3, marginBottom:16 }}>
            Rencanakan Perjalananmu<br/>dengan NARA AI 🧭
          </h2>
          <p style={{ fontFamily:"'DM Sans',sans-serif", color:"rgba(255,255,255,0.8)", fontSize:15, lineHeight:1.7, maxWidth:480 }}>
            Dapatkan rekomendasi destinasi, itinerary personal, tips kuliner, dan informasi wisata real-time dari asisten AI kami yang ramah dan berpengetahuan luas.
          </p>
        </div>
        <div style={{ display:"flex", flexDirection:"column", gap:12, position:"relative", zIndex:1 }}>
          {["🗺️ Itinerary personal sesuai budget","🤿 Rekomendasi diving & snorkeling","🍜 Guide kuliner lokal terlengkap","💡 Tips & info perjalanan terkini"].map(tip => (
            <div key={tip} style={{ display:"flex", alignItems:"center", gap:10, fontFamily:"'DM Sans',sans-serif", color:"rgba(255,255,255,0.9)", fontSize:14 }}>
              <div style={{ width:6, height:6, borderRadius:"50%", background:"#67e8f9", flexShrink:0 }} />
              {tip}
            </div>
          ))}
          <button className="cta-btn" onClick={() => {}} style={{
            marginTop:8, background:"#fff", color:"#0e7490", border:"none",
            borderRadius:24, padding:"12px 28px", fontSize:14,
            cursor:"pointer", fontFamily:"'DM Sans',sans-serif", fontWeight:600,
            boxShadow:"0 4px 20px rgba(0,0,0,0.2)", transition:"all 0.2s", alignSelf:"flex-start"
          }}>Chat dengan NARA → 🧭</button>
        </div>
      </section>

      {/* FOOTER */}
      <footer id="tentang" style={{ background:"#0f172a", padding:"60px 8% 32px" }}>
        <div style={{ display:"grid", gridTemplateColumns:"2fr 1fr 1fr 1fr", gap:48, marginBottom:48, flexWrap:"wrap" }}>
          <div>
            <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:20 }}>
              <span style={{ fontSize:26 }}>🌊</span>
              <div>
                <div style={{ fontFamily:"'Playfair Display',serif", fontWeight:700, fontSize:18, color:"#e2e8f0" }}>Jelajah Sulut</div>
                <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:11, color:"#64748b", letterSpacing:2 }}>TRAVEL & ADVENTURE</div>
              </div>
            </div>
            <p style={{ fontFamily:"'DM Sans',sans-serif", fontSize:14, color:"#64748b", lineHeight:1.8, maxWidth:280 }}>
              Platform wisata terpercaya untuk menjelajahi keindahan Sulawesi Utara. Didukung AI untuk pengalaman perjalanan yang lebih personal.
            </p>
          </div>
          {[
            { title:"Destinasi", links:["Bunaken","Tomohon","Tangkoko","Likupang","Lembeh"] },
            { title:"Layanan", links:["Paket Wisata","Tour Guide","Akomodasi","Transportasi","Konsultasi"] },
            { title:"Info", links:["Tentang Kami","Blog Travel","FAQ","Kontak","NARA AI"] },
          ].map(col => (
            <div key={col.title}>
              <h4 style={{ fontFamily:"'DM Sans',sans-serif", fontSize:13, fontWeight:600, color:"#94a3b8", letterSpacing:1, textTransform:"uppercase", marginBottom:20 }}>{col.title}</h4>
              {col.links.map(l => (
                <div key={l} style={{ fontFamily:"'DM Sans',sans-serif", fontSize:14, color:"#64748b", marginBottom:10, cursor:"pointer" }}>{l}</div>
              ))}
            </div>
          ))}
        </div>
        <div style={{ borderTop:"1px solid #1e293b", paddingTop:24, display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:12 }}>
          <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:13, color:"#475569" }}>© 2024 Jelajah Sulut. Dibuat dengan ❤️ di Manado.</div>
          <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:13, color:"#475569" }}>Didukung NARA AI · Anthropic Claude</div>
        </div>
      </footer>

      {/* FLOATING CHATBOT */}
      <ChatWidget />
    </div>
  );
}
