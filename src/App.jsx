import { useState, useRef, useCallback, useEffect } from "react";

// ── BRAND ───────────────────────────────────────────────────────
const EBS = {
  neon:    "#C8F000",
  black:   "#0A0A0A",
  gray:    "#808080",
  white:   "#FFFFFF",
  dark:    "#141414",
  mid:     "#2A2A2A",
};

// Real EBS logo as base64
const EBS_LOGO_B64 = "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";

// ── TEAMS WITH EBS STYLE ────────────────────────────────────────
// All jerseys incorporate EBS neon accent
const TEAMS = [
  { id: "mexico",    name: "México",    flag: "🇲🇽", primary: "#006847", secondary: "#CE1126", ebsAccent: true },
  { id: "brasil",    name: "Brasil",    flag: "🇧🇷", primary: "#009C3B", secondary: "#FFDF00", ebsAccent: true },
  { id: "argentina", name: "Argentina", flag: "🇦🇷", primary: "#74ACDF", secondary: "#FFFFFF", ebsAccent: true },
  { id: "españa",    name: "España",    flag: "🇪🇸", primary: "#AA151B", secondary: "#F1BF00", ebsAccent: true },
  { id: "alemania",  name: "Alemania",  flag: "🇩🇪", primary: "#1A1A1A", secondary: "#DD0000", ebsAccent: true },
  { id: "francia",   name: "Francia",   flag: "🇫🇷", primary: "#002395", secondary: "#ED2939", ebsAccent: true },
];

const TOURNAMENTS = ["World Cup 2026", "Champions League", "Copa América", "Euros 2028"];

// ── EBS JERSEY SVG (with neon EBS branding) ──────────────────────
const JerseySVG = ({ team, number, size = 120 }) => (
  <svg width={size} height={size} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Jersey body */}
    <path d="M30 25 L10 45 L20 50 L20 105 L100 105 L100 50 L110 45 L90 25 L75 35 Q60 42 45 35 Z" fill={team.primary} />
    {/* Collar */}
    <path d="M45 35 Q60 48 75 35 Q68 28 60 30 Q52 28 45 35Z" fill={team.secondary} />
    {/* EBS neon stripe across chest */}
    <rect x="20" y="55" width="80" height="5" fill={EBS.neon} opacity="0.85" rx="1"/>
    {/* Sleeves */}
    <path d="M30 25 L10 45 L20 50 L20 42 L35 28Z" fill={team.secondary} opacity="0.8"/>
    <path d="M90 25 L110 45 L100 50 L100 42 L85 28Z" fill={team.secondary} opacity="0.8"/>
    {/* Number */}
    <text x="60" y="90" textAnchor="middle" fill="white" fontSize="28" fontWeight="bold"
      fontFamily="'Bebas Neue', Arial Black, sans-serif" opacity="0.95">{number}</text>
    {/* EBS tiny logo dot on chest */}
    <circle cx="60" cy="46" r="5" fill={EBS.neon}/>
    <text x="60" y="49.5" textAnchor="middle" fill={EBS.black} fontSize="6" fontWeight="bold"
      fontFamily="Arial Black">e</text>
  </svg>
);

// ── QR CODE COMPONENT (using QR API) ─────────────────────────────
const QRCode = ({ value, size = 140 }) => (
  <img
    src={`https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encodeURIComponent(value)}&color=C8F000&bgcolor=0A0A0A&margin=2`}
    alt="QR Code"
    width={size}
    height={size}
    style={{ imageRendering: "pixelated" }}
  />
);

