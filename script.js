/* ====== 1. HAVOLALAR: faqat shu yerni o'zgartiring ====== */
const LINKS = {
  surveyUrl:   "",   // Google Forms so'rovnoma havolasi
  canvaUrl:    "",   // Canva aqliy xarita havolasi
  feedbackUrl: "",   // Saytdagi qayta aloqa shakli (Google Forms)
  sitesUrl:    ""    // Google Sites sayt havolasi
};

/* ====== 2. Usullar jadvali ====== */
const METHODS = [
  ["Assotsiativ","Aqliy hujum","Guruh tanqidsiz ko'p g'oya beradi, so'ng eng yaxshilari saralanadi.",1],
  ["Assotsiativ","Fokal obyektlar usuli","Obyektga tasodifiy narsalar xususiyati ko'chirilib, yangi g'oya topiladi.",0],
  ["Assotsiativ","Sinektika","Notanish muammo tanish narsaga o'xshatilib (analogiya), yechim izlanadi.",0],
  ["Assotsiativ","Aqliy xarita","G'oyalar markaziy tushunchadan shoxlanib, bog'liqligi bilan joylashadi.",0],
  ["Evristik","SCAMPER","7 ta savol bilan obyekt qayta ishlanadi (almashtir, birlashtir, moslashtir, o'zgartir, boshqa maqsad, olib tashla, teskari qil).",1],
  ["Evristik","TRIZ","Qarama-qarshilik aniqlanib, ixtiro tamoyillari bilan murosasiz yechim topiladi.",1],
  ["Evristik","Morfologik tahlil","Qismlar variantlari jadvalda birlashtirilib, yangi yechim olinadi.",0],
  ["Evristik","Nazorat savollari usuli","Tayyor savollar ro'yxati fikrni yangi yo'nalishga buradi.",0],
  ["Psixologik faollashtirish","Olti fikrlash shlyapasi","Muammoga navbat bilan 6 xil nuqtai nazardan qaraladi.",0],
  ["Psixologik faollashtirish","Rolli o'yin","Ishtirokchi mijoz yoki texnik rolida vaziyatni his qiladi.",1],
  ["Psixologik faollashtirish","Empatiya (shaxsiy analogiya)","O'zini obyekt yoki foydalanuvchi o'rniga qo'yib fikrlaydi.",0],
  ["Psixologik faollashtirish","Geymifikatsiya","Ball, daraja va musobaqa elementlari ichki motivatsiyani oshiradi.",1],
  ["Tizimli-mantiqiy","Isikava diagrammasi","Muammo sabablari guruhlarga ajratilib, asosiy ildizi topiladi.",1],
  ["Tizimli-mantiqiy","Dizayn-fikrlash","Empatiya, muammo, g'oya, prototip va test bosqichlarida ishlanadi.",0],
  ["Tizimli-mantiqiy","«5 nima uchun?»","Ketma-ket «nima uchun?» savoli bilan ildiz sababgacha boriladi.",0],
  ["Tizimli-mantiqiy","Loyiha usuli","Real muammo ustida bosqichma-bosqich tayyor mahsulot yaratiladi.",0]
];
const SCAMPER = [
  "S, almashtir: qurilmaning bir qismini boshqasi bilan almashtiring (mexanik klaviatura → proyeksiya klaviaturasi).",
  "C, birlashtir: ikki qurilmani bittaga birlashtiring (sichqoncha + klaviatura).",
  "A, moslashtir: qurilmani boshqa sharoitga moslang (ko'zi ojizlar uchun).",
  "M, o'zgartir: shakli yoki o'lchamini o'zgartiring (katlanadigan monitor).",
  "P, boshqa maqsad: eski qurilmaga yangi vazifa bering (eski kompyuter → uy serveri).",
  "E, olib tashla: ortiqchasini olib tashlab, minimal kompyuter yarating.",
  "R, teskari qil: vazifani teskari aylantiring (ekran kiritish qurilmasi sifatida)."
];

/* ====== 3. Sahifalar (tablar) ====== */
const pages = [...document.querySelectorAll(".page")];
const tabs  = [...document.querySelectorAll("#tabs a")];
function show(id){
  if(!pages.some(p=>p.id===id)) id = "about";
  pages.forEach(p=>p.classList.toggle("on", p.id===id));
  tabs.forEach(t=>t.classList.toggle("on", t.dataset.page===id));
  if(id==="problem") runCounters();
  window.scrollTo({top:0});
}
window.addEventListener("hashchange",()=>show(location.hash.slice(1)));
show(location.hash.slice(1));

/* ====== 4. Havolalarni qo'yish ====== */
document.querySelectorAll("[data-link]").forEach(a=>{
  const url = LINKS[a.dataset.link];
  if(url){ a.href = url; }
  else { a.classList.add("disabled"); a.title = "Havola script.js faylida kiritilmagan"; }
});

/* ====== 5. Raqamli kartochkalar ====== */
let counted = false;
function runCounters(){
  if(counted) return; counted = true;
  document.querySelectorAll("[data-count]").forEach(el=>{
    const end = parseFloat(el.dataset.count), dec = +el.dataset.dec||0, suf = el.dataset.suffix||"";
    const t0 = performance.now(), dur = 1100;
    (function tick(t){
      const k = Math.min(1,(t-t0)/dur), v = end*(1-Math.pow(1-k,3));
      el.textContent = v.toFixed(dec).replace(".",",")+suf;
      if(k<1) requestAnimationFrame(tick);
    })(t0);
  });
}

/* ====== 6. Usullar jadvali va filtr ====== */
const tbody = document.querySelector("#methods tbody");
function renderMethods(f="all"){
  tbody.innerHTML = "";
  METHODS.filter(m=> f==="all" || (f==="used"? m[3] : m[0].startsWith(f))).forEach(m=>{
    const tr = document.createElement("tr");
    if(m[3]) tr.className = "used";
    tr.innerHTML = `<td>${m[0]}</td><td>${m[1]}</td><td>${m[2]}</td>`;
    tbody.appendChild(tr);
  });
}
renderMethods();
document.getElementById("filters").addEventListener("click",e=>{
  const b = e.target.closest(".chip"); if(!b) return;
  document.querySelectorAll(".chip").forEach(c=>c.classList.toggle("on",c===b));
  renderMethods(b.dataset.f);
});

/* ====== 7. Tasodifiy SCAMPER kartasi ====== */
document.querySelector("[data-spin]").addEventListener("click",()=>{
  document.getElementById("spinOut").textContent = SCAMPER[Math.floor(Math.random()*SCAMPER.length)];
});

/* ====== 8. Rasmni kattalashtirish ====== */
const lb = document.getElementById("lightbox"), lbImg = lb.querySelector("img");
document.querySelectorAll("img.zoomable").forEach(i=>i.addEventListener("click",()=>{ lbImg.src=i.src; lb.hidden=false; }));
lb.addEventListener("click",()=>lb.hidden=true);
document.addEventListener("keydown",e=>{ if(e.key==="Escape") lb.hidden=true; });
