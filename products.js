/* ==========================================================================
   SHREEM — Central Product & Store Configuration
   Edit or add items in PRODUCTS below. The website updates automatically.
   Use relative paths without a leading "/" (e.g. "assets/cutouts/...")
   ========================================================================== */

const WHATSAPP_CONFIG = {
  phone: "919059090627",
  displayPhone: "+91 90590 90627",
};

const PRODUCTS = [
  {
    id: "hair-oil",
    name: "SHREEM Herbal Hair Oil",
    shortTitle: "Herbal Hair Oil",
    heroTabLabel: "Hair Oil",
    subtitle: "100% Natural · Small-Batch Infused",
    originalPrice: 300,
    price: 270,
    volume: "100 mL",
    image: "assets/cutouts/hair-oil-v4.png",
    imageAlt: "SHREEM Herbal Hair Oil 100 mL bottle",
    description:
      "Slow-simmered by hand with cold-pressed coconut and sesame oils infused with nine whole herbs, seeds, and blossoms to nourish roots and restore natural softness.",
    ritual:
      "Warm a small amount between your palms, massage gently into the scalp for five minutes, and leave overnight or for two hours before washing.",
    whatsappMessage:
      "Hello SHREEM, I want to order SHREEM Herbal Hair Oil (100 mL - ₹270).",
    ingredients: [
      {
        name: "Coconut Oil",
        role: "Deep-conditioning base that penetrates the hair shaft to reduce dryness.",
      },
      {
        name: "Sesame Oil",
        role: "Traditional nourishing carrier rich in natural lipids for scalp comfort.",
      },
      {
        name: "Mandaram",
        role: "Hibiscus petals traditionally steeped to support strength and natural luster.",
      },
      {
        name: "Amla",
        role: "Indian gooseberry prized for fortifying hair follicles from root to tip.",
      },
      {
        name: "Aloe Vera",
        role: "Soothing botanical extract that balances scalp moisture naturally.",
      },
      {
        name: "Fenugreek Seeds",
        role: "Protein-rich seeds steeped to soften strands and ease tangling.",
      },
      {
        name: "Rosemary",
        role: "Aromatic herb known to invigorate the scalp during massage.",
      },
      {
        name: "Neem Leaves",
        role: "Purifying botanical leaves that help keep the scalp clean and calm.",
      },
      {
        name: "Flaxseeds",
        role: "Omega-dense seeds that impart smooth texture and natural bounce.",
      },
    ],
  },
  {
    id: "joint-pain-oil",
    name: "SHREEM Herbal Joint Pain Relief Oil",
    shortTitle: "Joint Pain Relief Oil",
    heroTabLabel: "Joint Oil",
    subtitle: "Hand-Infused · Targeted Comfort",
    originalPrice: 240,
    price: 198,
    volume: "50 mL",
    image: "assets/cutouts/joint-pain-oil-v4.png",
    imageAlt: "SHREEM Herbal Joint Pain Relief Oil 50 mL bottle",
    description:
      "A warming, fast-absorbing herbal blend of twelve roots, leaves, and essential botanicals crafted in small batches to ease everyday stiffness in knees, shoulders, and back.",
    ritual:
      "Spray or apply directly over the affected joint or muscle area and massage in slow circular strokes until absorbed.",
    whatsappMessage:
      "Hello SHREEM, I want to order SHREEM Herbal Joint Pain Relief Oil (50 mL - ₹198).",
    ingredients: [
      {
        name: "Sesame Oil",
        role: "Classic Ayurvedic warming base designed for deep tissue massage.",
      },
      {
        name: "Almond Oil",
        role: "Lightweight emollient that helps the blend glide smoothly over skin.",
      },
      {
        name: "Coconut Oil",
        role: "Stabilizing natural carrier that aids clean absorption without stickiness.",
      },
      {
        name: "Turmeric",
        role: "Golden rhizome valued in traditional care for soothing stiff joints.",
      },
      {
        name: "Aloe Vera",
        role: "Calming botanical base that keeps massaged skin supple.",
      },
      {
        name: "Ginger",
        role: "Warming root that brings gentle heat to tired muscles and joints.",
      },
      {
        name: "Fenugreek",
        role: "Traditional botanical seed used to comfort overworked limbs.",
      },
      {
        name: "Rosemary",
        role: "Crisp herbal infusion that refreshes fatigued areas.",
      },
      {
        name: "Neem",
        role: "Time-tested purifying leaf supporting balanced topical care.",
      },
      {
        name: "Clove",
        role: "Aromatic bud offering concentrated warmth to targeted areas.",
      },
      {
        name: "Eucalyptus",
        role: "Cooling-yet-penetrating botanical leaf for brisk relief.",
      },
      {
        name: "Peppermint",
        role: "Clean mentholated finish that cools and relaxes surface tension.",
      },
    ],
  },
  {
    id: "two-bottle-combo",
    name: "SHREEM 2-Bottle Wellness Combo",
    shortTitle: "2-Bottle Combo",
    heroTabLabel: "2-Bottle Combo",
    subtitle: "Hair Oil (100 mL) + Joint Pain Relief Oil (50 mL)",
    isCombo: true,
    originalPrice: 540,
    price: 468,
    savingsText: "Save ₹72 · ~13% OFF",
    volume: "100 mL + 50 mL",
    image: "assets/cutouts/hair-oil-v4.png",
    comboImages: [
      "assets/cutouts/hair-oil-v4.png",
      "assets/cutouts/joint-pain-oil-v4.png",
    ],
    imageAlt: "SHREEM 2-Bottle Combo with Herbal Hair Oil and Joint Pain Relief Oil",
    description:
      "Complete daily herbal care pairing our 100% Natural Herbal Hair Oil (100 mL) with our fast-absorbing Herbal Joint Pain Relief Oil (50 mL) at a combined bundle savings.",
    ritual:
      "Use Herbal Hair Oil for nourishing scalp massage and Herbal Joint Pain Relief Oil for targeted daily joint and muscle comfort.",
    whatsappMessage:
      "Hello SHREEM, I want to order SHREEM 2-Bottle Wellness Combo (100 mL + 50 mL - ₹468).",
    ingredients: [
      {
        name: "9 Hair Botanicals",
        role: "Coconut Oil, Sesame Oil, Mandaram, Amla, Aloe Vera, Fenugreek Seeds, Rosemary, Neem Leaves & Flaxseeds.",
      },
      {
        name: "12 Joint Botanicals",
        role: "Sesame Oil, Almond Oil, Coconut Oil, Turmeric, Aloe Vera, Ginger, Fenugreek, Rosemary, Neem, Clove, Eucalyptus & Peppermint.",
      },
    ],
  },
];

