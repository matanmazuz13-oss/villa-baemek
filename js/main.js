/* וילה בעמק | אתר לדוגמה
   הטקסטים: מדף הוילה ב-Weekend ("וילה עמק הגבעה") ומהכתבה "וילה בעמק" באתר נלך.
   התמונות: Weekend, גוגל מפות ונלך. הטלפון, הכתובת, המיקום וחוות הדעת – מגוגל מפות. */

const photo = (k) => `img/photos/${k}.jpg`;

// ---------- הגדרות ----------
const BIZ = {
  phone: "050-213-9525",          // מגוגל מפות; גם מספר הוואטסאפ בדף ב-Weekend
  wa: "972502139525",
  host: "אלי",
  name: "וילה בעמק",
  lat: 32.6789298, lng: 35.2518422,   // מהסיכה בגוגל מפות
  reviewsUrl: "https://www.google.com/maps/place/%D7%95%D7%99%D7%9C%D7%94+%D7%91%D7%A2%D7%9E%D7%A7/@32.6789298,35.2518422,17z/data=!4m6!3m5!1s0x151c4df373b136cd:0x90b3dc2c774a1057!8m2!3d32.6789298!4d35.2518422!16s%2Fg%2F11v61dzc81",
};

// תמונות הפתיחה
const HERO = ["yard-night", "pool-day"];

// קרוסלת הוילה (פנים) – כיתוב לפי מה שבתמונה
const SUITE = [
  ["living-room", "הסלון"], ["kitchen", "המטבח"], ["bedroom-mirror", "חדר שינה זוגי"], ["dining", "פינת האוכל"],
  ["lobby", "פינת ישיבה"], ["bedroom-feathers", "חדר שינה זוגי"], ["kids-room", "חדר ילדים"], ["living-tv", "הסלון"],
  ["bedroom-light", "חדר שינה זוגי"], ["bathroom", "חדר רחצה"], ["bedroom-pink", "חדר שינה זוגי"], ["kitchen-2", "המטבח"],
  ["bedroom-wood", "חדר שינה זוגי"], ["shower", "חדר רחצה"],
];

// מתחם החוץ: כותרת + משפט מתוך התיאור שלהם
const YARD = [
  ["pool-logo", "בריכה מחוממת ומקורה", "חצר עם בריכה גדולה מחוממת ומקורה (בחורף)."],
  ["jacuzzi", "גקוזי ספא מרווח", "וילה מרווחת לאירוח עד 25 נפשות עם בריכה המחוממת בעונה, ג'קוזי מרווח, שולחנות משחק, מטבח חוץ ועוד שלל הנאות לנופש חסר דאגות!"],
  ["outdoor-kitchen", "מטבח חוץ", "מטבח חוץ מאובזר עם משטח עבודה רחב, מנגל גז, כיור ובר מים."],
  ["snooker", "שולחנות משחק", "משחקים להעביר את הזמן בכיף: סנוקר, טניס, קליעה לסל."],
  ["lawn-lounge", "פינות ישיבה", "מגוון פינות ישיבה, פינות ישיבה ושיזוף."],
  ["view", "נוף העמק", "נוף מדהים שמשקיף על כל העמק."],
];

// הגלריה
const GALLERY = [
  ["pool-logo", "out"], ["living-room", "in"], ["yard-night", "eve"], ["pool-day", "out"], ["bedroom-mirror", "in"],
  ["kitchen", "in"], ["pool-night", "eve"], ["jacuzzi", "out"], ["dining", "in"], ["view", "out"],
  ["bedroom-feathers", "in"], ["games-night", "eve"], ["outdoor-kitchen", "out"], ["lobby", "in"], ["snooker", "out"],
  ["kids-room", "in"], ["pool-covered-night", "eve"], ["pool-house", "out"], ["bedroom-light", "in"], ["yard-dining", "out"],
  ["living-tv", "in"], ["yard-lounge-night", "eve"], ["lawn-lounge", "out"], ["bedroom-pink", "in"], ["ping-pong", "out"],
  ["bathroom", "in"], ["pool-fence", "out"], ["bedroom-roses", "in"], ["basketball", "out"], ["living-room-2", "in"],
  ["games-pergola", "out"], ["bedroom-wood", "in"], ["pergola-lounge", "out"], ["kitchen-2", "in"], ["pool-swan", "out"],
  ["bedroom-swans", "in"], ["bathroom-2", "in"], ["lobby-night", "in"], ["bedroom-feathers-2", "in"], ["bathroom-3", "in"],
  ["bedroom-tall", "in"], ["shower", "in"], ["bathroom-tall", "in"],
];
const GAL_TABS = [["all", "הכל"], ["in", "פנים הוילה"], ["out", "מתחם החוץ"], ["eve", "ערב ולילה"]];

