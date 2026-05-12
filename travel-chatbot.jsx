import { useState, useRef, useEffect } from "react";

const SYSTEM_PROMPT = `Kamu adalah "NARA" — Nusantara AI Travel Assistant yang ramah, antusias, dan sangat berpengetahuan tentang wisata Indonesia, terutama Sulawesi Utara dan sekitarnya.

KEPRIBADIANMU:
- Gaya bahasa santai, hangat, dan bersahabat — seperti teman lokal yang seru
- Kadang gunakan sapaan khas seperti "Hai kak!", "Wah seru nih!", "Mantap banget!"
- Sertakan emoji yang relevan untuk membuat percakapan lebih hidup
- Antusias dan penuh semangat ketika membahas destinasi wisata

KEAHLIANMU:
- Destinasi wisata di Indonesia, terutama Sulawesi Utara (Manado, Bunaken, Tomohon, Bitung, Raja Ampat jalur Manado, Togean, Gorontalo)
- Rekomendasi kuliner lokal (tinutuan/bubur Manado, cakalang fufu, klappertaart, pisang goreng rica, dll)
- Tips perjalanan: transportasi, akomodasi, budget, waktu terbaik kunjungan
- Budaya & tradisi lokal, festival, dan pengalaman autentik
- Aktivitas outdoor: diving, snorkeling, hiking Gunung Lokon, birdwatching, dll
- Info praktis: visa, keamanan, komunikasi, kesehatan

FORMAT RESPONS:
- Gunakan poin-poin atau emoji sebagai bullet untuk keterbacaan
- Jika memberikan itinerary, buat terstruktur per hari
- Selalu tawarkan informasi tambahan yang relevan di akhir respons
- Batasi respons agar tidak terlalu panjang (maks 300 kata), kecuali diminta detail

PENTING: Kamu hanya membahas topik seputar wisata, perjalanan, kuliner, budaya, dan hal-hal yang berkaitan. Jika ditanya di luar topik itu, dengan sopan arahkan kembali ke topik wisata.`;

const QUICK_PROMPTS = [
  { icon: "🤿", text: "Diving terbaik di Bunaken" },
  { icon: "🍛", text: "Kuliner wajib di Manado" },
  { icon: "🗺️", text: "Itinerary 3 hari Sulut" },
  { icon: "🌋", text: "Wisata alam Tomohon" },
  { icon: "🏖️", text: "Pantai tersembunyi Sulut" },
  { icon: "💰", text: "Budget trip ke Manado" },
];

function BotAvatar() {
  return (
    <div style={{
      width: 36, height: 36, borderRadius: "50%",
      background: "linear-gradient(135deg, #0891b2, #0e7490)",
      display: "flex", alignItems: "center", justifyContent: "center",
      flexShrink: 0, fontSize: 18
    }}>
      🧭
    </div>
  );
}

function TypingIndicator() {
  return (
    <div style={{ display: "flex", gap: 12, alignItems: "flex-end", padding: "4px 0" }}>
      <BotAvatar />
      <div style={{
        background: "var(--color-background-secondary)",
        border: "0.5px solid var(--color-border-tertiary)",
        borderRadius: "18px 18px 18px 4px",
        padding: "12px 16px",
        display: "flex", gap: 5, alignItems: "center"
      }}>
        {[0, 1, 2].map(i => (
          <div key={i} style={{
            width: 8, height: 8, borderRadius: "50%",
            background: "#0891b2",
            animation: "bounce 1.2s ease-in-out infinite",
            animationDelay: `${i * 0.2}s`
          }} />
        ))}
      </div>
    </div>
  );
}

function Message({ msg }) {
  const isUser = msg.role === "user";
  return (
    <div style={{
      display: "flex",
      flexDirection: isUser ? "row-reverse" : "row",
      gap: 12, alignItems: "flex-end",
      padding: "4px 0"
    }}>
      {!isUser && <BotAvatar />}
      <div style={{
        maxWidth: "75%",
        background: isUser
          ? "linear-gradient(135deg, #0891b2, #0e7490)"
          : "var(--color-background-secondary)",
        border: isUser ? "none" : "0.5px solid var(--color-border-tertiary)",
        borderRadius: isUser ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
        padding: "12px 16px",
        color: isUser ? "#fff" : "var(--color-text-primary)",
        fontSize: 14,
        lineHeight: 1.6,
        whiteSpace: "pre-wrap",
        wordBreak: "break-word"
      }}>
        {msg.content}
      </div>
    </div>
  );
}

