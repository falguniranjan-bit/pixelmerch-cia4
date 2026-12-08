const records = [
  [
    "tee",
    "PM-TEE-001",
    "Essential Tee",
    "Apparel",
    1999,
    800,
    ["Black", "White", "Indigo"],
    "A soft, minimalist everyday T-shirt for lectures, late starts and everything after.",
    "Cotton jersey • Regular fit",
  ],
  [
    "hoodie",
    "PM-HOOD-002",
    "Comfort Hoodie",
    "Apparel",
    4999,
    2500,
    ["Charcoal", "Black", "Indigo"],
    "An easy layer with a roomy hood and a soft interior for your everyday rotation.",
    "Cotton-blend fleece • Kangaroo pocket",
  ],
  [
    "bottle",
    "PM-BOTTLE-003",
    "Hydro Bottle",
    "Drinkware",
    1699,
    700,
    ["Black", "White", "Teal"],
    "A reusable bottle that travels from your desk to your next class.",
    "Stainless steel • 750 ml",
  ],
  [
    "mug",
    "PM-MUG-004",
    "Daily Mug",
    "Drinkware",
    1299,
    500,
    ["White", "Black"],
    "A clean-lined mug with a comfortable handle for your morning ritual.",
    "Ceramic • 350 ml",
  ],
  [
    "cap",
    "PM-CAP-005",
    "Street Cap",
    "Accessories",
    1499,
    600,
    ["Black", "Beige", "Indigo"],
    "An adjustable everyday cap with a curved brim and understated detail.",
    "Cotton twill • Adjustable back strap",
  ],
  [
    "backpack",
    "PM-BAG-006",
    "Urban Backpack",
    "Bags",
    3999,
    2000,
    ["Black", "Grey"],
    "A structured everyday backpack with space for your laptop, notebook and daily kit.",
    "Woven polyester • Up to 15.6-inch laptops",
  ],
  [
    "tote",
    "PM-TOTE-007",
    "Everyday Tote",
    "Bags",
    999,
    400,
    ["Natural", "Black"],
    "A lightweight carryall with long handles and room for your campus essentials.",
    "Cotton canvas • Open top",
  ],
  [
    "notebook",
    "PM-NOTE-008",
    "Focus Notebook",
    "Stationery",
    899,
    350,
    ["Black", "Indigo", "White"],
    "A compact notebook for lecture notes, side projects and first drafts.",
    "A5 • Paper with soft-touch cover",
  ],
];
/** @type {import('./types').Product[]} */
export const products = records.map(
  ([id, sku, title, category, price, cost, colors, description, spec]) => ({
    id,
    sku,
    name: "Pixel " + title,
    title,
    category,
    price,
    cost,
    colors,
    description,
    spec,
    sizes: category === "Apparel" ? ["S", "M", "L", "XL"] : [],
  }),
);
/** @type {import('./types').Bundle[]} */
export const bundles = [
  {
    id: "campus",
    name: "Campus Kit",
    items: ["tee", "bottle", "notebook"],
    price: 3699,
    description:
      "Three study-day staples for your first class through your last deadline.",
  },
  {
    id: "work",
    name: "Work Essentials",
    items: ["backpack", "mug", "notebook"],
    price: 4999,
    description: "A practical desk-to-commute set for days at the office.",
  },
  {
    id: "weekend",
    name: "Weekend Kit",
    items: ["hoodie", "cap"],
    price: 5499,
    description:
      "An off-duty pairing for slow mornings and unplanned afternoons.",
  },
];
export const product = (id) => products.find((p) => p.id === id);
export const item = (id) => product(id) || bundles.find((b) => b.id === id);
export const categories = [
  "Apparel",
  "Drinkware",
  "Accessories",
  "Bags",
  "Stationery",
  "Campus essentials",
  "Work essentials",
];
export const lifestyles = [
  { name: "Campus", category: "Campus essentials", image: "notebook", description: "From first class to last deadline" },
  { name: "Work", category: "Work essentials", image: "backpack", description: "From the commute to the desk" },
  { name: "Everyday", category: "Everyday essentials", image: "bottle", description: "For wherever the day goes" },
];
export const imagePath = (id) => "./images/" + id + ".webp";
export const money = (cents) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(
    cents / 100,
  );
export const individualTotal = (b) =>
  b.items.reduce((s, id) => s + product(id).price, 0);
export const disclaimer =
  "PixelMerch is an independent academic prototype developed for educational purposes as part of an MBA Business Analytics assignment. It is not affiliated with, endorsed by, or operated by Google or Google Merchandise Store. Products, promotional offers and checkout transactions are for demonstration purposes only. No real payments are accepted.";
export function filterProducts({
  query = "",
  category = "",
  max = 5000,
  sort = "Featured",
} = {}) {
  const list = products.filter(
    (p) =>
      (p.name + " " + p.category)
        .toLowerCase()
        .includes(query.trim().toLowerCase()) &&
      p.price <= max &&
      (!category ||
        p.category === category ||
        (category === "Campus essentials" &&
          ["tee", "bottle", "notebook", "tote"].includes(p.id)) ||
        (category === "Work essentials" &&
          ["backpack", "mug", "notebook"].includes(p.id)) ||
        (category === "Everyday essentials" && ["bottle", "tee", "tote", "cap", "hoodie"].includes(p.id))),
  );
  if (sort === "Price: low to high") list.sort((a, b) => a.price - b.price);
  if (sort === "Price: high to low") list.sort((a, b) => b.price - a.price);
  if (sort === "Product name")
    list.sort((a, b) => a.name.localeCompare(b.name));
  if (sort === "New arrivals") list.reverse();
  return list;
}