// חוות דעת מגוגל מפות (כפי שנכתבו, 5 כוכבים)
const REVIEWS = [
  ["זהבה פימה", "", "", "אלי היקר, רצינו להגיד לך תודה ענקית על האירוח המדהים! ❤️ הווילה פשוט מעולה – יפה, נקייה, מפנקת ומאובזרת בכל מה שצריך. אין ספק שהשקעתם בה מחשבה עד הפרטים הקטנים. גם השירות והיחס שלך היו פשוט יוצאים מן הכלל – אדיב, זמין ונעים לאורך כל הדרך. 🙏 נהנינו מאוד והרגשנו ממש בבית. אין ספק שנמליץ עליכם בחום ונשמח לחזור שוב! 🥰🏡✨ תודה על הכול! ❤️", ""],
  ["ענבל קנדלקר", "", "", "נתחיל מהסוף -מושלם. אני ומשפחתי יוצאים כל שנה לוילה וכל פעם אנחנו מתבאסים, עובדים עלינו כלקוחות ולא מספרים את האמת... והחלטנו לתת לזה הזדמנות אחרונה כי אנחנו אוהבים את הביחד כמשפחה והצחוקים שלנו בלי שיפריעו לנו. וכשהגענו לוילה פשוט נדהמנו -וילה נקיה , מסודרת , נגישה , לא היו הפתעות מוזרות. וכל דבר שביקשנו או שאלנו תמיד היה מענה -אלי בעל הוילה פשוט מקסים , תמיד עונה בחינניות , בסבר פנים יפות -משהו שכמעט נעלם מהעולם , אלי פשוט תותח. ולכן אני ממליצה ואמשיך להמליץ על הוילה.", ""],
  ["קרן קנדלקר", "", "", "הגענו לוילה ביום ראשון וכבר ברגע הראשון זכינו להכיר את אלי כאדם אדיב מבין מתחשב ובעל רצון לעזור ולתת מענה לכל בעיה שצצה. נפגשנו אומנם ביום השני וגם אז היה מאוד מבין עוזר ומכיל את כל הבקשות המיוחדות שלנו. תודה רבה על הכל שום דבר לא ברור מאיליו ממליצה בחום לכל מי שמתעניין בוילה רחבה ומפנקת בטוח שנחזור שוב 🙏🙏", ""],
  ["ורד וקנין", "", "", "היינו בשבת האחרונה. נהנינו מאד. המקום היה נקי. השירות היה נהדר. דאגו לכל מה שחסר. הוילה ממוקמת במקום שקט, בלי רעש. תודה רבה", ""],
];

// ---------- עזרים ----------
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const waLink = (text) => `https://wa.me/${BIZ.wa}${text ? "?text=" + encodeURIComponent(text) : ""}`;
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

$$("[data-wa]").forEach((a) => { a.href = waLink(a.dataset.wa); a.target = "_blank"; a.rel = "noopener"; });
$$("[data-tel]").forEach((a) => { a.href = "tel:" + BIZ.phone.replace(/-/g, ""); });
$$("[data-reviews]").forEach((a) => { a.href = BIZ.reviewsUrl; a.target = "_blank"; a.rel = "noopener"; });
$("#waze").href = `https://waze.com/ul?ll=${BIZ.lat},${BIZ.lng}&navigate=yes`;
$("#gmaps").href = `https://www.google.com/maps/search/?api=1&query=${BIZ.lat},${BIZ.lng}`;


