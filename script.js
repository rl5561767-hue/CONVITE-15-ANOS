/* ============ CONFIGURAÇÕES EDITÁVEIS ============ */
const CONFIG = {
  name: "Nicole",
  venue: "A2 Recepções",
  eventDate: "2027-01-09T11:00:00-03:00", // horário de Brasília
  whatsapp: "5581991881368", // DDI+DDD+número, só dígitos
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Rua+da+Gloria+2668+Paulista+PE+53401640", // Rua da Glória, 2668 – Paulista, PE – CEP 53401-640
  music: "assets/audio/musica.mp3",
  message: "Olá! Gostaria de confirmar minha presença na festa de 15 anos da Nicole, no dia 09/01/2027. Estou muito feliz em participar desse momento especial! 🌺",
  // icon: chave de ICONS | highlight: destaque (tamanho/numeração) | detail: texto extra
  gifts: [
    { icon: "shirt", title: "Roupas", highlight: "Blusa tamanho M", detail: "" },
    { icon: "shoe", title: "Calçados", highlight: "Numeração 39–40", detail: "" },
    { icon: "gem", title: "Acessórios", highlight: "", detail: "Brincos, pulseiras e colares" },
    { icon: "perfume", title: "Perfumes", highlight: "", detail: "" },
    { icon: "lipstick", title: "Maquiagens", highlight: "", detail: "" },
    { icon: "drop", title: "Produtos de beleza", highlight: "", detail: "" },
    { icon: "bag", title: "Bolsas", highlight: "", detail: "" }
  ]
};
/* ================================================== */

const $ = (id) => document.getElementById(id);
const NS = "http://www.w3.org/2000/svg";

document.querySelectorAll("[data-bind=name]").forEach(e => e.textContent = CONFIG.name);
document.querySelectorAll("[data-bind=venue]").forEach(e => e.textContent = CONFIG.venue);
document.title = `${CONFIG.name} • 15 anos`;

/* Decoração floral (SVG reaproveitado) — [tipo, x%, y%, tamanho px, rotação, cor, atraso] */
const FLORA = {
  top: [["leaf",-4,-2,90,-40,"",0],["leaf",84,-3,90,40,"",1],["leaf",14,-4,70,-15,"",2],["leaf",72,-4,70,18,"",1.5],
        ["hib",-6,-3,110,-10,"#ff3d8b",0],["hib",78,-2,120,15,"#ff5a36",1],["hib",34,-6,70,0,"#ffc93c",2],["hib",58,-5,64,10,"#ff7aa8",.5]],
  bottom: [["leaf",-4,52,90,-130,"",0],["leaf",86,50,90,130,"",1],["leaf",20,60,70,-160,"",2],["leaf",68,60,70,160,"",1.5],
        ["hib",-6,42,110,20,"#e8123a",0],["hib",78,40,120,-10,"#ff3d8b",1],["hib",40,62,80,0,"#ff9a2e",2]],
  envelope: [["leaf",-6,-2,110,-35,"",0],["leaf",82,-2,110,35,"",1],["hib",-8,-3,120,-10,"#ff3d8b",0],["hib",76,-3,130,15,"#ff5a36",1],
        ["leaf",-6,84,110,-140,"",1],["leaf",82,84,110,140,"",0],["hib",-8,84,120,10,"#ffc93c",.5],["hib",76,84,130,-15,"#e8123a",1.5]]
};
document.querySelectorAll("[data-flora]").forEach(box => {
  (FLORA[box.dataset.flora] || []).forEach(([t,x,y,s,r,c,d]) => {
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("class", "f");
    svg.setAttribute("viewBox", t === "leaf" ? "0 0 60 120" : "0 0 100 100");
    svg.style.cssText = `left:${x}%;top:${y}%;width:${s * (t === "leaf" ? .5 : 1)}px;--r:${r}deg;--d:${d}s;color:${c}`;
    const u = document.createElementNS(NS, "use");
    u.setAttribute("href", "#" + t);
    svg.appendChild(u);
    box.appendChild(svg);
  });
});

