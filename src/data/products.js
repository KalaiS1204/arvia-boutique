
// ARVIA BOUTIQUE - PRODUCT CATALOGUE

export const products = [
  {
    id: 1,
    name: "Mauve Purple Solid Crush Silk Saree with Sequinned Blouse Piece",
    price: 520,
    category: "Sarees",
    images: [
      "/products/uploaded-photo-11.webp",
      "/products/uploaded-photo-14.webp"
    ]
  },
  {
    id: 2,
    name: "Rangoli Crush Silk Saree (Rust Brown)",
    price: 480,
    category: "Sarees",
    images: [
      "/products/uploaded-photo-04.webp"
    ]
  },
  {
    id: 3,
    name: "Indo Era Women Kurta Palazzo Set",
    price: 500,
    category: "Kurta Sets",
    images: [
  "/products/uploaded-photo-10.webp",
  "/products/uploaded-photo-03.webp"
]
  },
  {
    id: 4,
    name: "Dark Purple Cotton Silk 3-Piece Set",
    price: 450,
    category: "Kurta Sets",
    images: [
      "/products/uploaded-photo-01.webp",
      "/products/uploaded-photo-08.webp"
    ]
  },
  {
    id: 5,
    name: "Women's Black Fabric Tote Bag",
    price: 250,
    category: "Bags & Accessories",
    images: [
      "/products/uploaded-photo-07.webp"
    ]
  },
  {
    id: 6,
    name: "Mustard Embroidered Kurta and Pant Set",
    price: 520,
    category: "Kurta Sets",
    images: [
      "/products/uploaded-photo-02.webp",
      "/products/uploaded-photo-12.webp"
    ]
  },
  {
    id: 7,
    name: "Brown Embroidered Peplum Kurta with Palazzo/Sharara and Dupatta Set",
    price: 1000,
    category: "Kurta Sets",
    images: [
  "/products/uploaded-photo-13.webp",
  "/products/uploaded-photo-09.webp"
    ]
  },
  {
    id: 8,
    name: "Floral Embroidered Co-ord Set (Caramel Brown)",
    price: 550,
    category: "Co-ord Sets",
    images: [
  "/products/uploaded-photo-06.webp",
  "/products/uploaded-photo-05.webp"
]
  },
  {
    id: 9,
    name: "Slate Grey Floral Peplum Short Kurti and Black Palazzo Set",
    price: 430,
    category: "Kurta Sets",
    images: [
  "/products/product-09-1.webp",
  "/products/product-09-2.webp"
]
  },
  {
    id: 10,
    name: "Women's Floral Printed Shirt and Palazzo Cotton Co-ord Set",
    price: 800,
    category: "Co-ord Sets",
   images: [
  "/products/product-10-1.webp",
  "/products/product-10-2.webp"
],
    note: "Pink/Magenta base with multicolour floral prints."
  },
  {
    id: 11,
    name: "Girls Embroidered Kurta and Palazzo Set",
    price: 450,
    category: "Kurta Sets",
    images: [
  "/products/product-11-1.webp",
  "/products/product-11-2.webp"
],
    note: "Cream with multicolour floral thread embroidery."
  },
  {
    id: 12,
    name: "Lavender Chevron-Quilted Sling Bag",
    price: 240,
    category: "Bags & Accessories",
   images: [
  "/products/product-12-1.webp",
  "/products/product-12-2.webp"
]
  },
  {
    id: 13,
    name: "Classic Contrast-Stitch Black and Tan PU Leather Sling Bag",
    price: 250,
    category: "Bags & Accessories",
    images: [
  "/products/product-13-1.webp",
  "/products/product-13-2.webp"
]
  },
  {
    id: 14,
    name: "Olive Green Leheriya Printed Georgette Saree with Blouse",
    price: 380,
    category: "Sarees",
   images: [
  "/products/product-14-1.webp",
  "/products/product-14-2.webp"
]
  }
];

export const categories = [
  "All",
  "Sarees",
  "Kurta Sets",
  "Co-ord Sets",
  "Bags & Accessories"
];

export const formatPrice = (price) =>
  `₹${price.toLocaleString("en-IN")}`;
