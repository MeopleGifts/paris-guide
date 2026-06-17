import { useState } from "react";

const TYPES = {
  food:    { label: "Restaurant",   emoji: "🍽️", color: "#E05C2A", bg: "#FFF0E8", textColor: "#8B2E0E" },
  bar:     { label: "Cocktail bar", emoji: "🍹", color: "#5058CC", bg: "#EEEDFE", textColor: "#3C3489" },
  rooftop: { label: "Rooftop",      emoji: "🌅", color: "#C48A00", bg: "#FAEEDA", textColor: "#854F0B" },
  club:    { label: "Dancing",      emoji: "🎶", color: "#2E8B50", bg: "#EAF3DE", textColor: "#27500A" },
};

const PLACES = [
  { id:0,  name:"Ralph's",                arr:"6th",  type:"food",    addr:"173 Bd Saint-Germain",              hours:"Daily 12–4:30pm & 6:30–10:30pm",          desc:"Chic Ralph Lauren garden restaurant in Saint-Germain. Celebrity sightings, a gorgeous summer terrace, and lobster rolls worth every euro.", maps:"https://maps.google.com/?q=Ralph%27s+Restaurant+173+Bd+Saint-Germain+Paris" },
  { id:1,  name:"Semilla",                arr:"6th",  type:"food",    addr:"54 Rue de Seine",                   hours:"Daily from 7pm; Sat–Sun lunch too",         desc:"Contemporary French on Rue de Seine — seasonal, inventive cooking in a cool industrial-bistro space. One of the most bookable great restaurants in Paris.", maps:"https://maps.google.com/?q=Semilla+54+Rue+de+Seine+Paris" },
  { id:2,  name:"Pink Mamma",             arr:"9th",  type:"food",    addr:"20bis Rue de Douai, Pigalle",       hours:"Daily 12–2:15pm & 6–10:45pm",              desc:"Five floors of floral-draped Italian joy in a bright pink Pigalle building. The truffle pasta is legendary. Book early — fills up fast.", maps:"https://maps.google.com/?q=Pink+Mamma+20bis+Rue+de+Douai+Paris" },
  { id:3,  name:"Café du Coin",           arr:"11th", type:"food",    addr:"9 Rue Camille Desmoulins",          hours:"Mon–Fri 8am–2am; Sat–Sun 10am–2am",        desc:"A neighbourhood bistro buzzing with locals from coffee to midnight. Natural wine, small sharing plates, open very late. No attitude — just great food.", maps:"https://maps.google.com/?q=Caf%C3%A9+du+Coin+Paris+11th" },
  { id:4,  name:"Derrière",               arr:"3rd",  type:"food",    addr:"69 Rue des Gravilliers",            hours:"Daily 12–2:30pm & 7–11pm; Sun brunch",     desc:"Furnished like someone's eclectic apartment — eat on sofas, beds, or the ping-pong table. There's a speakeasy behind a wardrobe. Brilliant for groups.", maps:"https://maps.google.com/?q=Derri%C3%A8re+69+Rue+des+Gravilliers+Paris" },
  { id:5,  name:"Les Enfants Rouges",     arr:"3rd",  type:"food",    addr:"9 Rue de Beauce",                   hours:"Mon, Fri–Sun lunch & dinner; Thu dinner",  desc:"Japanese chef, French seasonal technique — a hidden Haut Marais gem. Small, buzzy, and always full. Book ahead.", maps:"https://maps.google.com/?q=Les+Enfants+Rouges+9+Rue+de+Beauce+Paris" },
  { id:6,  name:"Bistrot des Tournelles", arr:"4th",  type:"food",    addr:"6 Rue des Tournelles",              hours:"Daily 7–11pm",                             desc:"Vintage mirrors, perfect pan sauces, steak frites that will ruin you for all others. One of the most beloved bistros in Paris. Book online.", maps:"https://maps.google.com/?q=Bistrot+des+Tournelles+6+Rue+des+Tournelles+Paris" },
  { id:7,  name:"Dalmata Pizza",          arr:"2nd",  type:"food",    addr:"8 Rue Tiquetonne",                  hours:"Daily 12–2:30pm & 7–10:45pm",              desc:"All-pink interior, wood-fired pizzas that rival the best in Rome. Lively, cheerful, and perfectly located between the Marais and the 2nd.", maps:"https://maps.google.com/?q=Dalmata+Pizza+8+Rue+Tiquetonne+Paris" },
  { id:8,  name:"Gloria Osteria",         arr:"7th",  type:"food",    addr:"41 Rue de Lille (near Musée d'Orsay)", hours:"Daily 12–2:30pm & 7–10:30pm; Fri–Sat until 12:30am", desc:"The hottest new table in Paris — Big Mamma's most upscale spot yet, inside a jaw-dropping 1905 Art Nouveau building. 70s Italian glamour, Southern Italian cooking, signature chocolate soufflé. Book two weeks out. ⭐ 4.9", maps:"https://maps.google.com/?q=Gloria+Osteria+41+Rue+de+Lille+Paris" },
  { id:9,  name:"Candelaria",             arr:"3rd",  type:"bar",     addr:"52 Rue de Saintonge",               hours:"Mon–Thu 4pm–1:30am; Sat–Sun from noon",    desc:"Taqueria in front, world-class speakeasy cocktail bar hidden behind the fridge. Tequila-forward, candlelit, holds 30 people. Arrive early or queue.", maps:"https://maps.google.com/?q=Candelaria+52+Rue+de+Saintonge+Paris" },
  { id:10, name:"Little Red Door",        arr:"3rd",  type:"bar",     addr:"60 Rue Charlot",                    hours:"Daily 5pm–2am; Fri–Sat until 3am",         desc:"Consistently ranked in the World's 50 Best Bars. Dark, moody, intimate — narrative-driven cocktail menus that change every year. Reserve ahead.", maps:"https://maps.google.com/?q=Little+Red+Door+60+Rue+Charlot+Paris" },
  { id:11, name:"Experimental Cocktail Club", arr:"2nd", type:"bar",  addr:"37 Rue Saint-Sauveur",              hours:"Daily 7pm–2am; Fri–Sat until 4am",         desc:"The bar that kicked off Paris's craft cocktail revolution. Creative drinks, DJ on weekends to naturally extend the night into dancing.", maps:"https://maps.google.com/?q=Experimental+Cocktail+Club+37+Rue+Saint-Sauveur+Paris" },
  { id:12, name:"Terraza Mikuna",         arr:"4th",  type:"rooftop", addr:"1 Rue des Archives (top of BHV)",   hours:"Tue–Sat noon–1:30am; Mon noon–4:30pm",     desc:"Panoramic Marais rooftop with South American cocktails and electric summer energy. The best open-air spot in Paris for a July evening. Reserve online.", maps:"https://maps.google.com/?q=Terraza+Mikuna+1+Rue+des+Archives+Paris" },
  { id:13, name:"Le Perchoir Marais",     arr:"4th",  type:"rooftop", addr:"33 Rue de la Verrerie",             hours:"Seasonal hours — check website",           desc:"Rooftop bar with a jaw-dropping Paris skyline view and a small dancefloor. Arrive before opening or book — the queue grows fast on summer weekends.", maps:"https://maps.google.com/?q=Le+Perchoir+Marais+33+Rue+de+la+Verrerie+Paris" },
  { id:14, name:"Social Club",            arr:"2nd",  type:"club",    addr:"142 Rue Montmartre",                hours:"Tue–Sat 11pm–6am",                         desc:"Underground Paris — deep house and techno, a young creative crowd, and an intimate basement dancefloor with real atmosphere.", maps:"https://maps.google.com/?q=Social+Club+142+Rue+Montmartre+Paris" },
];

