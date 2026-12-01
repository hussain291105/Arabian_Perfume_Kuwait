export type Product = {
  id: number;
  name: string;
  category: string;
  family: string;
  occasions: string[];
  notes: string;
  price: number;
  rating: string;
  reviews: number;
  badge?: string;
  image: string;
};

export const products: Product[] = [
  {
    id: 1,
    name: "Oud Royale",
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
  },
  {
    id: 2,
    name: "Amber Elixir",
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
  },
  {
    id: 3,
    name: "Velvet Musk",
    category: "Perfume",
    family: "Musk",
    occasions: ["Everyday", "Office", "Casual"],
    notes: "White Musk · Rose · Sandalwood",
    price: 2999,
    rating: "4.8",
    reviews: 84,
    image:
      "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=1000&q=90",
  },
  {
    id: 4,
    name: "Golden Oud",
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
  },
  {
    id: 5,
    name: "Rose Lumière",
    category: "Perfume",
    family: "Floral",
    occasions: ["Romantic", "Gifting", "Casual"],
    notes: "Rose · Jasmine · White Woods",
    price: 3799,
    rating: "4.7",
    reviews: 65,
    image:
      "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=1000&q=90",
  },
  {
    id: 6,
    name: "Citrus Veil",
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
  },
  {
    id: 7,
    name: "Noir Essence",
    category: "Perfume",
    family: "Spicy",
    occasions: ["Evening", "Office", "Party"],
    notes: "Spices · Amber · Dark Woods",
    price: 4299,
    rating: "4.9",
    reviews: 53,
    image:
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=1000&q=90",
  },
  {
    id: 8,
    name: "Jasmine Whisper",
    category: "Perfume",
    family: "Floral",
    occasions: ["Everyday", "Romantic", "Gifting"],
    notes: "Jasmine · Soft Musk · Vanilla",
    price: 3299,
    rating: "4.7",
    reviews: 48,
    image:
      "https://images.unsplash.com/photo-1590736969955-71cc94901144?auto=format&fit=crop&w=1000&q=90",
  },
];

export const formatPrice = (price: number) =>
  `₹${price.toLocaleString("en-IN")}`;