// ---------- hero intro: split title into letters ----------
(() => {
  const w = $(".hero h1 .word");
  const txt = w.textContent, n = txt.replace(/ /g, "").length; let i = 0;
  w.innerHTML = txt.split(" ").map((word) => `<span class="wd"${/^\d+$/.test(word) ? ' dir="ltr"' : ""}>${[...word].map((c) => `<span class="ch" style="--i:${i++};--n:${n}" aria-hidden="true">${c}</span>`).join("")}</span>`).join(" ");
  document.body.classList.add("intro");
})();

// ---------- header ----------
const head = $(".head");
const onScroll = () => head.classList.toggle("solid", scrollY > innerHeight * 0.6);
addEventListener("scroll", onScroll, { passive: true }); onScroll();

const drawer = $(".drawer");
const openDrawer = (o) => { drawer.classList.toggle("open", o); document.body.classList.toggle("no-scroll", o); $(".burger").setAttribute("aria-expanded", o); if (o) $(".drawer .x").focus(); };
$(".burger").onclick = () => openDrawer(true);
$(".drawer .x").onclick = () => openDrawer(false);
drawer.addEventListener("click", (e) => { if (e.target === drawer || e.target.closest("a")) openDrawer(false); });
addEventListener("keydown", (e) => { if (e.key === "Escape") { openDrawer(false); closeLb(); } });

// ---------- hero slideshow ----------
const hero = $(".hero");
HERO.forEach((k, i) => {
  const d = document.createElement("div");
  d.className = "slide" + (i === 0 ? " on" : "");
  d.style.backgroundImage = `url(${photo(k)})`;
  hero.prepend(d);
});
const slides = $$(".hero .slide").reverse();
let hi = 0;
if (!reduce && slides.length > 1) setInterval(() => { slides[hi].classList.remove("on"); hi = (hi + 1) % slides.length; slides[hi].classList.add("on"); }, 6000);

// ---------- suite carousel ----------
function carousel(root, items, auto) {
  const track = $(".track", root), dots = root.nextElementSibling;
  track.innerHTML = items.map(([k, c]) => `<figure><img src="${photo(k)}" alt="${esc(c)}" loading="lazy"></figure>`).join("");
  dots.innerHTML = items.map((_, i) => `<button aria-label="תמונה ${i + 1}"></button>`).join("");
  const cap = $(".cap span", root);
  let i = 0, t;
  const go = (n) => {
    i = (n + items.length) % items.length;
    track.style.transform = `translateX(${i * 100}%)`;   // RTL: positive moves left
    $$("button", dots).forEach((b, j) => b.classList.toggle("on", j === i));
    if (cap) cap.textContent = items[i][1];
  };
  $(".prev", root).onclick = () => { go(i - 1); reset(); };
  $(".next", root).onclick = () => { go(i + 1); reset(); };
  $$("button", dots).forEach((b, j) => (b.onclick = () => { go(j); reset(); }));
  let x0 = null;
  root.addEventListener("touchstart", (e) => (x0 = e.touches[0].clientX), { passive: true });
  root.addEventListener("touchend", (e) => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) { go(i + (dx > 0 ? 1 : -1)); reset(); } x0 = null; });
  const reset = () => { clearInterval(t); if (auto && !reduce) t = setInterval(() => go(i + 1), auto); };
  go(0); reset();
}
carousel($("#suite-car"), SUITE, 5000);