// ── SHARE MODAL ───────────────────────────────────────────────────
const ShareModal = ({ onClose, playerName }) => {
  const shareUrl = `https://ebs.photobooth.mx/jugador/${encodeURIComponent(playerName)}`;
  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 100,
      background: "rgba(0,0,0,0.92)",
      display: "flex", alignItems: "center", justifyContent: "center",
      padding: 20,
    }} onClick={onClose}>
      <div style={{
        background: EBS.dark,
        border: `1px solid ${EBS.mid}`,
        maxWidth: 360, width: "100%",
        padding: 32,
        textAlign: "center",
      }} onClick={e => e.stopPropagation()}>
        {/* EBS Logo */}
        <img
          src={`data:image/jpeg;base64,${EBS_LOGO_B64}`}
          alt="Event Brand Soul"
          style={{ width: 64, height: 64, borderRadius: "50%", marginBottom: 16, objectFit: "cover" }}
        />
        <div style={{ fontFamily: "'Black Han Sans', sans-serif", fontSize: 22, letterSpacing: 3, color: EBS.neon, marginBottom: 4 }}>
          COMPARTE TU CARTA
        </div>
        <p style={{ fontFamily: "Barlow Condensed", fontSize: 15, color: EBS.gray, letterSpacing: 1, marginBottom: 24 }}>
          Escanea el QR con tu celular para guardar y compartir tu tarjeta de jugador
        </p>

        {/* QR */}
        <div style={{
          display: "inline-block",
          padding: 12,
          background: EBS.black,
          border: `2px solid ${EBS.neon}`,
          marginBottom: 20,
        }}>
          <QRCode value={shareUrl} size={140} />
        </div>

        <div style={{ fontSize: 11, letterSpacing: 4, color: EBS.mid, marginBottom: 20, fontFamily: "Barlow Condensed" }}>
          EVENT BRAND SOUL · WORLD CUP 2026
        </div>

        <button
          onClick={onClose}
          style={{
            background: EBS.neon, color: EBS.black,
            border: "none", padding: "12px 32px",
            fontFamily: "'Black Han Sans', sans-serif",
            fontSize: 16, letterSpacing: 2, cursor: "pointer",
            clipPath: "polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px))",
          }}
        >
          CERRAR
        </button>
      </div>
    </div>
  );
};

