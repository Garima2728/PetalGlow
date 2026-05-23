const API = '/api';

async function request(path, options = {}) {
  const res = await fetch(`${API}${path}`, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Request failed');
  return data;
}

export const getProducts = () => request('/products');
export const getCart = () => request('/cart');
export const addToCart = (item) =>
  request('/cart', { method: 'POST', body: JSON.stringify(item) });
export const login = (email, password) =>
  request('/login', { method: 'POST', body: JSON.stringify({ email, password }) });
export const placeOrder = (payload) =>
  request('/orders', { method: 'POST', body: JSON.stringify(payload) });
