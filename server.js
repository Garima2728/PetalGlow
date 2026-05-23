import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

let cart = [];

const products = [
  { id: 1, name: 'Luminous Glow Serum', price: 1000, brand: 'La Prairie' },
  { id: 2, name: 'Velvet Matte Lipstick', price: 4200, brand: 'Tom Ford' },
  { id: 3, name: 'Overnight Renewal Cream', price: 1210, brand: 'Augustinus Bader' },
  { id: 4, name: 'Noir de Noir', price: 2850, brand: 'Tom Ford' },
];

app.get('/api/products', (_req, res) => res.json(products));

app.get('/api/cart', (_req, res) => res.json(cart));

app.post('/api/cart', (req, res) => {
  const item = req.body;
  if (!item?.id) return res.status(400).json({ error: 'Product id required' });
  const existing = cart.find((i) => i.id === item.id);
  if (existing) existing.qty += 1;
  else cart.push({ ...item, qty: 1 });
  res.json(cart);
});

app.post('/api/login', (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password required' });
  }
  res.json({ ok: true, email });
});

app.post('/api/orders', (req, res) => {
  const order = { id: Date.now(), items: [...cart], ...req.body };
  cart = [];
  res.json({ ok: true, order });
});

app.listen(PORT, () => console.log(`API running at http://localhost:${PORT}`));
