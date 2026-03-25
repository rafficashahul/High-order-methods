const products = [
  { name: "Smartphone", price: 800, category: "electronics" },
  { name: "Headphones", price: 150, category: "electronics" },
  { name: "Coffee Maker", price: 100, category: "home appliances" },
  { name: "Blender", price: 250, category: "home appliances" },
  { name: "Laptop", price: 1200, category: "electronics" },
  { name: "T-shirt", price: 50, category: "clothing" },
  { name: "Sneakers", price: 300, category: "clothing" },
];

//Bruk en array metode for å hente ut kun produkter som koster mindre enn 200.
const productsUnder200 = products.filter((product) => product.price < 200);
console.log("productsUnder200:", productsUnder200);

// Bruk en array metode for å hente kun produktnavnene for rask oversikt.
const productNames = products.map((product) => product.name);
console.log("Product names:", productNames);

// Bruk en eller flere array metoder for å hente ut alle produkt navnene innendfor kategori "electronics".

const electronics = products
  .filter((product) => product.category === "electronics")
  .map((product) => product.name);
console.log("productname in electronics:", electronics);

// Bruk en array metode for å finne ut hvis noen av produktene koster 1000 eller mer. Hint: Du skal ikke liste ut produktene, bare returne true dersom et eller flere produkter koster 1000 eller mer, eller false dersom ingen produkter koster 1000 eller mer.

const productPrice = products.some((product) => product.price >= 1000);
console.log(productPrice);

// Bruk en array metode for å finne den totale kostnaden av alle produktene. Hint: Du skal bare returne et heltall.
const totalCost = products.reduce((acc, product) => acc + product.price, 0);
console.log(totalCost);