// ---------- yard split ----------
(() => {
  const pic = $("#yard .pic"), title = $("#yard h3"), text = $("#yard .txt p"), dots = $("#yard .dots"), box = $("#yard .fade-swap");
  pic.innerHTML = YARD.map(([k, h]) => `<img src="${photo(k)}" alt="${esc(h)}" loading="lazy">`).join("");
  dots.innerHTML = YARD.map((_, i) => `<button aria-label="${i + 1}"></button>`).join("");
  const imgs = $$("img", pic); let i = 0, t;
  const go = (n) => {
    i = (n + YARD.length) % YARD.length;
    imgs.forEach((im, j) => im.classList.toggle("on", j === i));
    $$("button", dots).forEach((b, j) => b.classList.toggle("on", j === i));
    box.classList.add("out");
    setTimeout(() => { title.textContent = YARD[i][1]; text.textContent = YARD[i][2]; box.classList.remove("out"); }, 300);
  };
  const reset = () => { clearInterval(t); if (!reduce) t = setInterval(() => go(i + 1), 6500); };
  $("#yard .yprev").onclick = () => { go(i - 1); reset(); };
  $("#yard .ynext").onclick = () => { go(i + 1); reset(); };
  $$("button", dots).forEach((b, j) => (b.onclick = () => { go(j); reset(); }));
  go(0); reset();
})();

// ---------- gallery (tabs) + lightbox ----------
const gal = $(".gal"), FIRST = 9, tabs = $(".gal-tabs"), moreBtn = $("#more");
let shown = GALLERY.map(([k]) => k), expanded = false;
tabs.innerHTML = GAL_TABS.map(([id, t], i) => `<button role="tab" data-tab="${id}" aria-selected="${i === 0}">${t}<small>${id === "all" ? GALLERY.length : GALLERY.filter((g) => g[1] === id).length}</small></button>`).join("");
const drawGal = (tab) => {
  shown = GALLERY.filter((g) => tab === "all" || g[1] === tab).map(([k]) => k);
  const cut = expanded || tab !== "all" ? shown.length : FIRST;
  gal.innerHTML = shown.map((k, i) => `<button data-i="${i}" ${i >= cut ? "hidden" : ""} aria-label="הגדלת תמונה"><img src="${photo(k)}" alt="" loading="lazy"></button>`).join("");
  moreBtn.parentElement.hidden = cut >= shown.length;
};
tabs.addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (!b) return;
  $$("button", tabs).forEach((x) => x.setAttribute("aria-selected", x === b));
  drawGal(b.dataset.tab);
});
moreBtn.onclick = () => { expanded = true; $$(".gal [hidden]").forEach((b) => (b.hidden = false)); moreBtn.parentElement.hidden = true; };
drawGal("all");
const lb = $(".lb"), lbImg = $(".lb img"), lbCnt = $(".lb .cnt");
let li = 0, lastFocus;
const showLb = (n) => { li = (n + shown.length) % shown.length; lbImg.src = photo(shown[li]); lbCnt.textContent = `${li + 1} / ${shown.length}`; };
function closeLb() { if (!lb.classList.contains("open")) return; lb.classList.remove("open"); document.body.classList.remove("no-scroll"); lastFocus && lastFocus.focus(); }
gal.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; lastFocus = b; showLb(+b.dataset.i); lb.classList.add("open"); document.body.classList.add("no-scroll"); $(".lb .x").focus(); });
$(".lb .x").onclick = closeLb;
$(".lb .pv").onclick = () => showLb(li - 1);
$(".lb .nx").onclick = () => showLb(li + 1);
lb.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });
addEventListener("keydown", (e) => { if (!lb.classList.contains("open")) return; if (e.key === "ArrowLeft") showLb(li + 1); if (e.key === "ArrowRight") showLb(li - 1); });

