/* ==========================================================================
   PRODUCTS DATA
   This is the only file you usually need to touch to add, remove, or edit
   products. Copy a block, change the values, give it a new unique "id".

   Fields:
     id          — unique short code, no spaces (used internally)
     name        — product name shown on the card
     category    — "accessories" or "homecare" (controls which filter tab
                   and which category page it shows up under)
     maker       — "home" or "centre" — controls the stamp badge
     price       — number, in rupees
     unit        — small text next to the price, e.g. "per piece"
     desc        — one short sentence about the product
     image       — file name inside the /images folder. Put your photo
                   there with this exact name and it will appear
                   automatically — no code changes needed.
     featured    — true/false, whether it shows on the homepage preview
   ========================================================================== */

const PRODUCTS = [
  {
    id: "bracelet-01",
    name: "Beaded Bracelet",
    category: "accessories",
    maker: "centre",
    price: 150,
    unit: "per piece",
    desc: "Hand-strung beadwork in mixed colourways, made to order.",
    image: "bracelet.jpg",
    featured: true
  },
  {
    id: "necklace-01",
    name: "Beaded Necklace",
    category: "accessories",
    maker: "centre",
    price: 250,
    unit: "per piece",
    desc: "Layered beadwork necklace, finished by hand at the centre.",
    image: "necklace.jpg",
    featured: true
  },
  {
    id: "keychain-01",
    name: "Beaded Keychain",
    category: "accessories",
    maker: "home",
    price: 80,
    unit: "per piece",
    desc: "Compact beaded keychain, made at home and finished to order.",
    image: "keychain.jpg",
    featured: false
  },
  {
    id: "dishwash-01",
    name: "Dishwashing Liquid",
    category: "homecare",
    maker: "home",
    price: 120,
    unit: "500 ml bottle",
    desc: "Grease-cutting dishwashing liquid, mixed and bottled at home.",
    image: "dishwash-liquid.jpg",
    featured: true
  },
  {
    id: "floorcleaner-01",
    name: "Floor & Toilet Cleaner",
    category: "homecare",
    maker: "centre",
    price: 110,
    unit: "500 ml bottle",
    desc: "Disinfectant floor and toilet cleaner, batch-made at the centre.",
    image: "floor-cleaner.jpg",
    featured: true
  },
  {
    id: "handwash-01",
    name: "Liquid Handwash",
    category: "homecare",
    maker: "home",
    price: 90,
    unit: "250 ml bottle",
    desc: "Mild liquid handwash, made in small batches at home.",
    image: "handwash.jpg",
    featured: false
  }
];
