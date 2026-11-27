/* MINO'S — renders the menu from menu.js, AR/EN toggle, reveal animations.
   No cart, no prices, no delivery — ordering is WhatsApp only. */

const I18N = {
  ar: {
    navMenu: "المنيو", navGallery: "المعرض", navVisit: "زورونا",
    orderWa: "اطلب واتساب",
    heroTitle: "كل تفصيلة صغيرة <em>بتفرق</em>",
    heroQuoteEn: "“Every little detail makes a difference…”",
    heroMenu: "شوف المنيو", heroOrder: "اطلب على واتساب",
    heroMeta: "شارع كفر العدوي، فاقوس &nbsp;•&nbsp; 01007155000",
    menuEyebrow: "المنيو",
    menuTitle: "المنيو",
    priceNote: "السعر عند الطلب",
    priceNoteEn: "",
    galleryEyebrow: "المعرض",
    galleryTitle: "من المكان",
    visitEyebrow: "زورونا",
    visitTitle: "تعالى زورنا",
    visitH: "العنوان والتواصل",
    address: "شارع كفر العدوي، فاقوس",
    phone: "01007155000",
    fb: "صفحة مينوز على فيسبوك",
    orderH: "اطلب من مينوز",
    orderBtn: "اطلب على واتساب",
    footNote: "حلويات وقهوة مختصة — فاقوس",
    askPrice: "السعر عند الطلب في المحل"
  },
  en: {
    navMenu: "Menu", navGallery: "Gallery", navVisit: "Visit Us",
    orderWa: "Order on WhatsApp",
    heroTitle: "Every little detail <em>makes a difference</em>",
    heroQuoteEn: "“Every little detail makes a difference…”",
    heroMenu: "View the menu", heroOrder: "Order on WhatsApp",
    heroMeta: "Kafr El Adawy St, Faqus &nbsp;•&nbsp; 01007155000",
    menuEyebrow: "Menu",
    menuTitle: "Menu",
    priceNote: "Price on request",
    priceNoteEn: "",
    galleryEyebrow: "Gallery",
    galleryTitle: "From the shop",
    visitEyebrow: "Visit Us",
    visitTitle: "Come visit us",
    visitH: "Address & contact",
    address: "Kafr El Adawy St, Faqus",
    phone: "01007155000",
    fb: "Mino's on Facebook",
    orderH: "Order from Mino's",
    orderBtn: "Order on WhatsApp",
    footNote: "Desserts & speciality coffee — Faqus",
    askPrice: "Price on request in store"
  }
};

const WA_NUMBER = "201007155000";
const WA_MSG = encodeURIComponent("أهلاً Mino's، عايز أطلب من المنيو");
let lang = "ar";

function t(key){ return I18N[lang][key]; }

function renderMenu(){
  const host = document.getElementById("menu-groups");
  host.innerHTML = "";
  window.MINO_MENU.forEach(group => {
    const g = document.createElement("div");
    g.className = "menu-group reveal";
    g.id = "g-" + group.id;
    const head = document.createElement("div");
    head.className = "menu-group-head";
    head.innerHTML = `<h3>${lang === "ar" ? group.titleAr : group.titleEn}</h3>`;
    g.appendChild(head);
    const ul = document.createElement("ul");
    ul.className = "menu-list";
    group.items.forEach(item => {
      const li = document.createElement("li");
      li.className = "menu-item";
      const media = item.img
        ? `<img src="${item.img}" alt="${item.imgAlt || ""}" loading="lazy">`
        : `<div class="ph">✦</div>`;
      const price = (item.price != null)
        ? `<span class="price">${item.price} ج.م</span>`
        : `<span class="price-note">${t("priceNote")}</span>`;
      li.innerHTML = `${media}<div><h4>${lang === "ar" ? item.nameAr : item.nameEn}</h4></div>${price}`;
      ul.appendChild(li);
    });
    g.appendChild(ul);
    host.appendChild(g);
  });
}

function applyLang(){
  document.documentElement.lang = lang === "ar" ? "ar" : "en";
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (I18N[lang][key] != null) el.innerHTML = I18N[lang][key];
  });
  document.getElementById("lang-btn").textContent = lang === "ar" ? "EN" : "عربي";
  document.querySelectorAll(".wa-link").forEach(a => {
    a.href = `https://wa.me/${WA_NUMBER}?text=${WA_MSG}`;
  });
  renderMenu();
  observeReveals();
}

let observer = null;
function observeReveals(){
  if (observer) observer.disconnect();
  observer = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); observer.unobserve(e.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal:not(.in)").forEach(el => observer.observe(el));
}

document.getElementById("lang-btn").addEventListener("click", () => {
  lang = lang === "ar" ? "en" : "ar";
  applyLang();
});

applyLang();