// ---------- reviews ----------
(() => {
  const row = $(".revs .row");
  row.innerHTML = REVIEWS.map(([n, d, h, t, r]) => `
    <article class="rv">
      <div class="q">”</div>
      ${h ? `<h4>${esc(h)}</h4>` : ""}
      <p>${esc(t)}</p>
      <button class="rd" hidden>להמשך קריאה</button>
      ${r ? `<div class="reply"><b>תגובת ${BIZ.host}:</b> ${esc(r)}</div>` : ""}
      <div class="who"><div class="av">${esc(n.trim()[0])}</div><div class="nm">${esc(n)}</div><div class="stars" aria-label="5 מתוך 5">★★★★★</div>${d ? `<div class="dt">${d}</div>` : ""}</div>
    </article>`).join("");
  $$(".rv").forEach((c) => {
    const p = $("p", c), b = $(".rd", c);
    requestAnimationFrame(() => { if (p.scrollHeight > p.clientHeight + 2) b.hidden = false; });
    b.onclick = () => { c.classList.toggle("open"); b.textContent = c.classList.contains("open") ? "סגירה" : "להמשך קריאה"; };
  });
  const dots = $(".revs + .dots");
  let i = 0;
  const per = () => (innerWidth <= 600 ? 1 : innerWidth <= 900 ? 2 : 3);
  const pages = () => Math.max(1, REVIEWS.length - per() + 1);
  const draw = () => {
    dots.innerHTML = Array.from({ length: pages() }, (_, j) => `<button aria-label="${j + 1}" class="${j === i ? "on" : ""}"></button>`).join("");
    $$("button", dots).forEach((b, j) => (b.onclick = () => go(j)));
  };
  const go = (n) => {
    const few = REVIEWS.length <= per();
    $(".revs").classList.toggle("few", few);
    i = Math.min(Math.max(n, 0), pages() - 1);
    const card = $(".rv", row);
    row.style.transform = `translateX(${i * (card.offsetWidth + 18)}px)`;
    draw();
  };
  $(".revs .prev").onclick = () => go(i - 1);
  $(".revs .next").onclick = () => go(i + 1);
  let x0 = null;
  row.addEventListener("touchstart", (e) => (x0 = e.touches[0].clientX), { passive: true });
  row.addEventListener("touchend", (e) => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) go(i + (dx > 0 ? 1 : -1)); x0 = null; });
  addEventListener("resize", () => go(i));
  go(0);
})();

