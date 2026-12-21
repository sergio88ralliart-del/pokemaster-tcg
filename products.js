/**
 * Pokemaster-TCG — Sample Inventory Catalog
 *
 * How to add your real Pokémon TCG products:
 * 1. Save your card photos inside /assets/ (front & back photos recommended).
 * 2. Update the entries below with the real card name, set, card #, grade/condition,
 *    certification # (for PSA/CGC/BGS slabs), USD price, and stock count.
 * 3. Set `isOneOfOne: true` for unique singles or graded slabs so buyers can only add 1.
 */

window.STORE_CONFIG = {
  brandName: "Pokemaster-",
  brandSuffix: "TCG",
  location: "San Diego, CA",
  supportEmail: "supporttcg@pokemaster-tcg.com",
  web3formsKey: "0420debe-6104-44c8-a05b-54c810211f85",
  freeShippingThreshold: 150,
  flatShippingRate: 5.95,
  currency: "USD"
};

window.PRODUCTS = [
  {
    id: "slab-ignis-dragon-10",
    category: "slabs",
    featured: true,
    isOneOfOne: true,
    stock: 1,
    price: 385.00,
    compareAtPrice: 420.00,
    image: "assets/slab_dragon.jpg",
    badge: { en: "Chase Slab", es: "Carta Estrella" },
    title: {
      en: "Ignis Dragon — Full Art Secret",
      es: "Ignis Dragon — Full Art Secreta"
    },
    subtitle: {
      en: "PSA/Vault Sample Slab • 10 GEM MT",
      es: "Slab de Muestra • 10 GEM MT"
    },
    set: "Obsidian Flames (Demo Set)",
    cardNumber: "#215/197",
    language: { en: "English", es: "Inglés" },
    grade: "10 GEM MT",
    condition: { en: "Graded — Gem Mint 10", es: "Graduada — Gem Mint 10" },
    certNumber: "89421055",
    finish: { en: "Prismatic Holofoil", es: "Holográfica Prismática" },
    description: {
      en: "Flagship full-art graded slab encased in a crystal-clear archival acrylic holder. Inspected for crisp edges, sharp corners, and clean acrylic surface. Ships sleeved in a graded card bag inside a rigid box.",
      es: "Carta estrella graduada y encapsulada en acrílico protector de archivo. Revisada en bordes, esquinas y superficie. Se envía en funda para slab dentro de caja rígida."
    }
  },
  {
    id: "slab-lightning-fox-10",
    category: "slabs",
    featured: true,
    isOneOfOne: true,
    stock: 1,
    price: 215.00,
    compareAtPrice: null,
    image: "assets/slab_lightning.jpg",
    badge: { en: "10 GEM MT", es: "10 GEM MT" },
    title: {
      en: "Lightning Fox — Holo Edition",
      es: "Lightning Fox — Edición Holo"
    },
    subtitle: {
      en: "Graded Slab • 10 GEM MT",
      es: "Slab Graduado • 10 GEM MT"
    },
    set: "Volt Surge (Demo Set)",
    cardNumber: "#188/165",
    language: { en: "English", es: "Inglés" },
    grade: "10 GEM MT",
    condition: { en: "Graded — Gem Mint 10", es: "Graduada — Gem Mint 10" },
    certNumber: "77201944",
    finish: { en: "Electric Foil", es: "Foil Eléctrico" },
    description: {
      en: "High-demand electric holo slab featuring vibrant cyan and gold foil shine. Strong centering and zero whitening. Ready for your display case or long-term PC vault.",
      es: "Slab holográfico eléctrico de alta demanda con brillo cian y dorado. Excelente centrado y cero blanqueo en bordes. Lista para exhibición o colección personal."
    }
  },
  {
    id: "slab-moon-wolf-95",
    category: "slabs",
    featured: true,
    isOneOfOne: true,
    stock: 1,
    price: 165.00,
    compareAtPrice: 185.00,
    image: "assets/slab_lunar.jpg",
    badge: { en: "9.5 MINT+", es: "9.5 MINT+" },
    title: {
      en: "Wolf of the Midnight Moon",
      es: "Lobo de la Luna de Medianoche"
    },
    subtitle: {
      en: "Graded Slab • 9.5 MINT+",
      es: "Slab Graduado • 9.5 MINT+"
    },
    set: "Evolving Night (Demo Set)",
    cardNumber: "#212/203",
    language: { en: "Japanese", es: "Japonés" },
    grade: "9.5 MINT+",
    condition: { en: "Graded — Mint+ 9.5", es: "Graduada — Mint+ 9.5" },
    certNumber: "65190823",
    finish: { en: "Textured Alt Art Foil", es: "Alt Art Texturizada" },
    description: {
      en: "Stunning midnight full-art illustration with deep violet and gold textured foil. Housed in a sleek black-and-gold archival label slab. Guaranteed 100% authentic.",
      es: "Impresionante ilustración full-art nocturna con foil texturizado violeta y dorado. En encapsulado negro y dorado de archivo. 100% autenticidad garantizada."
    }
  },
  {
    id: "raw-cosmic-phoenix-nm",
    category: "raw",
    featured: false,
    isOneOfOne: true,
    stock: 1,
    price: 68.00,
    compareAtPrice: null,
    image: "assets/raw_phoenix.jpg",
    badge: { en: "Near Mint", es: "Near Mint" },
    title: {
      en: "Cosmic Phoenix — Alt Art Single",
      es: "Cosmic Phoenix — Carta Suelta Alt Art"
    },
    subtitle: {
      en: "Raw Single • Pack-Fresh NM/M",
      es: "Carta Suelta • Recién Abierta NM/M"
    },
    set: "Prism Legends (Demo Set)",
    cardNumber: "#142/132",
    language: { en: "English", es: "Inglés" },
    grade: "RAW NM/M",
    condition: { en: "Raw — Near Mint / Mint", es: "Suelta — Near Mint / Mint" },
    certNumber: null,
    finish: { en: "Emerald Prism Holo", es: "Holo Prisma Esmeralda" },
    description: {
      en: "Pack-fresh ungraded single immediately placed into a penny sleeve and rigid top loader. Ideal grading candidate with clean surface and crisp corners. Ships protected between ding defenders.",
      es: "Carta suelta recién salida del sobre, guardada al instante en penny sleeve y top loader rígido. Excelente candidata para graduar. Se envía protegida entre refuerzos rígidos."
    }
  },
  {
    id: "sealed-booster-box-v1",
    category: "sealed",
    featured: true,
    isOneOfOne: false,
    stock: 6,
    price: 149.99,
    compareAtPrice: 169.99,
    image: "assets/sealed_box.jpg",
    badge: { en: "Factory Sealed", es: "Sellada de Fábrica" },
    title: {
      en: "Prism Crown Booster Box (36 Packs)",
      es: "Booster Box Prism Crown (36 Sobres)"
    },
    subtitle: {
      en: "Factory Sealed • Unweighed",
      es: "Sellada de Fábrica • Sin Pesar"
    },
    set: "Prism Crown Series (Demo)",
    cardNumber: "BOX-36PK",
    language: { en: "English", es: "Inglés" },
    grade: "SEALED",
    condition: { en: "Factory Sealed Shrink-Wrap", es: "Sellado Original de Fábrica" },
    certNumber: null,
    finish: { en: "36 Booster Packs", es: "36 Sobres Sellados" },
    description: {
      en: "Authentic factory-sealed booster display box containing 36 unopened packs. Sourced directly from authorized US distributors and carefully bubble-wrapped before shipping in a sturdy double-walled box.",
      es: "Booster box original sellada de fábrica con 36 sobres sin abrir. Obtenida de distribuidores autorizados en EE. UU. y protegida con plástico de burbujas dentro de caja resistente."
    }
  },
  {
    id: "bundle-vault-elite-box",
    category: "bundles",
    featured: false,
    isOneOfOne: false,
    stock: 4,
    price: 199.00,
    compareAtPrice: 235.00,
    image: "assets/vault_bundle.jpg",
    badge: { en: "Limited Drop", es: "Edición Limitada" },
    title: {
      en: "Pokemaster Collector Vault Box",
      es: "Caja Coleccionista Pokemaster Vault"
    },
    subtitle: {
      en: "4 Acrylic Cases + Sealed Gold Packs",
      es: "4 Estuches Acrílicos + Sobres Dorados"
    },
    set: "Curated Vault Drop #04",
    cardNumber: "VAULT-04",
    language: { en: "EN / JP Mix", es: "Mixto EN / JP" },
    grade: "CURATED",
    condition: { en: "Sealed Collector Set", es: "Set de Colección Sellado" },
    certNumber: null,
    finish: { en: "Magnetic Vault Case", es: "Estuche Magnético Vault" },
    description: {
      en: "Our signature collector bundle housed in a matte black & gold magnetic storage box. Includes 4 protective magnetic acrylic cases, curated vintage/modern packs, and a guaranteed holographic hit.",
      es: "Nuestro paquete estrella en caja magnética negra mate con detalles dorados. Incluye 4 estuches acrílicos protectores, sobres modernos/vintage seleccionados y un hit holográfico garantizado."
    }
  }
];
