import { useState } from "react";

const TYPES = {
  food:    { label: "Restaurant",   emoji: "🍽️", color: "#D4520A", bg: "#FEF3EE" },
  bar:     { label: "Cocktail bar", emoji: "🍹", color: "#4A52C4", bg: "#F0F0FE" },
  rooftop: { label: "Rooftop",      emoji: "🌅", color: "#B07D00", bg: "#FEF8EC" },
  club:    { label: "Dancing",      emoji: "🎶", color: "#1E7A40", bg: "#EEF8F2" },
};

const PLACES = [
  { id:0,  name:"Ralph's",                arr:"6th",  type:"food",    addr:"173 Bd Saint-Germain",                  hours:"Daily 12–4:30pm & 6:30–10:30pm",              desc:"Chic Ralph Lauren garden restaurant in Saint-Germain. Celebrity sightings, a gorgeous summer terrace, and lobster rolls worth every euro.",  maps:"https://maps.google.com/?q=Ralph%27s+Restaurant+173+Bd+Saint-Germain+Paris", lat:48.8535, lng:2.3336 },
  { id:1,  name:"Semilla",                arr:"6th",  type:"food",    addr:"54 Rue de Seine",                       hours:"Daily from 7pm; Sat–Sun lunch too",             desc:"Contemporary French on Rue de Seine — seasonal, inventive cooking in a cool industrial-bistro space. One of the most bookable great restaurants in Paris.", maps:"https://maps.google.com/?q=Semilla+54+Rue+de+Seine+Paris", lat:48.8539, lng:2.3371 },
  { id:2,  name:"Pink Mamma",             arr:"9th",  type:"food",    addr:"20bis Rue de Douai, Pigalle",           hours:"Daily 12–2:15pm & 6–10:45pm",                  desc:"Five floors of floral-draped Italian joy in a bright pink Pigalle building. The truffle pasta is legendary. Book early — fills up fast.", maps:"https://maps.google.com/?q=Pink+Mamma+20bis+Rue+de+Douai+Paris", lat:48.8829, lng:2.3317 },
  { id:3,  name:"Café du Coin",           arr:"11th", type:"food",    addr:"9 Rue Camille Desmoulins",              hours:"Mon–Fri 8am–2am; Sat–Sun 10am–2am",            desc:"A neighbourhood bistro buzzing with locals from coffee to midnight. Natural wine, small sharing plates, open very late. No attitude — just great food.", maps:"https://maps.google.com/?q=Caf%C3%A9+du+Coin+Paris+11th", lat:48.8648, lng:2.3774 },
  { id:4,  name:"Derrière",               arr:"3rd",  type:"food",    addr:"69 Rue des Gravilliers",                hours:"Daily 12–2:30pm & 7–11pm; Sun brunch",         desc:"Furnished like someone's eclectic apartment — eat on sofas, beds, or the ping-pong table. There's a speakeasy behind a wardrobe. Brilliant for groups.", maps:"https://maps.google.com/?q=Derri%C3%A8re+69+Rue+des+Gravilliers+Paris", lat:48.8624, lng:2.3528 },
  { id:5,  name:"Les Enfants Rouges",     arr:"3rd",  type:"food",    addr:"9 Rue de Beauce",                       hours:"Mon, Fri–Sun lunch & dinner; Thu dinner",      desc:"Japanese chef, French seasonal technique — a hidden Haut Marais gem. Small, buzzy, and always full. Book ahead.", maps:"https://maps.google.com/?q=Les+Enfants+Rouges+9+Rue+de+Beauce+Paris", lat:48.8618, lng:2.3598 },
  { id:6,  name:"Bistrot des Tournelles", arr:"4th",  type:"food",    addr:"6 Rue des Tournelles",                  hours:"Daily 7–11pm",                                 desc:"Vintage mirrors, perfect pan sauces, steak frites that will ruin you for all others. One of the most beloved bistros in Paris. Book online.", maps:"https://maps.google.com/?q=Bistrot+des+Tournelles+6+Rue+des+Tournelles+Paris", lat:48.8547, lng:2.3637 },
  { id:7,  name:"Dalmata Pizza",          arr:"2nd",  type:"food",    addr:"8 Rue Tiquetonne",                      hours:"Daily 12–2:30pm & 7–10:45pm",                  desc:"All-pink interior, wood-fired pizzas that rival the best in Rome. Lively, cheerful, and perfectly located between the Marais and the 2nd.", maps:"https://maps.google.com/?q=Dalmata+Pizza+8+Rue+Tiquetonne+Paris", lat:48.8635, lng:2.3487 },
  { id:8,  name:"Gloria Osteria",         arr:"7th",  type:"food",    addr:"41 Rue de Lille",                       hours:"Daily 12–2:30pm & 7–10:30pm; Fri–Sat until 12:30am", desc:"The hottest new table in Paris — Big Mamma's most upscale spot yet, inside a jaw-dropping 1905 Art Nouveau building. 70s Italian glamour, Southern Italian cooking, signature chocolate soufflé. Book two weeks out. ⭐ 4.9", maps:"https://maps.google.com/?q=Gloria+Osteria+41+Rue+de+Lille+Paris", lat:48.8604, lng:2.3259 },
  { id:9,  name:"Candelaria",             arr:"3rd",  type:"bar",     addr:"52 Rue de Saintonge",                   hours:"Mon–Thu 4pm–1:30am; Sat–Sun from noon",        desc:"Taqueria in front, world-class speakeasy cocktail bar hidden behind the fridge. Tequila-forward, candlelit, holds 30 people. Arrive early or queue.", maps:"https://maps.google.com/?q=Candelaria+52+Rue+de+Saintonge+Paris", lat:48.8614, lng:2.3609 },
  { id:10, name:"Little Red Door",        arr:"3rd",  type:"bar",     addr:"60 Rue Charlot",                        hours:"Daily 5pm–2am; Fri–Sat until 3am",             desc:"Consistently ranked in the World's 50 Best Bars. Dark, moody, intimate — narrative-driven cocktail menus that change every year. Reserve ahead.", maps:"https://maps.google.com/?q=Little+Red+Door+60+Rue+Charlot+Paris", lat:48.8622, lng:2.3615 },
  { id:11, name:"Experimental Cocktail Club", arr:"2nd", type:"bar",  addr:"37 Rue Saint-Sauveur",                  hours:"Daily 7pm–2am; Fri–Sat until 4am",             desc:"The bar that kicked off Paris's craft cocktail revolution. Creative drinks, DJ on weekends to naturally extend the night into dancing.", maps:"https://maps.google.com/?q=Experimental+Cocktail+Club+37+Rue+Saint-Sauveur+Paris", lat:48.8648, lng:2.3496 },
  { id:12, name:"Terraza Mikuna",         arr:"4th",  type:"rooftop", addr:"1 Rue des Archives (top of BHV)",       hours:"Tue–Sat noon–1:30am; Mon noon–4:30pm",         desc:"Panoramic Marais rooftop with South American cocktails and electric summer energy. The best open-air spot in Paris for a July evening. Reserve online.", maps:"https://maps.google.com/?q=Terraza+Mikuna+1+Rue+des+Archives+Paris", lat:48.8573, lng:2.3521 },
  { id:13, name:"Le Perchoir Marais",     arr:"4th",  type:"rooftop", addr:"33 Rue de la Verrerie",                 hours:"Seasonal hours — check website",               desc:"Rooftop bar with a jaw-dropping Paris skyline view and a small dancefloor. Arrive before opening or book — the queue grows fast on summer weekends.", maps:"https://maps.google.com/?q=Le+Perchoir+Marais+33+Rue+de+la+Verrerie+Paris", lat:48.8561, lng:2.3527 },
  { id:14, name:"Social Club",            arr:"2nd",  type:"club",    addr:"142 Rue Montmartre",                    hours:"Tue–Sat 11pm–6am",                             desc:"Underground Paris — deep house and techno, a young creative crowd, and an intimate basement dancefloor with real atmosphere.", maps:"https://maps.google.com/?q=Social+Club+142+Rue+Montmartre+Paris", lat:48.8672, lng:2.3463 },
];