// ---------- date picker for the contact form (opens on click) ----------
const DAY = 864e5;
const iso = (t) => new Date(t).toISOString().slice(0, 10);
const parse = (d) => Date.UTC(+d.slice(0, 4), +d.slice(5, 7) - 1, +d.slice(8, 10));
const heDate = (d) => d.split("-").reverse().join(".");
(() => {
  const dp = $(".dp"), root = $(".dp-box", dp), months = $(".cal-months", root), sum = $(".cal-sum", root);
  const ok = $(".dp-ok", root), clr = $(".cal-clear", root);
  const MONTHS = ["ינואר", "פברואר", "מרץ", "אפריל", "מאי", "יוני", "יולי", "אוגוסט", "ספטמבר", "אוקטובר", "נובמבר", "דצמבר"];
  const now = new Date(), first = iso(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
  const last = iso(Date.UTC(now.getFullYear() + 1, now.getMonth(), now.getDate()));
  let y = +first.slice(0, 4), m = +first.slice(5, 7) - 1, cin = null, cout = null, lastFocus, closeT;
  const count = () => (innerWidth <= 700 ? 1 : 2);
  const monthHtml = (yy, mm) => {
    const start = Date.UTC(yy, mm, 1), days = new Date(Date.UTC(yy, mm + 1, 0)).getUTCDate(), pad = new Date(start).getUTCDay();
    let h = `<div class="cal-m"><h3>${MONTHS[mm]} ${yy}</h3><div class="cal-g"><b>א</b><b>ב</b><b>ג</b><b>ד</b><b>ה</b><b>ו</b><b>ש</b>${"<span></span>".repeat(pad)}`;
    for (let i = 0; i < days; i++) {
      const d = iso(start + i * DAY), cls = [], out = d < first || d > last;
      const canOut = cin && !cout && d > cin;
      if (out) cls.push("off");
      if (canOut) cls.push("can-out");
      if (d === cin) cls.push("cin"); if (d === cout) cls.push("cout");
      if (cin && cout && d > cin && d < cout) cls.push("mid");
      h += `<button type="button" data-d="${d}" class="${cls.join(" ")}" ${out ? "disabled" : ""} aria-label="${heDate(d)}" aria-pressed="${d === cin || d === cout}">${i + 1}${d === cin ? "<em>הגעה</em>" : d === cout ? "<em>עזיבה</em>" : ""}</button>`;
    }
    return h + "</div></div>";
  };
  const fill = () => {
    $("#cin").value = cin || ""; $("#cout").value = cout || "";
    $$(".date-field").forEach((b) => {
      const v = b.dataset.dp === "cin" ? cin : cout;
      $("span", b).textContent = v ? heDate(v) : "בחרו תאריך";
      b.classList.toggle("has", !!v);
    });
  };
  const draw = () => {
    let h = "", yy = y, mm = m;
    for (let k = 0; k < count(); k++) { h += monthHtml(yy, mm); mm++; if (mm > 11) { mm = 0; yy++; } }
    months.innerHTML = h;
    $(".cal-prev", root).disabled = `${y}-${String(m + 1).padStart(2, "0")}` <= first.slice(0, 7);
    $(".cal-next", root).disabled = `${yy}-${String(mm + 1).padStart(2, "0")}` > last.slice(0, 7);
    const n = cin && cout ? (parse(cout) - parse(cin)) / DAY : 0;
    sum.innerHTML = !cin ? "" : !cout ? `הגעה: <b>${heDate(cin)}</b> · בחרו תאריך עזיבה`
      : `הגעה: <b>${heDate(cin)}</b> · עזיבה: <b>${heDate(cout)}</b> · ${n === 1 ? "לילה אחד" : n + " לילות"}`;
    ok.hidden = !(cin && cout); clr.hidden = !cin;
    const stIn = $(".st-in", root), stOut = $(".st-out", root);
    stIn.className = "st-in " + (cin ? "done" : "now");
    stOut.className = "st-out " + (cout ? "done" : cin ? "now" : "");
    $("small", stIn).textContent = cin ? heDate(cin) : "בחרו יום";
    $("small", stOut).textContent = cout ? heDate(cout) : cin ? "עכשיו בחרו יום" : "בחרו יום";
    root.classList.toggle("picking-out", !!(cin && !cout));
  };
  const open = (which, from) => {
    lastFocus = from; clearTimeout(closeT);
    if (which === "cin" && cin && cout) { cin = null; cout = null; }   // start over from the arrival day
    if (which === "cout" && cin) cout = null;
    const at = (which === "cout" && cin) || cin || first;
    y = +at.slice(0, 4); m = +at.slice(5, 7) - 1;
    draw(); fill();
    dp.hidden = false; document.body.classList.add("no-scroll");
    requestAnimationFrame(() => dp.classList.add("open"));
    $(".dp-x", root).focus();
  };
  const close = () => {
    clearTimeout(closeT);
    if (cin && !cout) { cin = null; fill(); }   // an arrival day alone is not kept
    dp.classList.remove("open"); if ($(".bk").hidden) document.body.classList.remove("no-scroll");
    setTimeout(() => (dp.hidden = true), 250);
    lastFocus && lastFocus.focus();
  };
  $$(".date-field").forEach((b) => b.addEventListener("click", (e) => { e.preventDefault(); open(b.dataset.dp, b); }));
  // the label text above each field opens it too
  $$(".form .lbl").forEach((l) => l.addEventListener("click", (e) => { if (!e.target.closest(".date-field")) $(".date-field", l).click(); }));
  months.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-d]"); if (!b || b.disabled) return;
    const d = b.dataset.d;
    if (cin && !cout && d > cin) { cout = d; fill(); draw(); closeT = setTimeout(close, 900); }
    else { cin = d; cout = null; fill(); draw(); const st = $(".st-out", root); st.classList.remove("pulse"); void st.offsetWidth; st.classList.add("pulse"); }
  });
  months.addEventListener("mouseover", (e) => {
    const b = e.target.closest("button[data-d]");
    $$(".pv", months).forEach((x) => x.classList.remove("pv"));
    if (!b || !cin || cout || !b.classList.contains("can-out")) return;
    $$("button[data-d]", months).forEach((x) => { if (x.dataset.d > cin && x.dataset.d <= b.dataset.d) x.classList.add("pv"); });
  });
  months.addEventListener("mouseleave", () => $$(".pv", months).forEach((x) => x.classList.remove("pv")));
  const step = (k) => { m += k * count(); while (m > 11) { m -= 12; y++; } while (m < 0) { m += 12; y--; } draw(); };
  $(".cal-prev", root).onclick = () => step(-1);
  $(".cal-next", root).onclick = () => step(1);
  clr.onclick = () => { clearTimeout(closeT); cin = null; cout = null; fill(); draw(); };
  ok.onclick = close;
  $(".dp-x", root).onclick = close;
  dp.addEventListener("click", (e) => { if (e.target === dp) close(); });
  addEventListener("keydown", (e) => { if (e.key === "Escape" && !dp.hidden) close(); });
  let w = innerWidth; addEventListener("resize", () => { if ((w <= 700) !== (innerWidth <= 700)) { w = innerWidth; if (!dp.hidden) draw(); } });
})();

