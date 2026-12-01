import "dotenv/config";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "../src/generated/prisma/client";

const adapter = new PrismaBetterSqlite3({
  url: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({ adapter });

const seedProducts = [
  {
    name: "Oud Royale",
    slug: "oud-royale",
    category: "Perfume",
    family: "Woody",
    occasions: ["Evening", "Special Occasion", "Party"],
    notes: "Oud · Amber · Saffron",
    price: 4999,
    rating: "4.9",
    reviews: 128,
    badge: "BEST SELLER",
    image:
      "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=1000&q=90",
    stock: 10,
    isActive: true,
    isBestSeller: true,
  },
  {
    name: "Amber Elixir",
    slug: "amber-elixir",
    category: "Perfume",
    family: "Amber",
    occasions: ["Evening", "Romantic", "Special Occasion"],
    notes: "Amber · Vanilla · Musk",
    price: 3499,
    rating: "4.8",
    reviews: 96,
    badge: "SIGNATURE",
    image:
      "https://images.unsplash.com/photo-1615634260167-c8cd5d4c5b0e?auto=format&fit=crop&w=1000&q=90",
    stock: 10,
    isActive: true,
    isBestSeller: false,
  },
  {
    name: "Velvet Musk",
    slug: "velvet-musk",
    category: "Perfume",
    family: "Musk",
    occasions: ["Everyday", "Office", "Casual"],
    notes: "White Musk · Rose · Sandalwood",
    price: 2999,
    rating: "4.8",
    reviews: 84,
    image:
      "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=1000&q=90",
    stock: 10,
    isActive: true,
    isBestSeller: false,
  },
  {
    name: "Golden Oud",
    slug: "golden-oud",
    category: "Perfume",
    family: "Woody",
    occasions: ["Evening", "Party", "Special Occasion"],
    notes: "Oud · Leather · Woods",
    price: 5499,
    rating: "5.0",
    reviews: 72,
    badge: "LIMITED",
    image:
      "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=1000&q=90",
    stock: 10,
    isActive: true,
    isBestSeller: false,
  },
  {
    name: "Rose Lumière",
    slug: "rose-lumiere",
    category: "Perfume",
    family: "Floral",
    occasions: ["Romantic", "Gifting", "Casual"],
    notes: "Rose · Jasmine · White Woods",
    price: 3799,
    rating: "4.7",
    reviews: 65,
    image:
      "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=1000&q=90",
    stock: 10,
    isActive: true,
    isBestSeller: false,
  },
  {
    name: "Citrus Veil",
    slug: "citrus-veil",
    category: "Perfume",
    family: "Citrus",
    occasions: ["Everyday", "Gym", "Summer", "Casual"],
    notes: "Bergamot · Citrus · Neroli",
    price: 2499,
    rating: "4.8",
    reviews: 91,
    badge: "FRESH PICK",
    image:
      "https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?auto=format&fit=crop&w=1000&q=90",
    stock: 10,
    isActive: true,
    isBestSeller: false,
  },
  {
    name: "Noir Essence",
    slug: "noir-essence",
    category: "Perfume",
    family: "Spicy",
    occasions: ["Evening", "Office", "Party"],
    notes: "Spices · Amber · Dark Woods",
    price: 4299,
    rating: "4.9",
    reviews: 53,
    image:
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=1000&q=90",
    stock: 10,
    isActive: true,
    isBestSeller: false,
  },
  {
    name: "Jasmine Whisper",
    slug: "jasmine-whisper",
    category: "Perfume",
    family: "Floral",
    occasions: ["Everyday", "Romantic", "Gifting"],
    notes: "Jasmine · Soft Musk · Vanilla",
    price: 3299,
    rating: "4.7",
    reviews: 48,
    image:
      "https://images.unsplash.com/photo-1590736969955-71cc94901144?auto=format&fit=crop&w=1000&q=90",
    stock: 10,
    isActive: true,
    isBestSeller: false,
  },
];

async function main() {
  for (const product of seedProducts) {
    const { occasions, ...data } = product;

    await prisma.product.upsert({
      where: { slug: product.slug },
      update: {
        ...data,
        occasions: JSON.stringify(occasions),
      },
      create: {
        ...data,
        occasions: JSON.stringify(occasions),
      },
    });

    console.log(`Seeded: ${product.name}`);
  }

  console.log("\nSuccessfully seeded all 8 products.");
}

main()
  .catch((error) => {
    console.error("Product seeding failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });