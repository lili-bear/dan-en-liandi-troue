/* =====================================================================
   WEDDING SITE SETTINGS  ✦  edit this file to change almost everything
   ===================================================================== */

window.WEDDING = {

  /* ---------- THE COUPLE ---------- */
  couple: {
    partner1: "Dan",
    partner2: "Liandi",
    joiner:   "&",                    // shown between your names
    monogram: "D & L",                // gothic letters at the top
  },

 /* ---------- EVENTS: CEREMONY & RECEPTION ---------- */
  // Each guest's personal link says which event(s) they are invited to:
  //   &event=ceremony   → only the ceremony
  //   &event=reception  → only the reception
  //   &event=both       → both
  // The invite link maker (invite.html) adds this for you.
  // Date format: "YYYY-MM-DDTHH:MM:00+02:00"  (+02:00 = South African time)
  events: {
    ceremony: {
      label:    "Seremonie",                    // short name on tags & buttons
      title:    "Die Seremonie",                // heading on the details card
      phrase:   "ons troueseremonie",           // used in sentences: "...na ons troueseremonie te nooi"
      date:     "2027-03-21T10:30:00+02:00",
      dateText: "Sondag, 21 Maart 2027",
      timeText: "Die seremonie begin om 10:30",
      note:     "",
    },
    reception: {
      label:    "Onthaal",
      title:    "Die Onthaal",
      phrase:   "ons troue-onthaal",
      date:     "2027-03-21T18:00:00+02:00",    // TODO: reception date & time
      dateText: "TODO: dag, datum",              // TODO
      timeText: "TODO: Die onthaal begin om 18:00", // TODO
      note:     "",                              // TODO (optional)
    },
  },

  // Used in sentences when someone is invited to both
  bothPhrase: "ons troueseremonie én onthaal",

  // What the plain link (without &event=...) shows: "ceremony", "reception" or "both"
  defaultInvite: "both",

  // The line at the top of the site that tells guests what they're invited to.
  // {Jy}/{jy} become "Jy"/"jy" for one seat and "Julle"/"julle" for more. {jou} → "jou"/"julle".
  inviteText: {
    both:      "{Jy} is genooi na ons troueseremonie én ons onthaal.",
    ceremony:  "{Jy} is genooi na ons troueseremonie.",
    reception: "{Jy} is genooi na ons onthaal. Die seremonie self is klein en privaat — ons sien {jou} graag by die onthaal!",
  },

  /* ---------- VENUE ---------- */
  venue: {
    name:    "Koinonia Place",
    address: "7 Westerdale Rd, Durbanville, Cape Town, 7551",
    town:    "Durbanville",
    // Optional: paste a Google Maps share link. If left empty, the address above is used.
    mapsLink: "https://maps.app.goo.gl/xgWxfAxjdD3GSAfw5",
    // Optional: paste a Waze link. Leave "" to hide the Waze button.
    wazeLink: "",
    directionsNote: "Daar is parkering op die terrein. Lorem Ipsum.", // TODO
  },

  /* ---------- DRESS CODE ---------- */
  dressCode: {
    title: "Semi-formeel",   // TODO: e.g. "Gotiese formeel"
    text:  "Vermy asseblief swart en enige pastel of helder kleure, tensy dit rooi is. Ons sal bly wees as jy iets aan die donker kant dra, bv.:",
    // Colour swatches shown under the dress code. Remove a line to hide it.
    swatches: ["#7B0323", "#673147" , "#000080", "#800020", "#175E17"], // Wine Red, Plum, Navy, Burgundy, Forest Green
  },

  /* ---------- RSVP ---------- */
  rsvp: {
    deadlineText: "RSVP asseblief voor 1 Februarie 2027",   // TODO
    // Your WhatsApp number in international format, digits only (no +, no spaces, no leading 0).
    // Example: 082 123 4567  ->  27821234567
    whatsappNumber: "27797536192",     // ← RSVPs are sent here
    askDietary: true,                  // show the dietary needs box
    maxSeatsPerInvite: 3,              // safety cap for personal links
    // Seats when someone opens the plain link (without a personal ?to=... link)
    seatsWithoutPersonalLink: 1,

    // Messages that get pre-filled in WhatsApp. {name} and {seats} are filled in automatically.
    messages: {
      yesOne:  "{name}: Ek kom baie graag na julle troue! 🌹",
      yesMany: "{name}: Ons kom baie graag na julle troue! 🌹 ({seats} kom)",
      noOne:   "{name}: Ongelukkig kan ek nie julle troue bywoon nie. Ek sal in gees saam met julle feesvier. 🖤",
      noMany:  "{name}: Ongelukkig kan ons nie julle troue bywoon nie. Ons sal in gees saam met julle feesvier. 🖤",
      dietaryLine: "Dieetvereistes: {dietary}",
      eventLine:   "Uitnodiging: {event}",   // added to every reply so you know which invite they had
    },
  },

  /* ---------- REGISTRY ---------- */
  registry: {
    url:  "https://www.easyregistry.co.za/Registry/Gifts/danandliandi",
    buttonText: "Bekyk ons geskenklys",
    text: "Julle teenwoordigheid is die grootste geskenk! As julle ons verder wil seën, het ons 'n klein geskenklys om ons te help om ons eerste huis saam te bou.",
  },

  /* ---------- FAITH & WORDS ---------- */
  words: {
    intro: "Before vows are spoken and before the bells toll, we invite you to celebrate the beginning of our forever.",
    // 1983 Afrikaans translation (shortened). Older 1933/53 wording, if you prefer it:
    // "Sit my soos 'n seël op jou hart ... want die liefde is sterk soos die dood."
    scripture: "Hou my soos 'n seël op jou hart, want die liefde is so sterk soos die dood.",
    scriptureRef: "Hooglied 8:6",
    faithLine: "Two hearts, one covenant — bound together by the love of Jesus.",
    footer: "Met liefde, en tot eer van God",
  },

  /* ---------- OUR STORY ---------- */
  // Each item is one paragraph. TODO: replace with your own story.
  story: [
   "Toe ons mekaar in 2019 ontmoet het was die laaste ding wat ek verwag het dat ek 4 jaar later vir Karla en my ma sou laat belowe dat, as iets met my gebeur voor ek my gevoelens aan Dan kon verklaar, hulle dit namens my sal doen. Gelukkig is ek ongeskend en het Dan die hint gevang en self die stap geneem. 😂",
   "En wat 'n wonderlike pad het ons nie gestap van die dag wat Dan my gevra het om sy meisie te wees nie! Ons het so baie by mekaar geleer, ek veral oor myself en oor hoe liefde kan lyk en voel.",
   "Ek is so dankbaar ons het 7 jaar gelede ons liefde-vir-katte-gebasseerde vriendskap aangeknoop het. Nou gaan ek trou met my beste vriend, word ek deel van 'n wonderlike familie, en kan ek nie wag om ons eie familie te begin en die Here elke dag saam vir sy troue liefde en genade te prys nie.",
   "Lorem Ipsum. Dit sal vir ons 'n eer wees om julle daar te hê.",
   "Lorem Ipsum.Lorem Ipsum. Lorem Ipsum."
  ],

  /* ---------- GOOD TO KNOW (questions & answers) ---------- */
  faq: [
    { q: "Mag ek iemand saambring?",
      a: "Ons viering is klein en intiem, so ons kan slegs die gaste verwelkom wie se name op julle uitnodiging staan. Dankie dat julle verstaan. 🤍" },
    { q: "Die seremonie is buite — wat moet ek weet?",
      a: "Ons sal op gras wees, so jou voete sal bly wees as jy blokhakke of plat skoene aantrek. Bring 'n tjalie of baadjie saam vir ingeval dit koel raak." },
    { q: "Mag ek foto's neem?",
      a: "Asseblief! Deel net al die fotos met almal wie teenwoordig is." },
  ],

  /* ---------- PICTURES ---------- */
  // Put your photos in the "images" folder, then type the file names here.
  // Tip: resize photos to about 1600px wide so the site loads fast on phones.
  images: {
    hero:   "hero-picture.jpg",    // big photo at the very top (dark overlay is added)
    couple: "couple-picture.jpg",  // photo next to "Our story"
    gallery: [
      "gallery-1.jpg",
      "gallery-2.jpg",
      "gallery-3.jpg",
      "gallery-4.jpg",
      "gallery-5.jpg",
      "gallery-6.jpg",
    ],
  },

  /* ---------- SECTIONS ON / OFF ---------- */
  show: {
    countdown: true,
    story:     true,
    map:       true,
    gallery:   true,
    registry:  true,
    faq:       false,
    roses:     true,   // floating rose petals in the opening
  },

  /* ---------- THEME (colours & fonts) ---------- */
  // Change a colour here and it changes everywhere on the site.
  theme: {
    ivory:      "#F4EEE1",   // light background
    ivoryDeep:  "#E8DFCC",   // lace / card shade
    black:      "#0E0B0C",   // dark background
    blackSoft:  "#1A1416",   // dark cards
    burgundy:   "#6B1424",   // roses & buttons
    burgundyLt: "#9B2335",   // rose highlights
    forest:     "#1F3A2B",   // leaves & accents
    forestLt:   "#3E6B4F",   // light leaves
    silver:     "#B9BAC0",   // ornaments & lines
    silverLt:   "#E3E3E8",   // shiny highlights
    textDark:   "#231A1C",   // text on ivory
    textLight:  "#EFE8DA",   // text on black
    imageOverlay: "0.35",   // dark overlay on photos: 0 = none, 0.3 = moody, 0.5 = very dark

    fontGothic: "'UnifrakturMaguntia', serif",          // monogram
    fontDisplay: "'Cinzel', serif",                     // headings
    fontScript: "'Pinyon Script', cursive",             // your names
    fontBody:   "'Cormorant Garamond', Georgia, serif", // normal text
  },

  /* Your live website address (fill in after publishing on Netlify).
     Used by the invite link maker. Leave "" to detect it automatically. */
  siteUrl: "https://lili-bear.github.io/dan-en-liandi-troue/",
};
