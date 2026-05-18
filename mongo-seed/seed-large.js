
const categories = ["shoes", "clothing", "accessories", "bags"];

const brands = [
  "Veltra", "Marso", "Zalune", "Nord & Co", "Lumen", "Atelier 14", "Kairos",
  "Bloom Street", "Riviera Lab", "Monoform", "Haven", "Stitch & Stone",
  "Cinder", "Northline", "Petit Atlas", "Urban Drift", "Silk & Steel",
  "Marrow", "Fable", "Driftwood", "Capsule 9", "Meridian", "Echo Park",
  "Basalt", "Softline", "Harbor", "Velour", "Tangent", "Solstice",
];

const adjectives = [
  "Classic", "Modern", "Vintage", "Urban", "Sport", "Casual", "Premium",
  "Essential", "Slim", "Bold", "Minimal", "Oversized", "Tailored", "Relaxed",
  "Structured", "Soft", "Crisp", "Matte", "Glossy", "Breathable", "Waterproof",
  "Insulated", "Lightweight", "Heritage", "Limited", "Signature", "Seasonal",
  "Recycled", "Organic", "Merino", "Linen", "Corduroy", "Technical", "Retro",
  "Monochrome", "Two-tone", "Quilted", "Ribbed", "Waxed", "Brushed", "Raw",
];

const materials = [
  "cuir pleine fleur", "toile waxee", "coton bio", "laine merinos",
  "lin europeen", "polyamide recycle", "gore-tex", "velours cotele",
  "denim japonais", "soie sauvage", "cachemire", "nylon ripstop",
  "suède vegetal", "tweed", "jersey peigne", "mesh technique",
];

const vibes = [
  "ideal pour la ville", "parfait entre deux saisons", "coupe intemporelle",
  "details soignes", "confort toute la journee", "finition premium",
  "ligne epuree", "inspiration archive", "edition limitee",
  "pense pour les trajets quotidiens", "allie style et fonction",
];

const names = {
  shoes: ["Sneakers", "Boots", "Loafers", "Sandals", "Oxford", "Derbies", "Chelsea Boots"],
  clothing: ["T-Shirt", "Jacket", "Hoodie", "Jeans", "Shirt", "Trouser", "Blazer"],
  accessories: ["Watch", "Belt", "Cap", "Sunglasses", "Scarf", "Hat", "Gloves"],
  bags: ["Backpack", "Tote", "Clutch", "Duffel", "Messenger", "Wallet", "Handbag"],
};

function pick(arr, seed) {
  return arr[Math.abs(seed) % arr.length];
}

db = db.getSiblingDB("shop");
db.products.drop();

const totalProducts = 1000000;
const batchSize = 10000;
const startTime = Date.now();

print("Starting seed of " + totalProducts + " products...");

for (let i = 0; i < totalProducts / batchSize; i++) {
  const products = [];
  for (let j = 0; j < batchSize; j++) {
    const globalIndex = i * batchSize + j;
    const catIndex = globalIndex % categories.length;
    const category = categories[catIndex];
    const nameList = names[category];

    const s1 = globalIndex * 1103515245 + 12345;
    const s2 = globalIndex * 1103515245 + 23456;
    const s3 = globalIndex * 1103515245 + 34567;

    const brand = pick(brands, s1);
    const adj = pick(adjectives, s2);
    const baseName = pick(nameList, s3);

    products.push({
      name: brand + " — " + adj + " " + baseName + " #" + globalIndex,
      description: "Un(e) " + adj.toLowerCase() + " " + baseName.toLowerCase() + " premium.",
      price: Math.round((9.99 + (globalIndex % 1000) * 0.5) * 100) / 100,
      category,
      stock: globalIndex % 500,
      createdAt: new Date(Date.now() - globalIndex * 60000), // Incremental minutes
    });
  }
  db.products.insertMany(products, { ordered: false });
  if ((i + 1) % 10 === 0) {
    print("Inserted " + (i + 1) * batchSize + " products...");
  }
}

print("Creating indexes...");
db.products.createIndex({ category: 1 });
db.products.createIndex({ createdAt: -1 });
db.products.createIndex({ price: 1 });
db.products.createIndex({ name: 1 });

const duration = (Date.now() - startTime) / 1000;
print("Seed OK - 1,000,000 products inserted in " + duration + "s");
