/* ============================================================
   MINO'S — menu data
   Source: only items actually visible on Mino's Facebook page
   (posts / cover photo). NO prices were ever published by Mino's.
   ------------------------------------------------------------
   TODO FOR THE OWNER — fill in when the real menu arrives:
   1. Add "price" (number, EGP) to any item below.
      The site shows "السعر عند الطلب" until price is set.
   2. Add / remove / rename items to match the real menu.
   3. Send real photos of the shop's own dishes to replace the
      stock photos in /assets (see README.md).
   4. Send opening hours — the site currently says hours are
      unpublished. Never guess hours.
   ============================================================ */

window.MINO_MENU = [
  {
    id: "croissants",
    titleAr: "كرواسون ومعجنات",
    titleEn: "Croissants & Pastries",
    items: [
      {
        id: "pistachio-croissant",
        nameAr: "كرواسون بيستاشيو",
        nameEn: "Pistachio Croissant",
        img: "assets/pistachio.webp",
        imgAlt: "Pistachio croissant on a plate"
        // price: null  // TODO: add real price in EGP when the owner sends the menu
      },
      {
        id: "almond-croissant",
        nameAr: "كرواسون اللوز",
        nameEn: "Almond Croissant",
        img: "assets/almond.jpg",
        imgAlt: "Almond croissant"
        // price: null
      },
      {
        id: "butter-croissant",
        nameAr: "كرواسون",
        nameEn: "Butter Croissant",
        img: "assets/hero.webp",
        imgAlt: "Croissant and coffee on a café table"
        // price: null
      }
    ]
  },
  {
    id: "cakes",
    titleAr: "كيك وحلويات",
    titleEn: "Cakes & Desserts",
    items: [
      {
        id: "tiramisu",
        nameAr: "تيراميسو",
        nameEn: "Tiramisu",
        img: "assets/tiramisu.jpg",
        imgAlt: "Slice of tiramisu"
        // price: null
      },
      {
        id: "cake",
        nameAr: "كيك",
        nameEn: "Cake",
        img: "assets/tiramisu.jpg",
        imgAlt: "Cake slice"
        // price: null
      },
      {
        id: "swiss-roll",
        nameAr: "سويس رول",
        nameEn: "Swiss Roll",
        img: null,
        imgAlt: ""
        // price: null
      }
    ]
  },
  {
    id: "coffee",
    titleAr: "قهوة مختصة",
    titleEn: "Speciality Coffee",
    items: [
      {
        id: "latte-art",
        nameAr: "قهوة مختصة",
        nameEn: "Speciality Coffee",
        img: "assets/latte.webp",
        imgAlt: "Latte art in a white cup"
        // price: null
      },
      {
        id: "flat-white",
        nameAr: "فلات وايت",
        nameEn: "Flat White",
        img: "assets/latte.webp",
        imgAlt: "Flat white coffee"
        // price: null
      }
    ]
  },
  {
    id: "iced",
    titleAr: "مشروبات مثلجة ووافل",
    titleEn: "Iced Drinks & Waffles",
    items: [
      {
        id: "iced-coffee",
        nameAr: "آيس كوفي",
        nameEn: "Iced Coffee",
        img: "assets/iced-coffee.jpg",
        imgAlt: "Iced coffee with cream"
        // price: null
      },
      {
        id: "iced-drinks",
        nameAr: "مشروبات مثلجة",
        nameEn: "Iced Drinks",
        img: "assets/iced-coffee.jpg",
        imgAlt: "Iced drink"
        // price: null
      },
      {
        id: "waffles",
        nameAr: "وافل",
        nameEn: "Waffles",
        img: "assets/waffles.jpg",
        imgAlt: "Waffles with berries and cream"
        // price: null
      }
    ]
  }
];
