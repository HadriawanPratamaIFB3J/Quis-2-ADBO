
// ---------- Guitar ----------
class Guitar {
  constructor({
    serialNumber = null,
    price = null,
    builder = null,
    model = null,
    type = null,
    backWood = null,
    topWood = null
  }) {
    this.serialNumber = serialNumber;
    this.price = price;
    this.builder = builder;
    this.model = model;
    this.type = type;
    this.backWood = backWood;
    this.topWood = topWood;
  }

  matches(spec) {
    return Object.keys(spec).every(
      key => spec[key] === null || this[key] === spec[key]
    );
  }
}

// ---------- Inventory ----------
class Inventory {
  constructor() {
    this.guitars = [];
  }

  addGuitar(guitarData) {
    this.guitars.push(new Guitar(guitarData));
  }

  getGuitar(serialNumber) {
    return this.guitars.find(
      guitar => guitar.serialNumber === serialNumber
    ) || null;
  }

  search(searchSpec) {
    return this.guitars.filter(guitar =>
      guitar.matches(searchSpec)
    );
  }
}

// ---------- Main ----------
const inventory = new Inventory();

// Data gitar
inventory.addGuitar({
  serialNumber: "SN001",
  price: 15000000,
  builder: "Fender",
  model: "Stratocaster",
  type: "Electric",
  backWood: "Alder",
  topWood: "Maple"
});

inventory.addGuitar({
  serialNumber: "SN002",
  price: 12000000,
  builder: "Gibson",
  model: "Les Paul",
  type: "Electric",
  backWood: "Mahogany",
  topWood: "Maple"
});

inventory.addGuitar({
  serialNumber: "SN003",
  price: 9000000,
  builder: "Yamaha",
  model: "FG800",
  type: "Acoustic",
  backWood: "Nato",
  topWood: "Spruce"
});

// Spesifikasi pencarian
const searchSpec = {
  builder: "Fender",
  model: "Stratocaster",
  type: "Electric"
};

// Hasil pencarian
const results = inventory.search(searchSpec);

// Output
console.log("Hasil Pencarian Gitar");
console.log("====================");

results.length
  ? results.forEach((guitar, i) => {
      console.log(`Gitar #${i + 1}`);
      console.log(`Serial : ${guitar.serialNumber}`);
      console.log(`Model  : ${guitar.builder} ${guitar.model}`);
      console.log(`Type   : ${guitar.type}`);
      console.log(`Harga  : ${guitar.price}`);
      console.log("--------------------");
    })
  : console.log("Gitar tidak ditemukan");