const FILTERS = [
  { key:"all",     label:"All" },
  { key:"food",    label:"Restaurants" },
  { key:"bar",     label:"Cocktail bars" },
  { key:"rooftop", label:"Rooftops" },
  { key:"club",    label:"Dancing" },
];

export default function ParisGuide() {
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState(null);
  const [copied, setCopied] = useState(false);

  const visible = filter === "all" ? PLACES : PLACES.filter(p => p.type === filter);

  const grouped = ["food","bar","rooftop","club"].reduce((acc, t) => {
    const g = visible.filter(p => p.type === t);
    if (g.length) acc[t] = g;
    return acc;
  }, {});

  function handleSelect(id) {
    setSelected(prev => prev === id ? null : id);
  }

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
    <div style={{ fontFamily: "system-ui, sans-serif", display: "flex", flexDirection: "column", minHeight: "100vh", background: "#FAF8F4" }}>
      <div style={{ background: "#1A1814", color: "#fff", padding: "16px 20px 14px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <div style={{ fontSize: 18, fontWeight: 500 }}>Paris été 2026</div>
          <div style={{ fontSize: 11, color: "rgba(255,255,255,0.45)", marginTop: 2, textTransform: "uppercase", letterSpacing: "0.06em" }}>
            4th of July · {PLACES.length} spots
          </div>
        </div>
        <button onClick={handleShare} style={{ padding: "7px 14px", background: "transparent", border: "1px solid rgba(255,255,255,0.25)", borderRadius: 8, color: "#fff", fontSize: 13, cursor: "pointer" }}>
          {copied ? "✓ Copied!" : "↑ Share list"}
        </button>
      </div>

      <div style={{ background: "#fff", borderBottom: "0.5px solid #E8E4DC", padding: "10px 20px", display: "flex", gap: 6, overflowX: "auto" }}>
        {FILTERS.map(f => (
          <button key={f.key} onClick={() => { setFilter(f.key); setSelected(null); }}
            style={{ padding: "5px 13px", borderRadius: 20, border: "0.5px solid", borderColor: filter === f.key ? "#1A1814" : "#ddd", background: filter === f.key ? "#1A1814" : "#fff", color: filter === f.key ? "#fff" : "#666", fontSize: 12, cursor: "pointer", whiteSpace: "nowrap", display: "flex", alignItems: "center", gap: 5 }}>
            {f.key !== "all" && <span style={{ width: 7, height: 7, borderRadius: "50%", background: TYPES[f.key]?.color, display: "inline-block" }} />}
            {f.label}
          </button>
        ))}
      </div>

      <div style={{ flex: 1, overflowY: "auto", padding: "16px 20px", display: "flex", flexDirection: "column", gap: 8 }}>
        {Object.entries(grouped).map(([type, places]) => (
          <div key={type}>
            <div style={{ fontSize: 10, letterSpacing: "0.1em", textTransform: "uppercase", color: "#999", fontWeight: 500, margin: "8px 0 6px" }}>
              {TYPES[type].emoji} {TYPES[type].label}s
            </div>
            {places.map(p => {
              const t = TYPES[p.type];
              const isOpen = selected === p.id;
              return (
                <div key={p.id} onClick={() => handleSelect(p.id)}
                  style={{ background: "#fff", border: `0.5px solid ${isOpen ? "#1A1814" : "#E8E4DC"}`, borderRadius: 12, overflow: "hidden", cursor: "pointer", marginBottom: 6, boxShadow: isOpen ? "0 0 0 1px #1A1814" : "none" }}>
                  <div style={{ padding: "12px 14px", display: "flex", gap: 12, alignItems: "flex-start" }}>
                    <div style={{ width: 40, height: 40, borderRadius: 10, background: t.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>
                      {t.emoji}
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
                        <span style={{ fontSize: 14, fontWeight: 500, color: "#1A1814" }}>{p.name}</span>
                        <span style={{ fontSize: 11, color: "#999" }}>{p.arr} arr.</span>
                      </div>
                      <div style={{ fontSize: 12, color: "#666", marginTop: 2 }}>{p.addr}</div>
                      {!isOpen && <div style={{ fontSize: 12, color: "#666", marginTop: 4, lineHeight: 1.5 }}>{p.desc}</div>}
                    </div>
                    <span style={{ fontSize: 10, fontWeight: 500, padding: "3px 9px", borderRadius: 10, background: t.bg, color: t.textColor, whiteSpace: "nowrap", flexShrink: 0 }}>
                      {t.label}
                    </span>
                  </div>
                  {isOpen && (
                    <div style={{ borderTop: "0.5px solid #E8E4DC", padding: "12px 14px", background: "#FAF8F4" }}>
                      <p style={{ fontSize: 13, color: "#555", lineHeight: 1.6, margin: "0 0 10px" }}>{p.desc}</p>
                      <div style={{ fontSize: 10, color: "#999", textTransform: "uppercase", letterSpacing: "0.07em", marginBottom: 2 }}>Hours</div>
                      <div style={{ fontSize: 12, color: "#1A1814", marginBottom: 12 }}>{p.hours}</div>
                      <a href={p.maps} target="_blank" rel="noopener noreferrer" onClick={e => e.stopPropagation()}
                        style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: 12, color: "#1A1814", padding: "6px 14px", borderRadius: 8, border: "0.5px solid #ddd", background: "#fff", textDecoration: "none" }}>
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

      <div style={{ background: "#fff", borderTop: "0.5px solid #E8E4DC", padding: "10px 20px", display: "flex", gap: 14, flexWrap: "wrap" }}>
        {Object.entries(TYPES).map(([k, t]) => (
          <div key={k} style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 11, color: "#666" }}>
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: t.color, display: "inline-block" }} />
            {t.emoji} {t.label}
          </div>
        ))}
      </div>
    </div>
  );
}