const UPCOMING_PRODUCTS = [
  {
    id: "herbal-bath-powder",
    name: "Herbal Snana Choornam",
    category: "Daily Cleansing",
    summary:
      "Sun-dried botanicals, vetiver, and green gram milled in small runs for gentle daily bathing.",
    eta: "In Formulation",
    whatsappMessage:
      'Hello SHREEM, I am interested in the upcoming "Herbal Snana Choornam". Please let me know when it launches.',
  },
  {
    id: "botanical-balm",
    name: "Beeswax & Herb Relief Balm",
    category: "Targeted Care",
    summary:
      "A pocket-sized solid salve built on our joint-care botanicals for travel and desk use.",
    eta: "Small-Batch Testing",
    whatsappMessage:
      'Hello SHREEM, I am interested in the upcoming "Beeswax & Herb Relief Balm". Please let me know when it launches.',
  },
  {
    id: "scalp-tonic",
    name: "Pure Rosemary & Amla Mist",
    category: "Hair Ritual",
    summary:
      "Water-distilled herbal hydrosol crafted for lightweight mid-week scalp refreshment.",
    eta: "Coming Soon",
    whatsappMessage:
      'Hello SHREEM, I am interested in the upcoming "Pure Rosemary & Amla Mist". Please let me know when it launches.',
  },
];