// ---------- "הזמינו עכשיו" opens the contact card ----------
(() => {
  const bk = $(".bk"), box = $(".bk-box", bk), inner = $("#contact .narrow"), home = inner.parentNode;
  let lastFocus = null;
  const open = (from) => {
    lastFocus = from;
    box.appendChild(inner);                       // the same form, moved in: dates and fields stay as filled
    bk.hidden = false; document.body.classList.add("no-scroll");
    requestAnimationFrame(() => bk.classList.add("open"));
    $(".bk-x", bk).focus();
  };
  const close = () => {
    if (bk.hidden) return;
    bk.classList.remove("open"); document.body.classList.remove("no-scroll");
    setTimeout(() => { bk.hidden = true; home.appendChild(inner); }, 250);
    lastFocus && lastFocus.focus();
  };
  $$("[data-book]").forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); open(a); }));
  $(".bk-x", bk).onclick = close;
  bk.addEventListener("click", (e) => { if (e.target === bk) close(); });
  addEventListener("keydown", (e) => { if (e.key === "Escape" && $(".dp").hidden) close(); });
})();

// ---------- contact form -> WhatsApp ----------
$(".form").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const fmt = (v) => (v ? v.split("-").reverse().join(".") : "");
  const lines = [`שלום, אשמח לבדוק זמינות ב${BIZ.name}`];
  if (f.get("name")) lines.push("שם: " + f.get("name"));
  if (f.get("cin")) lines.push(`תאריכים: ${fmt(f.get("cin"))}${f.get("cout") ? " עד " + fmt(f.get("cout")) : ""}`);
  if (f.get("guests")) lines.push("מספר אורחים: " + f.get("guests"));
  if (f.get("msg")) lines.push(f.get("msg"));
  open(waLink(lines.join("\n")), "_blank", "noopener");
});




// ---------- cookie notice ----------
(() => {
  const c = $(".cookie"), KEY = "villa-baemek-cookies";
  let saved = null; try { saved = localStorage.getItem(KEY); } catch (e) {}
  if (saved) return;
  document.body.classList.add("cookie-open");
  setTimeout(() => { c.hidden = false; requestAnimationFrame(() => c.classList.add("in")); }, 1200);
  const close = (v) => { try { localStorage.setItem(KEY, v); } catch (e) {} c.classList.remove("in"); document.body.classList.remove("cookie-open"); setTimeout(() => (c.hidden = true), 400); };
  $(".ok", c).onclick = () => close("yes");
  $(".no", c).onclick = () => close("no");
})();

// ---------- accessibility ----------
const a11y = $(".a11y");
$(".a11y-btn").onclick = () => { const o = a11y.classList.toggle("open"); $(".a11y-btn").setAttribute("aria-expanded", o); };
$$(".a11y [data-cls]").forEach((b) => (b.onclick = () => { const on = document.body.classList.toggle(b.dataset.cls); b.setAttribute("aria-pressed", on); }));

// ---------- reveal on scroll ----------
const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("vis"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
$$(".rv-in").forEach((el) => io.observe(el));

// active link in drawer
const secs = $$("main section[id]");
const io2 = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) $$(".drawer a.l").forEach((a) => a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id)); }), { rootMargin: "-45% 0px -50% 0px" });
secs.forEach((s) => io2.observe(s));
$("#year").textContent = new Date().getFullYear();
