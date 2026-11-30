/* ==========================================================
   KN CONSTRUCTION / U KANNAN  -  SITE SETTINGS
   Edit this file to change contact details, photos, projects,
   gallery images and videos. No other file needs editing.
   ========================================================== */
window.KN_CONFIG = {
  whatsapp: "918825590826",                       // digits only, with country code
  instagram: "https://www.instagram.com/kn_construction__",
  phone: "+91 88255 90826",
  phoneLink: "+918825590826",
  email: "ajaykanna005@gmail.com",
  location: "Illayangudi, Tamil Nadu 630702, India",
  resume: "",                                      // e.g. "assets/u-kannan-profile.pdf"
  companySite: "",                                 // e.g. "https://example.com"
  logo: "images/kn-logo.webp",
  profilePhoto: "images/founder-portrait.webp",                                // e.g. "images/u-kannan.jpg"

  heroImage: "images/house-green.webp",           // big picture on the home page (used when profilePhoto is empty)

  /* cat must be one of: Architecture | Engineering | Construction | Design
     status must be one of: concept | ongo | done
     gallery = extra pictures shown inside the project pop-up                */
  projects: [
    { name: "Modern Residence 01",        cat: "Architecture", type: "Residential",          status: "concept", place: "[LOCATION]",  image: "images/house-green.webp",    gallery: ["images/house-green.webp", "images/house-gate.webp"], video: "" },
    { name: "Shop + Residence 02",        cat: "Design",       type: "Commercial + Home",    status: "concept", place: "Illayangudi", image: "images/house-red-two.webp",  gallery: ["images/house-red-two.webp", "images/house-red-shop.webp"], video: "" },
    { name: "Corner Residence 03",        cat: "Design",       type: "Building Design",      status: "concept", place: "[LOCATION]",  image: "images/house-corner.webp",   gallery: ["images/house-corner.webp"], video: "" },
    { name: "Design to Site 04",          cat: "Construction", type: "Residential",          status: "ongo",    place: "[LOCATION]",  image: "images/pair1-site.webp",     gallery: ["images/pair1-design.webp", "images/pair1-site.webp"], video: "" },
    { name: "Design to Site 05",          cat: "Construction", type: "Commercial + Home",    status: "ongo",    place: "[LOCATION]",  image: "images/pair2-site.webp",     gallery: ["images/pair2-design.webp", "images/pair2-site.webp"], video: "" },
    { name: "Residential Design 06",      cat: "Architecture", type: "Architectural Design", status: "concept", place: "[LOCATION]",  image: "images/house-front.webp",    gallery: ["images/house-front.webp", "images/house-pink.webp", "images/house-cream.webp", "images/house-pink-view.webp"], video: "" },
    { name: "Compact Residence 07",       cat: "Design",       type: "Residential",          status: "concept", place: "[LOCATION]",  image: "images/house-modern.webp",   gallery: ["images/house-modern.webp"], video: "" },
    { name: "Two-Floor Residence 08",     cat: "Architecture", type: "Residential",          status: "concept", place: "[LOCATION]",  image: "images/house-bamboo.webp",   gallery: ["images/house-bamboo.webp", "images/floor-543.webp"], video: "" }
  ],

  /* Architecture page: 5 cards in this order - Concepts, Building Design, 2D/3D, Interior/Exterior, Planning & Layout */
  architecture: [
    { src: "images/house-pink.webp",   alt: "Architectural concept - pink house design" },
    { src: "images/house-green.webp",  alt: "Building design - three floor house" },
    { src: "images/house-corner.webp", alt: "3D visualization - corner house" },
    { src: "images/house-cream.webp",  alt: "Exterior concept - stone pillar house" },
    { src: "images/floor-543.webp",   alt: "Planning and layout - 2D furnished floor plan, 543 sq ft" }
  ],

  /* Construction page cards. en / ta = title shown in each language ("" src = placeholder) */
  construction: [
    { src: "images/pair1-site.webp",       alt: "Ongoing construction with scaffolding", en: "Ongoing construction",             ta: "நடைபெறும் கட்டுமானம்" },
    { src: "images/pair2-site.webp",       alt: "Building frame and brick walls",        en: "Building frame and brick walls",   ta: "கட்டடச் சட்டமும் செங்கல் சுவர்களும்" },
    { src: "images/site-column.webp",      alt: "Column footing with steel bars",        en: "Column footing with steel bars",   ta: "இரும்புக் கம்பிகளுடன் தூண் அடித்தளம்" },
    { src: "images/site-foundation.webp",  alt: "Foundation wall and site work",         en: "Foundation wall and site work",    ta: "அடித்தளச் சுவரும் களப்பணியும்" },
    { src: "images/site-brick.webp",       alt: "Brick wall work on site",               en: "Brick wall work",                  ta: "செங்கல் சுவர் கட்டுமானம்" },
    { src: "images/site-floor.webp",       alt: "Floor filling inside the building",     en: "Floor filling and levelling",      ta: "தரை நிரப்புதலும் சமப்படுத்துதலும்" },
    { src: "images/site-slab.webp",        alt: "Roof slab being cured with water",      en: "Roof slab curing",                 ta: "மேற்கூரைத் தளத்திற்கு நீர் பாய்ச்சுதல்" }
  ],

  /* cat: gc1 Architecture | gc2 Engineering | gc3 Construction | gc4 Projects | gc5 Site Work | gc6 Designs | gc7 Floor Plans */
  gallery: [
    { cat: "gc1", src: "images/house-green.webp",    label: "Modern residence with glass balcony" },
    { cat: "gc6", src: "images/house-pink.webp",     label: "Pink house with stone pillar" },
    { cat: "gc6", src: "images/house-cream.webp",    label: "Cream house with stone pillar" },
    { cat: "gc1", src: "images/house-corner.webp",   label: "Corner house, 3D view" },
    { cat: "gc4", src: "images/house-red-shop.webp", label: "Red house with ground floor shops" },
    { cat: "gc6", src: "images/house-front.webp",    label: "Cream house with wooden door" },
    { cat: "gc4", src: "images/house-red-two.webp",  label: "Red house, Illayangudi" },
    { cat: "gc1", src: "images/house-gate.webp",     label: "House with modern gate" },
    { cat: "gc6", src: "images/pair1-design.webp",   label: "3D design, house 04" },
    { cat: "gc3", src: "images/pair1-site.webp",     label: "House 04 under construction" },
    { cat: "gc6", src: "images/pair2-design.webp",   label: "3D design, house 05" },
    { cat: "gc5", src: "images/pair2-site.webp",     label: "House 05 on site" },
    { cat: "gc6", src: "images/house-modern.webp",   label: "Modern house with wooden panel" },
    { cat: "gc1", src: "images/house-bamboo.webp",   label: "Two-floor house with bamboo garden" },
    { cat: "gc6", src: "images/house-pink-view.webp",label: "Pink house, side view" },
    { cat: "gc7", src: "images/floor-543.webp",      label: "2D furnished floor plan, 543 sq ft" },
    { cat: "gc7", src: "images/floor-1203.webp",     label: "2D furnished floor plan, 1203 sq ft" },
    { cat: "gc5", src: "images/site-column.webp",    label: "Column footing with steel bars" },
    { cat: "gc5", src: "images/site-foundation.webp",label: "Foundation wall and site work" },
    { cat: "gc3", src: "images/site-brick.webp",     label: "Brick wall work" },
    { cat: "gc3", src: "images/site-floor.webp",     label: "Floor filling and levelling" },
    { cat: "gc5", src: "images/site-slab.webp",      label: "Roof slab curing" }
  ],

  /* src: "videos/walkthrough.mp4"  or a YouTube link "https://www.youtube.com/watch?v=XXXX" */
  videos: [
    { cat: "v1", src: "", poster: "", label: "ARCH_VIDEO_01" },
    { cat: "v2", src: "", poster: "", label: "CONSTRUCTION_VIDEO_01" },
    { cat: "v3", src: "", poster: "", label: "PROJECT_VIDEO_01" }
  ],

  /* 3D design -> real site photo sliders on the Construction page */
  beforeAfter: [
    { before: "images/pair1-design.webp", after: "images/pair1-site.webp", alt: "House 04: 3D design and site photo" },
    { before: "images/pair2-design.webp", after: "images/pair2-site.webp", alt: "House 05: 3D design and site photo" }
  ]
};
