/* MINO'S — renders the menu from menu.js, AR/EN toggle, reveal animations.
   No cart, no prices, no delivery — ordering is WhatsApp only. */

const I18N = {
  ar: {
    navMenu: "المنيو", navGallery: "المعرض", navVisit: "زورونا",
    orderWa: "اطلب واتساب",
    heroTitle: "كل تفصيلة صغيرة <em>بتفرق</em>",
    heroQuote: "حلويات وقهوة مختصة، معمولة بهدوء وعناية — في قلب فاقوس.",
    heroQuoteEn: "“Every little detail makes a difference…”",
    heroMenu: "شوف المنيو", heroOrder: "اطلب على واتساب",
    heroMeta: "شارع كفر العدوي، فاقوس &nbsp;•&nbsp; 01007155000",
    storyEyebrow: "مينوز",
    storyTitle: "مكان هادي، لحاجة حلوة",
    storyP1: "مينوز محل حلويات وقهوة مختصة في شارع كفر العدوي بفاقوس. كرواسون بيستاشيو ولوز، كيك وتيراميسو، وقهوة مختصة تتقدم بهدوء — من غير دوشة.",
    storyP2: "الصفحة بتاعتنا على فيسبوك هي مكاننا الوحيد على الإنترنت لحد دلوقتي، وده موقعنا الأول.",
    menuEyebrow: "المنيو",
    menuTitle: "من المنيو",
    menuSub: "أصناف شفناها على صفحة مينوز على فيسبوك — من غير أسعار، لأن الأسعار لسه ما اتنشرتش.",
    priceNote: "السعر عند الطلب",
    priceNoteEn: "",
    galleryEyebrow: "المعرض",
    galleryTitle: "من المكان",
    gallerySub: "صور توضيحية لأصناف شبه اللي في المحل — الصور الحقيقية للمحل لسه هتتبدل لما توصل.",
    visitEyebrow: "زورونا",
    visitTitle: "تعالى زورنا",
    visitH: "العنوان والتواصل",
    address: "شارع كفر العدوي، فاقوس",
    phone: "01007155000",
    fb: "صفحة مينوز على فيسبوك",
    hoursBlank: "مواعيد العمل لسه ما اتنشرتش — اتصل بينا للتأكيد قبل ما تيجي.",
    orderH: "اطلب من مينوز",
    orderP: "الطلب عن طريق واتساب — ابعتلنا اللي نفسك فيه وهنرد عليك بالسعر والتوفر.",
    orderBtn: "اطلب على واتساب",
    footNote: "حلويات وقهوة مختصة — فاقوس",
    askPrice: "السعر عند الطلب في المحل"
  },
  en: {
    navMenu: "Menu", navGallery: "Gallery", navVisit: "Visit Us",
    orderWa: "Order on WhatsApp",
    heroTitle: "Every little detail <em>makes a difference</em>",
    heroQuote: "Desserts and speciality coffee, made calmly and carefully — in the heart of Faqus.",
    heroQuoteEn: "“Every little detail makes a difference…”",
    heroMenu: "View the menu", heroOrder: "Order on WhatsApp",
    heroMeta: "Kafr El Adawy St, Faqus &nbsp;•&nbsp; 01007155000",
    storyEyebrow: "Mino's",
    storyTitle: "A calm place for something sweet",
    storyP1: "Mino's is a dessert and speciality coffee shop on Kafr El Adawy Street in Faqus. Pistachio and almond croissants, cake and tiramisu, and speciality coffee served calmly — without the noise.",
    storyP2: "Our Facebook page is our only home online so far — and this is our first website.",
    menuEyebrow: "Menu",
    menuTitle: "From the menu",
    menuSub: "Items seen on Mino's Facebook page — without prices, because prices have not been published yet.",
    priceNote: "Price on request",
    priceNoteEn: "",
    galleryEyebrow: "Gallery",
    galleryTitle: "From the shop",
    gallerySub: "Illustrative photos of dishes like the ones at the shop — real photos of the shop will replace them when they arrive.",
    visitEyebrow: "Visit Us",
    visitTitle: "Come visit us",
    visitH: "Address & contact",
    address: "Kafr El Adawy St, Faqus",
    phone: "01007155000",
    fb: "Mino's on Facebook",
    hoursBlank: "Opening hours have not been published yet — please call to confirm before you come.",
    orderH: "Order from Mino's",
    orderP: "Order via WhatsApp — send us what you'd like and we'll reply with the price and availability.",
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
    const head = document.createElement("div");
    head.className = "menu-group-head";
    head.innerHTML = `<h3>${lang === "ar" ? group.titleAr : group.titleEn}</h3><span>${lang === "ar" ? group.noteAr : group.noteEn}</span>`;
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
      li.innerHTML = `${media}<div><h4>${lang === "ar" ? item.nameAr : item.nameEn}</h4><p>${lang === "ar" ? item.descAr : item.descEn}</p></div>${price}`;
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