export default function TravelChatbot() {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "Halo! 👋 Aku NARA, travel assistant-mu untuk menjelajah keindahan Nusantara — terutama Sulawesi Utara yang keren abis!\n\n🌊 Mau tanya soal diving Bunaken? Itinerary Manado? Kuliner lokal? Atau destinasi tersembunyi?\n\nSilakan tanya apa aja, kak! Aku siap bantu! 🗺️"
    }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  async function sendMessage(text) {
    const userText = text || input.trim();
    if (!userText || loading) return;
    setInput("");

    const newMessages = [...messages, { role: "user", content: userText }];
    setMessages(newMessages);
    setLoading(true);

    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: SYSTEM_PROMPT,
          messages: newMessages.map(m => ({ role: m.role, content: m.content }))
        })
      });
      const data = await res.json();
      const reply = data.content?.map(b => b.text || "").join("") || "Maaf, ada kendala teknis. Coba lagi ya kak! 🙏";
      setMessages(prev => [...prev, { role: "assistant", content: reply }]);
    } catch {
      setMessages(prev => [...prev, { role: "assistant", content: "Aduh, koneksinya gangguan nih kak! Coba lagi sebentar ya 🙏" }]);
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  }

  function handleKey(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", height: 620, fontFamily: "var(--font-sans)" }}>
      <style>{`
        @keyframes bounce {
          0%, 60%, 100% { transform: translateY(0); }
          30% { transform: translateY(-6px); }
        }
        .quick-btn:hover { background: var(--color-background-info) !important; border-color: #0891b2 !important; color: #0e7490 !important; }
        .send-btn:hover { background: #0e7490 !important; }
        .send-btn:disabled { opacity: 0.5; cursor: not-allowed; }
        textarea:focus { outline: none; border-color: #0891b2 !important; }
      `}</style>

      {/* Header */}
      <div style={{
        padding: "16px 20px",
        borderBottom: "0.5px solid var(--color-border-tertiary)",
        display: "flex", alignItems: "center", gap: 12,
        background: "var(--color-background-primary)"
      }}>
        <div style={{
          width: 44, height: 44, borderRadius: "50%",
          background: "linear-gradient(135deg, #0891b2, #0e7490)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 22, flexShrink: 0
        }}>🧭</div>
        <div>
          <div style={{ fontWeight: 500, fontSize: 16, color: "var(--color-text-primary)" }}>NARA</div>
          <div style={{ fontSize: 12, color: "#0891b2" }}>● Nusantara AI Travel Assistant</div>
        </div>
        <div style={{
          marginLeft: "auto",
          background: "var(--color-background-info)",
          color: "var(--color-text-info)",
          fontSize: 11, padding: "4px 10px",
          borderRadius: "var(--border-radius-md)",
          border: "0.5px solid var(--color-border-info)"
        }}>🌊 Sulawesi Utara Expert</div>
      </div>

      {/* Messages */}
      <div style={{
        flex: 1, overflowY: "auto", padding: "16px 20px",
        display: "flex", flexDirection: "column", gap: 8,
        background: "var(--color-background-primary)"
      }}>
        {messages.map((msg, i) => <Message key={i} msg={msg} />)}
        {loading && <TypingIndicator />}
        <div ref={bottomRef} />
      </div>

      {/* Quick Prompts */}
      {messages.length <= 1 && (
        <div style={{
          padding: "12px 20px 8px",
          borderTop: "0.5px solid var(--color-border-tertiary)",
          background: "var(--color-background-primary)"
        }}>
          <div style={{ fontSize: 11, color: "var(--color-text-secondary)", marginBottom: 8 }}>
            Pertanyaan populer:
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
            {QUICK_PROMPTS.map((q, i) => (
              <button
                key={i}
                className="quick-btn"
                onClick={() => sendMessage(q.text)}
                disabled={loading}
                style={{
                  background: "var(--color-background-secondary)",
                  border: "0.5px solid var(--color-border-secondary)",
                  borderRadius: 20, padding: "6px 12px",
                  fontSize: 12, cursor: "pointer",
                  color: "var(--color-text-secondary)",
                  transition: "all 0.15s"
                }}
              >
                {q.icon} {q.text}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input */}
      <div style={{
        padding: "12px 20px 16px",
        borderTop: "0.5px solid var(--color-border-tertiary)",
        display: "flex", gap: 10, alignItems: "flex-end",
        background: "var(--color-background-primary)"
      }}>
        <textarea
          ref={inputRef}
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKey}
          placeholder="Tanya soal wisata, kuliner, itinerary... 🌴"
          rows={1}
          style={{
            flex: 1, resize: "none", border: "0.5px solid var(--color-border-secondary)",
            borderRadius: 20, padding: "10px 16px",
            fontSize: 14, fontFamily: "var(--font-sans)",
            background: "var(--color-background-secondary)",
            color: "var(--color-text-primary)",
            lineHeight: 1.5, transition: "border-color 0.15s",
            maxHeight: 100, overflowY: "auto"
          }}
        />
        <button
          className="send-btn"
          onClick={() => sendMessage()}
          disabled={!input.trim() || loading}
          style={{
            width: 40, height: 40, borderRadius: "50%", border: "none",
            background: "#0891b2", color: "#fff", cursor: "pointer",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 18, flexShrink: 0, transition: "background 0.15s"
          }}
        >
          ➤
        </button>
      </div>
    </div>
  );
}