// ── MAIN APP ──────────────────────────────────────────────────────
export default function EBSPhotoBoothV2() {
  const [step, setStep]                 = useState("intro");
  const [team, setTeam]                 = useState(TEAMS[0]);
  const [name, setName]                 = useState("");
  const [number, setNumber]             = useState("10");
  const [tournament, setTournament]     = useState(TOURNAMENTS[0]);
  const [stream, setStream]             = useState(null);
  const [photo, setPhoto]               = useState(null);
  const [card, setCard]                 = useState(null);
  const [error, setError]               = useState(null);
  const [showQR, setShowQR]             = useState(false);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  const startCamera = async () => {
    try {
      const ms = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user", width: { ideal: 720 }, height: { ideal: 960 } },
      });
      setStream(ms);
      if (videoRef.current) videoRef.current.srcObject = ms;
      setStep("camera"); setError(null);
    } catch {
      setError("No se pudo acceder a la cámara. Verifica los permisos del navegador.");
    }
  };

  const stopCamera = useCallback(() => {
    if (stream) { stream.getTracks().forEach(t => t.stop()); setStream(null); }
  }, [stream]);

  const capturePhoto = () => {
    const v = videoRef.current, c = canvasRef.current;
    if (!v || !c) return;
    c.width = v.videoWidth; c.height = v.videoHeight;
    c.getContext("2d").drawImage(v, 0, 0);
    const dataUrl = c.toDataURL("image/jpeg", 0.85);
    setPhoto(dataUrl); stopCamera();
    setStep("processing"); generateCard(dataUrl);
  };

  const generateCard = async (imgUrl) => {
    try {
      const b64 = imgUrl.split(",")[1];
      const playerName = name || "JUGADOR EBS";
      const prompt = `Eres el sistema de generación de tarjetas de jugador para Event Brand Soul (EBS), una agencia de activaciones de marca.
Analiza la foto y crea una tarjeta de jugador de fútbol para "${playerName}", equipo ${team.name}, dorsal #${number}, torneo ${tournament}.
Responde SOLO en JSON válido (sin markdown, sin backticks):
{
  "position": "Delantero|Mediocampista|Defensa|Portero",
  "stats": { "velocidad": 85, "disparo": 88, "pase": 82, "regate": 90, "defensa": 65, "fisico": 80 },
  "overall": 88,
  "description": "2 oraciones emocionantes sobre este jugador en español.",
  "specialMove": "Nombre creativo en español de su movimiento especial",
  "ebsRole": "Rol creativo dentro de Event Brand Soul (ej: Director de Impacto, Estratega de Marca, Campeón del Storytelling)"
}
Todos los valores de stats deben ser enteros entre 75 y 99. overall entre 82 y 99.`;

      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: [{
            role: "user",
            content: [
              { type: "image", source: { type: "base64", media_type: "image/jpeg", data: b64 } },
              { type: "text", text: prompt },
            ],
          }],
        }),
      });
      const data = await res.json();
      const raw = data.content.map(i => i.text || "").join("");
      const clean = raw.replace(/```json|```/g, "").trim();
      const parsed = JSON.parse(clean);
      setCard({ ...parsed, name: playerName.toUpperCase(), team, number, tournament, photo: imgUrl });
      setStep("result");
    } catch {
      setError("Error generando la tarjeta. Intenta de nuevo.");
      setStep("intro");
    }
  };

  const reset = () => {
    setStep("intro"); setPhoto(null); setCard(null); setError(null); setShowQR(false);
  };

  const css = `
    @import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@300;400;600;700;900&family=Black+Han+Sans&display=swap');
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body { background: #0A0A0A; }

    .grid-bg {
      position: fixed; inset: 0; pointer-events: none;
      background-image:
        linear-gradient(rgba(200,240,0,0.025) 1px, transparent 1px),
        linear-gradient(90deg, rgba(200,240,0,0.025) 1px, transparent 1px);
      background-size: 28px 28px;
    }

    .ebs-btn {
      display: inline-flex; align-items: center; gap: 8px;
      background: ${EBS.neon}; color: ${EBS.black};
      border: none; padding: 14px 36px;
      font-family: 'Black Han Sans', sans-serif;
      font-size: 18px; letter-spacing: 2px; cursor: pointer;
      clip-path: polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px));
      transition: all .2s;
    }
    .ebs-btn:hover { filter: brightness(1.1); transform: translateY(-1px); box-shadow: 0 8px 24px rgba(200,240,0,0.25); }
    .ebs-btn-ghost {
      background: transparent; color: ${EBS.white};
      border: 1px solid ${EBS.mid}; padding: 12px 28px;
      font-family: 'Barlow Condensed', sans-serif;
      font-size: 16px; letter-spacing: 3px; cursor: pointer; transition: all .2s;
    }
    .ebs-btn-ghost:hover { border-color: ${EBS.neon}; color: ${EBS.neon}; }

    .team-pill {
      border: 1px solid ${EBS.mid}; padding: 10px 14px; cursor: pointer;
      transition: all .18s; background: transparent; text-align: center;
      font-family: 'Barlow Condensed', sans-serif;
      font-size: 14px; letter-spacing: 2px; color: rgba(255,255,255,0.5);
      clip-path: polygon(4px 0, 100% 0, calc(100% - 4px) 100%, 0 100%);
    }
    .team-pill.active, .team-pill:hover { border-color: ${EBS.neon}; color: ${EBS.neon}; background: rgba(200,240,0,0.06); }

    .ebs-input {
      background: ${EBS.dark}; border: 1px solid ${EBS.mid};
      color: ${EBS.white}; padding: 12px 16px; width: 100%;
      font-family: 'Barlow Condensed', sans-serif; font-size: 18px; letter-spacing: 1px; outline: none;
      transition: border-color .2s;
    }
    .ebs-input:focus { border-color: ${EBS.neon}; }
    .ebs-input::placeholder { color: ${EBS.gray}; }
    select.ebs-input { cursor: pointer; }
    select.ebs-input option { background: #1a1a1a; }

    .label { font-family: 'Barlow Condensed', sans-serif; font-size: 11px; letter-spacing: 5px; color: ${EBS.neon}; margin-bottom: 10px; text-transform: uppercase; }

    @keyframes fadeUp { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }
    @keyframes scanMove { from { top:0; } to { top:100%; } }
    @keyframes spin { to { transform:rotate(360deg); } }
    @keyframes blink { 0%,100%{opacity:1}50%{opacity:.3} }
    @keyframes barGrow { from { width:0; } to { width:var(--w); } }

    .fade-up { animation: fadeUp .45s ease both; }
    .spinner { animation: spin 1s linear infinite; }
    video { width:100%; display:block; transform:scaleX(-1); }

    .stat-bar { height: 3px; background: ${EBS.mid}; position: relative; overflow: hidden; border-radius: 2px; }
    .stat-fill { height:100%; position:absolute; left:0; top:0;
      background: linear-gradient(90deg, ${EBS.gray}, ${EBS.neon});
      animation: barGrow .9s ease forwards; border-radius: 2px; }
  `;

  return (
    <div style={{ minHeight: "100vh", background: EBS.black, fontFamily: "'Barlow Condensed', sans-serif", color: EBS.white, position: "relative" }}>
      <style>{css}</style>
      <div className="grid-bg" />

      {/* ── TOPBAR ── */}
      <header style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "14px 24px", borderBottom: `1px solid ${EBS.mid}`,
        position: "relative", zIndex: 10, background: "rgba(10,10,10,0.9)",
        backdropFilter: "blur(8px)",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <img
            src={`data:image/jpeg;base64,${EBS_LOGO_B64}`}
            alt="Event Brand Soul"
            style={{ width: 40, height: 40, borderRadius: "50%", objectFit: "cover", border: `2px solid ${EBS.neon}` }}
          />
          <div style={{ lineHeight: 1.1 }}>
            <div style={{ fontSize: 9, letterSpacing: 5, color: EBS.neon }}>EVENT BRAND SOUL</div>
            <div style={{ fontSize: 16, letterSpacing: 3, fontFamily: "'Black Han Sans', sans-serif", color: EBS.white }}>PHOTO BOOTH</div>
          </div>
        </div>
        <div style={{
          fontSize: 10, letterSpacing: 4, color: EBS.gray,
          padding: "6px 14px", border: `1px solid ${EBS.mid}`,
          clipPath: "polygon(4px 0, 100% 0, calc(100% - 4px) 100%, 0 100%)",
        }}>
          WORLD CUP 2026
        </div>
      </header>

      {/* NEON LINE */}
      <div style={{ height: 3, background: `linear-gradient(90deg, transparent, ${EBS.neon}, transparent)` }} />

      {/* ── MAIN ── */}
      <main style={{ maxWidth: 560, margin: "0 auto", padding: "28px 20px 60px", position: "relative", zIndex: 2 }}>

        {/* ── INTRO ── */}
        {step === "intro" && (
          <div className="fade-up">
            <div style={{ marginBottom: 28 }}>
              <div style={{ fontSize: 11, letterSpacing: 6, color: EBS.neon, marginBottom: 8 }}>ACTIVACIÓN DIGITAL</div>
              <h1 style={{
                fontFamily: "'Black Han Sans', sans-serif",
                fontSize: "clamp(38px, 9vw, 68px)", lineHeight: .9, letterSpacing: -1,
              }}>
                CONVIÉRTETE<br />
                <span style={{ color: EBS.neon }}>EN CARTA</span><br />
                DE JUGADOR
              </h1>
              <div style={{ height: 2, background: `linear-gradient(90deg, ${EBS.neon}, transparent)`, margin: "12px 0" }} />
              <p style={{ fontSize: 16, color: EBS.gray, letterSpacing: 1 }}>
                Tómate una foto y la IA te transforma en un jugador estrella con tu propia playera EBS
              </p>
            </div>

            {/* TEAM SELECTION WITH JERSEY PREVIEW */}
            <div style={{ marginBottom: 24 }}>
              <div className="label">① Elige tu equipo</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 8 }}>
                {TEAMS.map(t => (
                  <div
                    key={t.id}
                    className={`team-pill${team.id === t.id ? " active" : ""}`}
                    onClick={() => setTeam(t)}
                  >
                    <div style={{ display: "flex", justifyContent: "center", marginBottom: 4 }}>
                      <JerseySVG team={t} number={number || "10"} size={52} />
                    </div>
                    <div style={{ fontSize: 18 }}>{t.flag}</div>
                    <div>{t.name.toUpperCase()}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Jersey preview large */}
            <div style={{
              background: EBS.dark, border: `1px solid ${EBS.mid}`,
              padding: "16px", marginBottom: 24, display: "flex", alignItems: "center", gap: 20,
            }}>
              <JerseySVG team={team} number={number || "10"} size={90} />
              <div>
                <div style={{ fontSize: 10, letterSpacing: 4, color: EBS.neon, marginBottom: 4 }}>TU PLAYERA EBS</div>
                <div style={{ fontFamily: "'Black Han Sans'", fontSize: 22, letterSpacing: 2 }}>{team.flag} {team.name.toUpperCase()}</div>
                <div style={{ fontSize: 13, color: EBS.gray, marginTop: 4, letterSpacing: 1 }}>
                  Con acento neón exclusivo Event Brand Soul
                </div>
              </div>
            </div>

            {/* NAME + NUMBER */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 80px", gap: 12, marginBottom: 16 }}>
              <div>
                <div className="label">② Tu nombre</div>
                <input className="ebs-input" type="text" maxLength={16} placeholder="ESCRIBE TU NOMBRE"
                  value={name} onChange={e => setName(e.target.value)} />
              </div>
              <div>
                <div className="label">Dorsal</div>
                <input className="ebs-input" type="number" min={1} max={99}
                  value={number} onChange={e => setNumber(e.target.value)} />
              </div>
            </div>

            {/* TOURNAMENT */}
            <div style={{ marginBottom: 32 }}>
              <div className="label">③ Torneo</div>
              <select className="ebs-input" value={tournament} onChange={e => setTournament(e.target.value)}>
                {TOURNAMENTS.map(t => <option key={t}>{t}</option>)}
              </select>
            </div>

            <div style={{ textAlign: "center" }}>
              <button className="ebs-btn" onClick={startCamera}>📸 TOMAR FOTO</button>
              {error && <p style={{ color: "#ff4466", marginTop: 14, fontSize: 15 }}>{error}</p>}
            </div>

            <div style={{ textAlign: "center", marginTop: 44 }}>
              <img src={`data:image/jpeg;base64,${EBS_LOGO_B64}`} alt="EBS"
                style={{ width: 32, height: 32, borderRadius: "50%", objectFit: "cover", opacity: 0.4 }} />
              <div style={{ fontSize: 10, letterSpacing: 5, color: EBS.mid, marginTop: 6 }}>POWERED BY EVENT BRAND SOUL × AI</div>
            </div>
          </div>
        )}

        {/* ── CAMERA ── */}
        {step === "camera" && (
          <div className="fade-up" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
            <div style={{ fontSize: 13, letterSpacing: 4, color: EBS.gray, textAlign: "center" }}>
              POSICIÓNATE AL CENTRO · MIRA A LA CÁMARA
            </div>

            {/* Jersey preview overlay hint */}
            <div style={{ display: "flex", alignItems: "center", gap: 10, background: EBS.dark, padding: "8px 16px", border: `1px solid ${EBS.mid}` }}>
              <JerseySVG team={team} number={number || "10"} size={36} />
              <span style={{ fontSize: 13, letterSpacing: 2, color: EBS.neon }}>{team.flag} {team.name.toUpperCase()} · #{number}</span>
            </div>

            <div style={{ position: "relative", width: "100%", border: `1px solid ${EBS.mid}`, overflow: "hidden" }}>
              <video ref={videoRef} autoPlay playsInline muted />
              <div style={{
                position: "absolute", width: "100%", height: 2,
                background: `linear-gradient(90deg, transparent, ${EBS.neon}, transparent)`,
                animation: "scanMove 2s linear infinite", opacity: .6,
              }} />
              {[["top","left"],["top","right"],["bottom","left"],["bottom","right"]].map(([v,h]) => (
                <div key={v+h} style={{
                  position: "absolute", width: 22, height: 22, [v]: 10, [h]: 10,
                  borderTop: v==="top" ? `2px solid ${EBS.neon}` : "none",
                  borderBottom: v==="bottom" ? `2px solid ${EBS.neon}` : "none",
                  borderLeft: h==="left" ? `2px solid ${EBS.neon}` : "none",
                  borderRight: h==="right" ? `2px solid ${EBS.neon}` : "none",
                }} />
              ))}
              {/* EBS watermark */}
              <div style={{
                position: "absolute", bottom: 10, right: 10,
                fontSize: 9, letterSpacing: 3, color: "rgba(200,240,0,0.5)",
                fontFamily: "Barlow Condensed",
              }}>EVENT BRAND SOUL</div>
            </div>

            <div style={{ display: "flex", gap: 14 }}>
              <button className="ebs-btn" onClick={capturePhoto}>⚡ CAPTURAR</button>
              <button className="ebs-btn-ghost" onClick={() => { stopCamera(); setStep("intro"); }}>← ATRÁS</button>
            </div>
            <canvas ref={canvasRef} style={{ display: "none" }} />
          </div>
        )}

        {/* ── PROCESSING ── */}
        {step === "processing" && (
          <div className="fade-up" style={{ textAlign: "center", padding: "60px 0" }}>
            <JerseySVG team={team} number={number || "10"} size={80} />
            <div style={{ width: 56, height: 56, border: `3px solid ${EBS.mid}`, borderTopColor: EBS.neon, borderRadius: "50%", margin: "24px auto 20px", animation: "spin 1s linear infinite" }} />
            <div style={{ fontFamily: "'Black Han Sans'", fontSize: 34, letterSpacing: 4, color: EBS.neon, marginBottom: 8 }}>GENERANDO</div>
            <p style={{ color: EBS.gray, fontSize: 15, letterSpacing: 2 }}>La IA está creando tu carta de jugador EBS…</p>
            <div style={{ display: "flex", justifyContent: "center", gap: 6, marginTop: 24 }}>
              {[0,1,2].map(i => (
                <div key={i} style={{ width: 8, height: 8, borderRadius: "50%", background: EBS.neon, animation: `blink 1.2s ease ${i*0.2}s infinite` }} />
              ))}
            </div>
          </div>
        )}

        {/* ── RESULT ── */}
        {step === "result" && card && (
          <div className="fade-up">
            {/* ─ PLAYER CARD ─ */}
            <div style={{ background: EBS.dark, border: `1px solid ${EBS.mid}`, overflow: "hidden", position: "relative" }}>

              {/* TOP GRADIENT BAR */}
              <div style={{ height: 5, background: `linear-gradient(90deg, ${card.team.primary}, ${EBS.neon}, ${card.team.secondary})` }} />

              {/* CARD HEADER */}
              <div style={{
                padding: "20px 20px 0",
                background: `linear-gradient(135deg, ${EBS.black} 55%, ${card.team.primary}18)`,
                display: "flex", justifyContent: "space-between", alignItems: "flex-start",
              }}>
                <div>
                  <div style={{ fontFamily: "'Black Han Sans'", fontSize: 80, lineHeight: 1, color: EBS.white, textShadow: `0 0 40px ${EBS.neon}30` }}>
                    {card.overall}
                  </div>
                  <div style={{ fontSize: 13, letterSpacing: 4, color: EBS.neon, marginTop: 2 }}>{card.position?.toUpperCase()}</div>
                  <div style={{ fontSize: 26, marginTop: 6 }}>{card.team.flag}</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  {/* EBS Logo top right */}
                  <img src={`data:image/jpeg;base64,${EBS_LOGO_B64}`} alt="EBS"
                    style={{ width: 36, height: 36, borderRadius: "50%", objectFit: "cover", border: `1px solid ${EBS.neon}`, marginBottom: 8 }} />
                  <div style={{ fontSize: 9, letterSpacing: 3, color: EBS.gray }}>{card.tournament}</div>
                  <div style={{ fontFamily: "'Black Han Sans'", fontSize: 64, lineHeight: 1, color: "rgba(200,240,0,0.1)", letterSpacing: -4 }}>#{card.number}</div>
                </div>
              </div>

              {/* PHOTO */}
              <div style={{ display: "flex", justifyContent: "center", marginTop: -6, paddingBottom: 16, position: "relative" }}>
                <div style={{
                  width: 180, height: 180, borderRadius: "50%",
                  overflow: "hidden",
                  border: `3px solid ${EBS.neon}`,
                  boxShadow: `0 0 0 4px ${EBS.black}, 0 0 50px ${EBS.neon}30`,
                }}>
                  <img src={card.photo} alt="player" style={{ width: "100%", height: "100%", objectFit: "cover", transform: "scaleX(-1)" }} />
                </div>
                {/* Jersey badge */}
                <div style={{ position: "absolute", bottom: 10, right: "calc(50% - 120px)" }}>
                  <JerseySVG team={card.team} number={card.number} size={54} />
                </div>
              </div>

              {/* NAME */}
              <div style={{ textAlign: "center", padding: "0 20px 14px", borderBottom: `1px solid ${EBS.mid}` }}>
                <div style={{ fontFamily: "'Black Han Sans'", fontSize: 32, letterSpacing: 4 }}>{card.name}</div>
                <div style={{ fontSize: 11, letterSpacing: 4, color: EBS.neon, marginTop: 3 }}>{card.specialMove?.toUpperCase()}</div>
                <div style={{ fontSize: 11, letterSpacing: 3, color: EBS.gray, marginTop: 2, fontStyle: "italic" }}>{card.ebsRole}</div>
              </div>

              {/* STATS */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr" }}>
                {Object.entries(card.stats || {}).map(([k, v], i, arr) => (
                  <div key={k} style={{
                    padding: "12px 20px",
                    borderRight: i % 2 === 0 ? `1px solid ${EBS.mid}` : "none",
                    borderBottom: i < arr.length - 2 ? `1px solid ${EBS.mid}` : "none",
                  }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                      <span style={{ fontSize: 11, letterSpacing: 3, color: EBS.gray, textTransform: "uppercase" }}>{k}</span>
                      <span style={{ fontFamily: "'Black Han Sans'", fontSize: 20, color: EBS.neon, lineHeight: 1 }}>{v}</span>
                    </div>
                    <div className="stat-bar"><div className="stat-fill" style={{ "--w": `${v}%`, width: `${v}%` }} /></div>
                  </div>
                ))}
              </div>

              {/* DESCRIPTION */}
              <div style={{ padding: "14px 20px", borderTop: `1px solid ${EBS.mid}`, background: EBS.black }}>
                <p style={{ fontSize: 15, color: EBS.gray, lineHeight: 1.6, fontStyle: "italic" }}>{card.description}</p>
              </div>

              {/* FOOTER BAR */}
              <div style={{
                padding: "10px 20px",
                background: EBS.neon,
                display: "flex", justifyContent: "space-between", alignItems: "center",
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <img src={`data:image/jpeg;base64,${EBS_LOGO_B64}`} alt="EBS"
                    style={{ width: 22, height: 22, borderRadius: "50%", objectFit: "cover" }} />
                  <span style={{ fontFamily: "'Black Han Sans'", fontSize: 13, letterSpacing: 2, color: EBS.black }}>EVENT BRAND SOUL</span>
                </div>
                <span style={{ fontSize: 10, letterSpacing: 3, color: EBS.black }}>WORLD CUP 2026</span>
              </div>
            </div>

            {/* ─ ACTIONS ─ */}
            <div style={{ display: "flex", gap: 12, marginTop: 20, justifyContent: "center", flexWrap: "wrap" }}>
              <button className="ebs-btn" onClick={() => setShowQR(true)}>📱 COMPARTIR QR</button>
              <button className="ebs-btn-ghost" onClick={reset}>🔄 NUEVA FOTO</button>
            </div>

            <div style={{ textAlign: "center", marginTop: 28 }}>
              <div style={{ fontSize: 10, letterSpacing: 5, color: EBS.mid }}>POWERED BY EVENT BRAND SOUL × AI</div>
            </div>
          </div>
        )}
      </main>

      {/* ── QR MODAL ── */}
      {showQR && card && (
        <ShareModal onClose={() => setShowQR(false)} playerName={card.name} />
      )}
    </div>
  );
}