/* Pétalas e brilhos */
const fx = $("fx");
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!reduce) {
  const cols = ["#ff7aa8", "#ff3d8b", "#ffb3cf", "#ffc93c"];
  for (let i = 0; i < 14; i++) {
    const p = document.createElement("i");
    p.className = "petal";
    p.style.cssText = `left:${Math.random()*100}%;width:${10+Math.random()*10}px;height:${14+Math.random()*10}px;background:${cols[i%4]};animation-duration:${14+Math.random()*12}s;animation-delay:${-Math.random()*20}s`;
    fx.appendChild(p);
  }
  for (let i = 0; i < 18; i++) {
    const s = document.createElement("i");
    s.className = "spark";
    s.style.cssText = `left:${Math.random()*100}%;top:${Math.random()*100}%;animation-delay:${Math.random()*4}s`;
    fx.appendChild(s);
  }
}

/* Música */
const audio = $("audio"), mBtn = $("music");
audio.src = CONFIG.music;
function setPlaying(on) {
  mBtn.classList.toggle("playing", on);
  $("icoPlay").hidden = on;
  $("icoPause").hidden = !on;
}
function play() { audio.play().then(() => setPlaying(true)).catch(() => setPlaying(false)); }
mBtn.addEventListener("click", () => audio.paused ? play() : (audio.pause(), setPlaying(false)));

/* Envelope */
let opened = false;
function openEnvelope() {
  if (opened) return;
  opened = true;
  $("env").classList.add("open");
  mBtn.hidden = false;
  play();
  setTimeout(() => $("envelope").classList.add("leave"), 1500);
  setTimeout(() => {
    $("envelope").classList.add("hidden");
    $("invite").classList.remove("hidden");
    $("invite").classList.add("show");
  }, 2100);
}
$("seal").addEventListener("click", openEnvelope);
$("env").addEventListener("click", openEnvelope);

/* Telas internas */
function show(id, hide) {
  $(hide).classList.add("hidden"); $(hide).classList.remove("show");
  $(id).classList.remove("hidden"); $(id).classList.add("show");
  $(id).scrollTop = 0;
}
$("btnGift").addEventListener("click", () => show("gifts", "invite"));
$("btnBack").addEventListener("click", () => show("invite", "gifts"));

/* Botões de ação */
$("btnMap").href = CONFIG.mapsUrl;
$("btnRsvp").href = `https://wa.me/${CONFIG.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(CONFIG.message)}`;

/* Presentes */
const ICONS = {
  shirt: "M8 3L3 6l2 4 3-1v11h8V9l3 1 2-4-5-3c-.5 1.5-2 2.5-4 2.5S8.5 4.5 8 3z",
  shoe: "M3 5h4c0 3 2 5 5 6l3 1c3 .5 6 1.5 6 4v1H3z M3 15h18",
  gem: "M6 3h12l4 6-10 12L2 9z M2 9h20 M9 3L7 9l5 12 5-12-2-6",
  perfume: "M7 10h10v10a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1z M10 10V7h4v3 M11 7V4h2v3 M19 3v3 M17.5 4.5h3",
  lipstick: "M8 21v-8h8v8z M9 13V9h6v4 M10 9l1-6 4 3v3",
  drop: "M12 3c4 5 6.5 8 6.5 11a6.5 6.5 0 0 1-13 0C5.500 11 8 8 12 3z M9 15a3 3 0 0 0 3 3",
  bag: "M5 8h14l1 13H4z M9 8V6a3 3 0 0 1 6 0v2 M9 12a3 3 0 0 0 6 0"
};
$("giftGrid").innerHTML = CONFIG.gifts.map((g, i) => `
  <article class="gift${g.highlight ? " hl" : ""}" style="--i:${i}">
    <span class="gi"><svg viewBox="0 0 24 24"><path d="${ICONS[g.icon] || ICONS.gem}"/></svg></span>
    <h3>${g.title}</h3>
    ${g.highlight ? `<p class="pill">${g.highlight}</p>` : ""}
    ${g.detail ? `<p class="det">${g.detail}</p>` : ""}
  </article>`).join("");

/* Contagem regressiva */
const target = new Date(CONFIG.eventDate).getTime();
const pad = (n) => String(n).padStart(2, "0");
function tick() {
  const diff = target - Date.now();
  if (diff <= 0) { $("countdown").hidden = true; $("cdDone").hidden = false; return false; }
  $("cdD").textContent = pad(Math.floor(diff / 864e5));
  $("cdH").textContent = pad(Math.floor(diff % 864e5 / 36e5));
  $("cdM").textContent = pad(Math.floor(diff % 36e5 / 6e4));
  $("cdS").textContent = pad(Math.floor(diff % 6e4 / 1e3));
  return true;
}
if (tick()) { const t = setInterval(() => { if (!tick()) clearInterval(t); }, 1000); }