const FILTERS = [
  { key:"all",     label:"All" },
  { key:"food",    label:"Restaurants" },
  { key:"bar",     label:"Cocktail bars" },
  { key:"rooftop", label:"Rooftops" },
  { key:"club",    label:"Dancing" },
];

const MAP_W = 340, MAP_H = 280;
const CENTER_LAT = 48.862, CENTER_LNG = 2.347;
const SCALE_LAT = 4800, SCALE_LNG = 3200;

function toXY(lat, lng) {
  const x = MAP_W / 2 + (lng - CENTER_LNG) * SCALE_LNG;
  const y = MAP_H / 2 - (lat - CENTER_LAT) * SCALE_LAT;
  return { x, y };
}

const S = {
  app: { fontFamily: "'Inter', system-ui, sans-serif", display: "flex", flexDirection: "column", height: "100vh", background: "#F2F0EB", overflow: "hidden", color: "#111" },
  header: { background: "#F2F0EB", padding: "16px 24px 14px", borderBottom: "1px solid #E0DDD6", flexShrink: 0 },
  headerTop: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 },
  brand: { display: "flex", alignItems: "center", gap: 10 },
  brandDot: { width: 8, height: 8, borderRadius: "50%", background: "#111", flexShrink: 0 },
  brandLabel: { fontSize: 11, fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "#111" },
  brandSep: { width: 1, height: 14, background: "#C8C4BC", margin: "0 2px" },
  brandSub: { fontSize: 11, letterSpacing: "0.08em", textTransform: "uppercase", color: "#888" },
  actions: { display: "flex", gap: 8, alignItems: "center" },
  viewToggle: { display: "flex", background: "#E8E4DC", borderRadius: 8, padding: 2, gap: 1 },
  viewBtn: (active) => ({ padding: "5px 14px", borderRadius: 6, border: "none", background: active ? "#111" : "transparent", color: active ? "#fff" : "#777", fontSize: 11, fontWeight: 500, cursor: "pointer", fontFamily: "inherit", letterSpacing: "0.03em", transition: "all 0.15s" }),
  shareBtn: { padding: "6px 16px", background: "#111", border: "none", borderRadius: 8, color: "#fff", fontSize: 11, fontWeight: 600, cursor: "pointer", letterSpacing: "0.06em", fontFamily: "inherit" },
  title: { fontSize: 28, fontWeight: 800, letterSpacing: "-0.5px", lineHeight: 1.1, color: "#111" },
  titleSub: { fontSize: 12, color: "#999", marginTop: 4, letterSpacing: "0.04em" },
  filters: { display: "flex", gap: 6, overflowX: "auto", paddingBottom: 2 },
  chip: (active) => ({ padding: "5px 14px", borderRadius: 20, border: `1px solid ${active ? "#111" : "#D8D4CC"}`, background: active ? "#111" : "transparent", color: active ? "#fff" : "#666", fontSize: 11, fontWeight: 500, cursor: "pointer", whiteSpace: "nowrap", fontFamily: "inherit", letterSpacing: "0.03em", display: "flex", alignItems: "center", gap: 6, transition: "all 0.12s" }),
  chipDot: (color) => ({ width: 6, height: 6, borderRadius: "50%", background: color, flexShrink: 0 }),
  list: { flex: 1, overflowY: "auto", padding: "16px 24px" },
  sectionLabel: { fontSize: 10, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "#AAA5A0", margin: "16px 0 8px" },
  card: (open) => ({ background: "#fff", border: `1px solid ${open ? "#111" : "#E8E4DC"}`, borderRadius: 12, overflow: "hidden", cursor: "pointer", marginBottom: 8, transition: "border-color 0.12s", boxShadow: open ? "0 0 0 1px #111" : "0 1px 3px rgba(0,0,0,0.04)" }),
  cardRow: { padding: "14px 16px", display: "flex", gap: 14, alignItems: "flex-start" },
  cardIcon: (bg) => ({ width: 36, height: 36, borderRadius: 8, background: bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, flexShrink: 0 }),
  cardBody: { flex: 1, minWidth: 0 },
  cardName: { fontSize: 14, fontWeight: 700, color: "#111", letterSpacing: "-0.2px" },
  cardArr: { fontSize: 11, color: "#AAA", fontWeight: 400, marginLeft: 6 },
  cardAddr: { fontSize: 12, color: "#888", marginTop: 2 },
  cardDesc: { fontSize: 12, color: "#666", marginTop: 5, lineHeight: 1.6 },
  pill: (color, bg) => ({ fontSize: 10, fontWeight: 600, padding: "3px 10px", borderRadius: 20, background: bg, color: color, whiteSpace: "nowrap", flexShrink: 0, letterSpacing: "0.04em" }),
  detail: { borderTop: "1px solid #F0EDE8", padding: "14px 16px", background: "#FAFAF8" },
  detailDesc: { fontSize: 13, color: "#555", lineHeight: 1.7, marginBottom: 12 },
  detailLabel: { fontSize: 10, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#BBB", marginBottom: 3 },
  detailVal: { fontSize: 12, color: "#333", marginBottom: 12 },
  mapsBtn: { display: "inline-flex", alignItems: "center", gap: 6, fontSize: 12, fontWeight: 600, color: "#111", padding: "7px 16px", borderRadius: 8, border: "1px solid #D8D4CC", background: "#fff", textDecoration: "none", letterSpacing: "0.02em" },
  mapWrap: { flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" },
  mapArea: { flex: 1, position: "relative", background: "#E8E3D8", overflow: "hidden" },
  mapLegend: { position: "absolute", bottom: 12, left: 12, background: "#fff", border: "1px solid #E8E4DC", borderRadius: 10, padding: "10px 14px", display: "flex", flexDirection: "column", gap: 6 },
  mapLegendRow: { display: "flex", alignItems: "center", gap: 7, fontSize: 11, color: "#555" },
  mapLegendDot: (color) => ({ width: 8, height: 8, borderRadius: "50%", background: color, flexShrink: 0 }),
  mapCard: { background: "#fff", borderTop: "1px solid #E8E4DC", padding: "16px 24px", flexShrink: 0 },
  mapCardEmpty: { background: "#fff", borderTop: "1px solid #E8E4DC", padding: "14px 24px", flexShrink: 0, textAlign: "center", fontSize: 12, color: "#BBB", letterSpacing: "0.04em" },
  footer: { background: "#fff", borderTop: "1px solid #E8E4DC", padding: "10px 24px", display: "flex", gap: 16, flexWrap: "wrap", flexShrink: 0 },
  footerItem: { display: "flex", alignItems: "center", gap: 6, fontSize: 11, color: "#888" },
};

export default function ParisGuide() {
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState(null);
  const [view, setView] = useState("list");
  const [copied, setCopied] = useState(false);

  const visible = filter === "all" ? PLACES : PLACES.filter(p => p.type === filter);
  const grouped = ["food","bar","rooftop","club"].reduce((acc, t) => {
    const g = visible.filter(p => p.type === t);
    if (g.length) acc[t] = g;
    return acc;
  }, {});
  const selectedPlace = PLACES.find(p => p.id === selected);

  function handleSelect(id) { setSelected(prev => prev === id ? null : id); }

  function handleShare() {
    const lines = ["🗼 Paris · 4th of July Weekend\n"];
    ["food","bar","rooftop","club"].forEach(t => {
      const g = PLACES.filter(p => p.type === t);
      if (!g.length) return;
      lines.push(`${TYPES[t].emoji} ${TYPES[t].label.toUpperCase()}S`);
      g.forEach(p => lines.push(`• ${p.name} (${p.arr} arr.) — ${p.addr}`));
      lines.push("");
    });
    const text = lines.join("\n");
    if (navigator.share) {
      navigator.share({ title: "Paris Guide", text }).catch(() => {});
    } else {
      navigator.clipboard.writeText(text).catch(() => {});
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }

  return (
    <div style={S.app}>

      {/* Header */}
      <div style={S.header}>
        <div style={S.headerTop}>
          <div style={S.brand}>
            <div style={S.brandDot}/>
            <span style={S.brandLabel}>Paris</span>
            <div style={S.brandSep}/>
            <span style={S.brandSub}>4th of July Weekend</span>
          </div>
          <div style={S.actions}>
            <div style={S.viewToggle}>
              {["list","map"].map(v => (
                <button key={v} style={S.viewBtn(view===v)} onClick={() => setView(v)}>
                  {v === "list" ? "☰ List" : "⊙ Map"}
                </button>
              ))}
            </div>
            <button style={S.shareBtn} onClick={handleShare}>
              {copied ? "✓ COPIED" : "↑ SHARE"}
            </button>
          </div>
        </div>

        <div style={{ marginBottom: 14 }}>
          <div style={S.title}>été 2026</div>
          <div style={S.titleSub}>{PLACES.length} spots · restaurants, cocktail bars, rooftops & dancing</div>
        </div>

        <div style={S.filters}>
          {FILTERS.map(f => (
            <button key={f.key} style={S.chip(filter===f.key)} onClick={() => { setFilter(f.key); setSelected(null); }}>
              {f.key !== "all" && <span style={S.chipDot(TYPES[f.key].color)}/>}
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* LIST VIEW */}
      {view === "list" && (
        <>
          <div style={S.list}>
            {Object.entries(grouped).map(([type, places]) => (
              <div key={type}>
                <div style={S.sectionLabel}>{TYPES[type].emoji} {TYPES[type].label}s · {places.length}</div>
                {places.map(p => {
                  const t = TYPES[p.type];
                  const isOpen = selected === p.id;
                  return (
                    <div key={p.id} style={S.card(isOpen)} onClick={() => handleSelect(p.id)}>
                      <div style={S.cardRow}>
                        <div style={S.cardIcon(t.bg)}>{t.emoji}</div>
                        <div style={S.cardBody}>
                          <div>
                            <span style={S.cardName}>{p.name}</span>
                            <span style={S.cardArr}>{p.arr} arr.</span>
                          </div>
                          <div style={S.cardAddr}>{p.addr}</div>
                          {!isOpen && <div style={S.cardDesc}>{p.desc}</div>}
                        </div>
                        <span style={S.pill(t.color, t.bg)}>{t.label}</span>
                      </div>
                      {isOpen && (
                        <div style={S.detail}>
                          <div style={S.detailDesc}>{p.desc}</div>
                          <div style={S.detailLabel}>Hours</div>
                          <div style={S.detailVal}>{p.hours}</div>
                          <a href={p.maps} target="_blank" rel="noopener noreferrer" onClick={e => e.stopPropagation()} style={S.mapsBtn}>
                            ↗ Open in Maps
                          </a>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
          <div style={S.footer}>
            {Object.entries(TYPES).map(([k, t]) => (
              <div key={k} style={S.footerItem}>
                <span style={S.mapLegendDot(t.color)}/>{t.emoji} {t.label}
              </div>
            ))}
          </div>
        </>
      )}

      {/* MAP VIEW */}
      {view === "map" && (
        <div style={S.mapWrap}>
          <div style={S.mapArea}>
            <svg width="100%" height="100%" viewBox={`0 0 ${MAP_W} ${MAP_H}`} style={{ display: "block" }}>
              <rect width={MAP_W} height={MAP_H} fill="#EAE5D8"/>
              <path d="M 0 150 Q 50 143 90 148 Q 130 153 170 148 Q 210 143 250 148 Q 285 153 320 148 L 340 148 L 340 162 L 320 162 Q 285 167 250 162 Q 210 157 170 162 Q 130 167 90 162 Q 50 157 0 164 Z" fill="#C5DCF0" stroke="#B0CADF" strokeWidth="0.5"/>
              <ellipse cx="158" cy="155" rx="14" ry="6" fill="#D4EDD4" stroke="#C0DBC0" strokeWidth="0.5"/>
              {[
                { label:"1er", x:138, y:124, w:38, h:28 },
                { label:"2e",  x:138, y:94,  w:38, h:30 },
                { label:"3e",  x:176, y:89,  w:36, h:38 },
                { label:"4e",  x:176, y:127, w:36, h:28 },
                { label:"5e",  x:148, y:163, w:38, h:30 },
                { label:"6e",  x:105, y:157, w:43, h:33 },
                { label:"7e",  x:62,  y:138, w:46, h:48 },
                { label:"8e",  x:72,  y:82,  w:66, h:56 },
                { label:"9e",  x:120, y:57,  w:46, h:37 },
                { label:"10e", x:166, y:57,  w:40, h:35 },
                { label:"11e", x:212, y:89,  w:44, h:55 },
                { label:"12e", x:212, y:144, w:56, h:50 },
                { label:"13e", x:155, y:193, w:55, h:42 },
                { label:"14e", x:98,  y:190, w:57, h:42 },
                { label:"15e", x:38,  y:168, w:60, h:65 },
                { label:"16e", x:14,  y:92,  w:62, h:78 },
                { label:"17e", x:50,  y:48,  w:72, h:44 },
                { label:"18e", x:104, y:22,  w:58, h:38 },
                { label:"19e", x:196, y:24,  w:54, h:42 },
                { label:"20e", x:244, y:54,  w:52, h:57 },
              ].map(a => (
                <g key={a.label}>
                  <rect x={a.x} y={a.y} width={a.w} height={a.h} fill="#F2EDE2" stroke="#DDD8CE" strokeWidth="0.6" rx="2"/>
                  <text x={a.x+a.w/2} y={a.y+a.h/2+3} textAnchor="middle" fontSize="7" fill="#B8B2A8" fontFamily="system-ui">{a.label}</text>
                </g>
              ))}
              <text x="46" y="157" fontSize="8" fill="#C0BAB0" fontFamily="system-ui">▲</text>
              <text x="32" y="167" fontSize="6" fill="#C0BAB0" fontFamily="system-ui">Eiffel</text>
              {visible.map(p => {
                const { x, y } = toXY(p.lat, p.lng);
                const t = TYPES[p.type];
                const isSel = selected === p.id;
                return (
                  <g key={p.id} onClick={() => handleSelect(p.id)} style={{ cursor: "pointer" }}>
                    <circle cx={x} cy={y+1.5} r={isSel ? 11 : 9} fill="rgba(0,0,0,0.12)"/>
                    <circle cx={x} cy={y} r={isSel ? 11 : 9} fill={isSel ? t.color : "#fff"} stroke={t.color} strokeWidth={isSel ? 0 : 2.5}/>
                    <text x={x} y={y+4} textAnchor="middle" fontSize={isSel ? "9" : "8"} fill={isSel ? "#fff" : t.color} fontFamily="system-ui">
                      {isSel ? "✓" : t.emoji.replace(/[\uFE0F]/g,"")}
                    </text>
                  </g>
                );
              })}
            </svg>
            <div style={S.mapLegend}>
              {Object.entries(TYPES).map(([k,t]) => (
                <div key={k} style={S.mapLegendRow}>
                  <span style={S.mapLegendDot(t.color)}/>{t.emoji} {t.label}
                </div>
              ))}
            </div>
          </div>
          {selectedPlace ? (
            <div style={S.mapCard}>
              <div style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
                <div style={S.cardIcon(TYPES[selectedPlace.type].bg)}>{TYPES[selectedPlace.type].emoji}</div>
                <div style={{ flex: 1 }}>
                  <div><span style={S.cardName}>{selectedPlace.name}</span><span style={S.cardArr}>{selectedPlace.arr} arr.</span></div>
                  <div style={S.cardAddr}>{selectedPlace.addr}</div>
                  <div style={{ ...S.cardDesc, marginBottom: 10 }}>{selectedPlace.desc}</div>
                  <div style={{ display: "flex", gap: 8 }}>
                    <a href={selectedPlace.maps} target="_blank" rel="noopener noreferrer" style={S.mapsBtn}>↗ Maps</a>
                    <button onClick={() => setSelected(null)} style={{ fontSize: 11, color: "#999", padding: "7px 14px", borderRadius: 8, border: "1px solid #E0DDD6", background: "#fff", cursor: "pointer", fontFamily: "inherit" }}>✕ Close</button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div style={S.mapCardEmpty}>TAP A PIN TO SEE DETAILS</div>
          )}
        </div>
      )}

    </div>
  );
}