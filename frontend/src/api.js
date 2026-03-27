const API_URL = 'http://localhost:5000/api';

export const fetchDashboard = async () => {
  const res = await fetch(`${API_URL}/dashboard`);
  return res.json();
};

export const addTransaction = async (tx) => {
  const res = await fetch(`${API_URL}/transactions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(tx)
  });
  return res.json();
};

export const addWish = async (wish) => {
  const res = await fetch(`${API_URL}/wishes`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(wish)
  });
  return res.json();
};

export const fulfillWish = async (id) => {
  const res = await fetch(`${API_URL}/wishes/${id}/fulfill`, {
    method: 'PUT'
  });
  return res.json();
};

export const deleteWish = async (id) => {
  const res = await fetch(`${API_URL}/wishes/${id}`, {
    method: 'DELETE'
  });
  return res.json();
};
