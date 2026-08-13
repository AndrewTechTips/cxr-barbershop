(() => {
  "use strict";

  const STORAGE_KEY = "ace-barbers-lang";
  const DEFAULT_LANG = "ro";

  /* ---------------------------------------------------------
     Dictionary — ro strings mirror the baseline markup in
     index.html exactly, so the very first paint (no lang set
     yet in localStorage) never has to touch the DOM at all.
     --------------------------------------------------------- */
  const dict = {
    ro: {
      meta_title: "Ace Barbers — Stilul Întâlnește Măiestria",
      meta_description: "Ace Barbers este o frizerie premium care oferă tunsori de precizie, aranjarea bărbii și bărbierit cu prosop cald, într-o atmosferă relaxantă și primitoare.",

      skip_link: "Sări la conținut",
      brand_home_alt: "Ace Barbers — pagina principală",
      lang_toggle_label: "Limbă",
      nav_toggle_alt: "Comută meniul",

      nav_booking: "Programează-te",
      nav_services: "Servicii",
      nav_gallery: "Galerie",
      nav_barber: "Bărbierul",
      nav_contact: "Contact",

      hero_media_alt: "Mâinile unui bărbier ținând o foarfecă și un trimmer, pregătit de lucru",
      hero_line1: "Stilul",
      hero_line2_start: "Întâlnește",
      hero_line2_accent: "Măiestria",
      hero_cta: "Programează-te acum",

      services_heading: "Serviciile Noastre",
      price_label: "De la",
      svc_classic_title: "Tuns Clasic",
      svc_classic_desc: "Tunsoare de precizie, adaptată stilului și formei feței tale.",
      svc_fade_title: "Skin Fade",
      svc_fade_desc: "Fade impecabil, cu tranziții perfecte și finisaje precise.",
      svc_beard_title: "Aranjare & Conturare Barbă",
      svc_beard_desc: "Sculptare expertă a bărbii, contur precis și finisaje impecabile.",
      svc_shave_title: "Bărbierit cu Prosop Cald",
      svc_shave_desc: "Bărbierit tradițional cu briciul, completat de tratament cu prosop cald.",
      svc_combo_title: "Combo Tuns & Barbă",
      svc_combo_desc: "Experiență completă de îngrijire — tuns și aranjarea bărbii.",
      svc_kids_title: "Tuns Copii",
      svc_kids_desc: "Tunsori la modă pentru micii domni (sub 12 ani).",
      svc_senior_title: "Tuns Seniori",
      svc_senior_desc: "Tunsoare profesională pentru domnii cu vârsta de 65 de ani și peste.",
      svc_premium_title: "Pachet Premium de Îngrijire",
      svc_premium_desc: "Tuns, aranjarea bărbii, bărbierit cu prosop cald, spălat și styling.",

      gallery_heading: "Galerie",
      gallery_photo_1: "Fotografie din galerie 1",
      gallery_photo_2: "Fotografie din galerie 2",
      gallery_photo_3: "Fotografie din galerie 3",
      gallery_photo_4: "Fotografie din galerie 4",
      gallery_photo_5: "Fotografie din galerie 5",
      gallery_photo_6: "Fotografie din galerie 6",
      gallery_photo_7: "Fotografie din galerie 7",
      gallery_photo_8: "Fotografie din galerie 8",
      gallery_photo_9: "Fotografie din galerie 9",
      gallery_photo_10: "Fotografie din galerie 10",
      gallery_photo_11: "Fotografie din galerie 11",
      gallery_photo_12: "Fotografie din galerie 12",
      gallery_photo_13: "Fotografie din galerie 13",
      gallery_photo_14: "Fotografie din galerie 14",
      gallery_photo_15: "Fotografie din galerie 15",
      gallery_photo_16: "Fotografie din galerie 16",

      testimonials_heading: "Ce Spun Clienții",
      testimonials_rating: "5.0 (1250 recenzii)",
      testimonials_aria: "Testimoniale ale clienților, trage pentru a răsfoi",
      testimonial_1: "“Cel mai reușit fade pe care l-am avut vreodată — măiestrie pură.”",
      testimonial_2: "“Am ieșit simțindu-mă un om complet nou.”",
      testimonial_3: "“Cea mai bună frizerie din oraș, fără discuție.”",
      testimonial_4: "“Constant, precis și niciodată grăbit. La fiecare vizită.”",
      testimonial_5: "“Doar bărbieritul cu prosop cald merită drumul până aici.”",
      testimonial_6: "“Mi-am găsit bărbierul pe viață. Cereți-l pe Oliver.”",

      barber_heading: "Cunoaște-l pe Bărbier",
      barber_eyebrow: "Fondator & Maestru Bărbier",
      barber_bio: "Cincisprezece ani petrecuți la scaunul de bărbier l-au învățat pe Oliver un singur lucru: o tunsoare reușită înseamnă în egală măsură precizie și instinct. Format în tehnicile clasice de bărbierit și pasionat de fade-urile moderne, a fondat Ace Barbers pornind de la o idee simplă — un singur bărbier, un singur client, atenție deplină, de fiecare dată.",
      barber_signature_label: "Stil Semnătură",
      barber_signature_text: "Fade-uri precise, tunsori texturate și finisaje cu prosop cald — gândite să se miște odată cu tine, nu doar să arate bine în oglindă.",
      barber_photo_alt: "Portret al lui Oliver Hayes, fondator și maestru bărbier",

      numbers_heading: "Cifrele Noastre",
      numbers_experience: "Ani de experiență",
      numbers_clients: "Clienți mulțumiți",
      numbers_rating: "Evaluare clienți",

      booking_heading: "Programează-te Acum",
      booking_lede: "Alege un serviciu, o oră potrivită, iar noi confirmăm.",
      master_preview_alt: "Oliver Hayes, maestru bărbier",
      field_service: "Serviciu",
      field_date: "Data preferată",
      field_name: "Numele tău",
      field_phone: "Număr de telefon",
      name_placeholder: "Andrei Popescu",
      opt_classic: "Tuns Clasic — 35 RON",
      opt_fade: "Skin Fade — 40 RON",
      opt_beard: "Aranjare & Conturare Barbă — 25 RON",
      opt_shave: "Bărbierit cu Prosop Cald — 30 RON",
      opt_combo: "Combo Tuns & Barbă — 55 RON",
      opt_kids: "Tuns Copii — 25 RON",
      opt_senior: "Tuns Seniori — 25 RON",
      opt_premium: "Pachet Premium de Îngrijire — 75 RON",
      booking_submit: "Confirmă programarea",
      booking_reset: "Începe din nou",
      booking_success: "Mulțumim, {name} — îți confirmăm programarea în cel mai scurt timp.",
      booking_success_generic: "Mulțumim — îți confirmăm programarea în cel mai scurt timp.",

      location_eyebrow: "Vizitează-ne",
      location_hours: "Lun–Vin 9:00–20:30 · Sâm 10:00–18:30 · Dum Închis",
      location_cta: "Vezi Traseul",
      map_title: "Hartă cu locația Ace Barbers",

      footer_copy: "La Ace Barbers, fiecare programare este construită în jurul <strong>preciziei, măiestriei și stilului personal.</strong> Bărbierii noștri experimentați îmbină tehnicile clasice cu tendințele moderne pentru tunsori impecabile, îngrijire expertă a bărbii și o <strong>experiență relaxantă, într-o atmosferă primitoare.</strong>",
      footer_hours_title: "Program de Funcționare:",
      footer_hours_1: "Luni – Vineri: 9:00 – 20:30",
      footer_hours_2: "Sâmbătă: 10:00 – 18:30",
      footer_hours_3: "Duminică: Închis",
      footer_privacy: "Politica de confidențialitate",
      footer_terms: "Termeni & condiții",

      back_to_top: "Înapoi sus",
    },

    en: {
      meta_title: "Ace Barbers — Where Style Meets Craft",
      meta_description: "Ace Barbers is a premium barbershop offering precision haircuts, beard grooming, and hot towel shaves in a relaxed, welcoming atmosphere.",

      skip_link: "Skip to content",
      brand_home_alt: "Ace Barbers home",
      lang_toggle_label: "Language",
      nav_toggle_alt: "Toggle menu",

      nav_booking: "Book appointment",
      nav_services: "Services",
      nav_gallery: "Gallery",
      nav_barber: "The Barber",
      nav_contact: "Contacts",

      hero_media_alt: "Barber's hands holding scissors and a trimmer, ready to work",
      hero_line1: "Where",
      hero_line2_start: "Style",
      hero_line2_accent: "Meets Craft",
      hero_cta: "Book appointment",

      services_heading: "Our services",
      price_label: "From",
      svc_classic_title: "Classic Haircut",
      svc_classic_desc: "Precision cut tailored to your style and face shape.",
      svc_fade_title: "Skin Fade",
      svc_fade_desc: "Clean fade with seamless blending and sharp detailing.",
      svc_beard_title: "Beard Trim & Shape",
      svc_beard_desc: "Expert beard sculpting, lining, and finishing.",
      svc_shave_title: "Hot Towel Shave",
      svc_shave_desc: "Traditional straight razor shave with hot towel treatment.",
      svc_combo_title: "Haircut & Beard Combo",
      svc_combo_desc: "Complete grooming experience with haircut and beard styling.",
      svc_kids_title: "Kids Haircut",
      svc_kids_desc: "Stylish cuts for young gentlemen (under 12).",
      svc_senior_title: "Senior Haircut",
      svc_senior_desc: "Professional haircut for gentlemen aged 65+.",
      svc_premium_title: "Premium Grooming Package",
      svc_premium_desc: "Haircut, beard trim, hot towel shave, wash, and styling.",

      gallery_heading: "Gallery",
      gallery_photo_1: "Gallery photo 1",
      gallery_photo_2: "Gallery photo 2",
      gallery_photo_3: "Gallery photo 3",
      gallery_photo_4: "Gallery photo 4",
      gallery_photo_5: "Gallery photo 5",
      gallery_photo_6: "Gallery photo 6",
      gallery_photo_7: "Gallery photo 7",
      gallery_photo_8: "Gallery photo 8",
      gallery_photo_9: "Gallery photo 9",
      gallery_photo_10: "Gallery photo 10",
      gallery_photo_11: "Gallery photo 11",
      gallery_photo_12: "Gallery photo 12",
      gallery_photo_13: "Gallery photo 13",
      gallery_photo_14: "Gallery photo 14",
      gallery_photo_15: "Gallery photo 15",
      gallery_photo_16: "Gallery photo 16",

      testimonials_heading: "What They Say",
      testimonials_rating: "5.0 (1250 reviews)",
      testimonials_aria: "Client testimonials, drag to browse",
      testimonial_1: "“Sharpest fade I’ve ever had — pure craft.”",
      testimonial_2: "“Walked out feeling like a brand new man.”",
      testimonial_3: "“Best barbershop in town, hands down.”",
      testimonial_4: "“Consistent, precise, and never rushed. Every visit.”",
      testimonial_5: "“The hot towel shave alone is worth the trip.”",
      testimonial_6: "“Found my barber for life. Ask for Oliver.”",

      barber_heading: "Meet the Barber",
      barber_eyebrow: "Founder & Master Barber",
      barber_bio: "Fifteen years behind the chair taught Oliver one thing: a great cut is equal parts precision and instinct. Trained in classic barbering and built for modern fades, he founded Ace Barbers on a simple idea — one barber, one client, full attention, every time.",
      barber_signature_label: "Signature Style",
      barber_signature_text: "Sharp fades, textured crops, and hot towel finishes — built to move with you, not just look good in the mirror.",
      barber_photo_alt: "Portrait of Oliver Hayes, founder and master barber",

      numbers_heading: "The Numbers",
      numbers_experience: "Years of experience",
      numbers_clients: "Happy clients",
      numbers_rating: "Client rating",

      booking_heading: "Book Your Next Cut",
      booking_lede: "Choose a service, pick a time, and we'll confirm.",
      master_preview_alt: "Oliver Hayes, master barber",
      field_service: "Service",
      field_date: "Preferred date",
      field_name: "Your name",
      field_phone: "Phone number",
      name_placeholder: "John Smith",
      opt_classic: "Classic Haircut — 35 RON",
      opt_fade: "Skin Fade — 40 RON",
      opt_beard: "Beard Trim & Shape — 25 RON",
      opt_shave: "Hot Towel Shave — 30 RON",
      opt_combo: "Haircut & Beard Combo — 55 RON",
      opt_kids: "Kids Haircut — 25 RON",
      opt_senior: "Senior Haircut — 25 RON",
      opt_premium: "Premium Grooming Package — 75 RON",
      booking_submit: "Confirm appointment",
      booking_reset: "Start over",
      booking_success: "Thanks, {name} — we'll confirm your appointment shortly.",
      booking_success_generic: "Thanks — we'll confirm your appointment shortly.",

      location_eyebrow: "Visit Us",
      location_hours: "Mon–Fri 9am–8.30pm · Sat 10am–6.30pm · Sun Closed",
      location_cta: "Get Directions",
      map_title: "Map showing the Ace Barbers location",

      footer_copy: "At Ace Barbers, every appointment is built around <strong>precision, craftsmanship, and personal style.</strong> Our experienced barbers combine classic techniques with modern trends to deliver sharp haircuts, expert beard grooming, and a <strong>relaxed experience in a welcoming atmosphere.</strong>",
      footer_hours_title: "Opening Hours:",
      footer_hours_1: "Mon to Fri: 9.00am – 8.30pm",
      footer_hours_2: "Sat: 10.00am – 6.30pm",
      footer_hours_3: "Sun: Closed",
      footer_privacy: "Privacy policy",
      footer_terms: "Terms & conditions",

      back_to_top: "Back to top",
    },
  };

  const ATTR_MAP = [
    ["data-i18n-placeholder", "placeholder"],
    ["data-i18n-aria-label", "aria-label"],
    ["data-i18n-alt", "alt"],
    ["data-i18n-title", "title"],
    ["data-i18n-content", "content"],
  ];

  let currentLang = DEFAULT_LANG;
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "en" || stored === "ro") currentLang = stored;
  } catch (e) {
    /* localStorage unavailable (private mode, etc.) — fall back to default */
  }

  function applyLanguage(lang) {
    const strings = dict[lang];
    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (strings[key] !== undefined) el.textContent = strings[key];
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (strings[key] !== undefined) el.innerHTML = strings[key];
    });

    ATTR_MAP.forEach(([dataAttr, targetAttr]) => {
      document.querySelectorAll(`[${dataAttr}]`).forEach((el) => {
        const key = el.getAttribute(dataAttr);
        if (strings[key] !== undefined) el.setAttribute(targetAttr, strings[key]);
      });
    });

    document.querySelectorAll(".lang-toggle").forEach((toggle) => {
      toggle.setAttribute("data-active", lang);
      toggle.querySelectorAll(".lang-toggle__btn").forEach((btn) => {
        btn.setAttribute("aria-pressed", String(btn.dataset.lang === lang));
      });
    });
  }

  function setLanguage(lang) {
    if ((lang !== "ro" && lang !== "en") || lang === currentLang) return;
    currentLang = lang;
    applyLanguage(lang);
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      /* ignore persistence failures */
    }
  }

  applyLanguage(currentLang);

  document.querySelectorAll(".lang-toggle__btn").forEach((btn) => {
    btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
  });

  window.i18n = {
    t: (key) => dict[currentLang][key],
    getLang: () => currentLang,
    setLanguage,
  };
})();
