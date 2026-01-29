import express from "express";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

const products = [
  {
    id: "tea-forest",
    name: "Forest Herbal Tea",
    description: "A calming blend of mint, chamomile, and pine buds.",
    price: 8.5,
    image:
      "https://images.unsplash.com/photo-1505576391880-b3f9d713dc4f?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "honey-amber",
    name: "Amber Meadow Honey",
    description: "Raw honey harvested from wildflower fields.",
    price: 12.0,
    image:
      "https://images.unsplash.com/photo-1498579150354-977475b7ecca?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "granola-sunrise",
    name: "Sunrise Granola",
    description: "Oats, dried berries, and roasted seeds for a quick breakfast.",
    price: 9.75,
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "soap-lavender",
    name: "Lavender Botanical Soap",
    description: "Handmade soap with lavender and coconut oils.",
    price: 6.25,
    image:
      "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=900&q=80"
  }
];

const cart = [];

app.get("/api/products", (req, res) => {
  res.json({ items: products });
});

app.get("/api/cart", (req, res) => {
  res.json({ items: cart, total: cart.reduce((sum, item) => sum + item.price, 0) });
});

app.post("/api/cart", (req, res) => {
  const { productId } = req.body;
  const product = products.find((item) => item.id === productId);

  if (!product) {
    res.status(404).json({ message: "Product not found" });
    return;
  }

  cart.push(product);
  res.status(201).json({ items: cart, total: cart.reduce((sum, item) => sum + item.price, 0) });
});

app.delete("/api/cart", (req, res) => {
  cart.length = 0;
  res.json({ items: cart, total: 0 });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
