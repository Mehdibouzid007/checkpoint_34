import { useEffect, useState } from 'react';

const API_URL = '/api/items';

function App() {
  const [items, setItems] = useState([]);
  const [title, setTitle] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchItems = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch(API_URL);
      if (!res.ok) throw new Error('Failed to fetch items');
      const data = await res.json();
      setItems(data);
    } catch (err) {
      setError(err.message || 'Unknown error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    setLoading(true);
    setError('');
    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: title.trim() })
      });
      if (!res.ok) throw new Error('Failed to add item');
      setTitle('');
      await fetchItems();
    } catch (err) {
      setError(err.message || 'Unknown error');
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <header>
        <h1>MERN App on Azure</h1>
        <p>
          Backend: Node.js/Express + MongoDB Atlas • Frontend: React (Vite) •
          Deployable to Azure Web App
        </p>
      </header>

      <main>
        <section className="card">
          <h2>Add an item</h2>
          <form onSubmit={handleSubmit} className="form">
            <input
              type="text"
              placeholder="Enter item title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <button type="submit" disabled={loading}>
              {loading ? 'Working...' : 'Add'}
            </button>
          </form>
          {error && <p className="error">{error}</p>}
        </section>

        <section className="card">
          <h2>Items</h2>
          {loading && !items.length ? (
            <p>Loading...</p>
          ) : items.length ? (
            <ul className="items">
              {items.map((item) => (
                <li key={item._id}>
                  <span>{item.title}</span>
                  <small>
                    {item.createdAt
                      ? new Date(item.createdAt).toLocaleString()
                      : ''}
                  </small>
                </li>
              ))}
            </ul>
          ) : (
            <p>No items yet. Add one above.</p>
          )}
        </section>
      </main>

      <footer>
        <small>
          Update `MONGO_URI` in your Azure Web App Configuration to point to
          your MongoDB Atlas cluster.
        </small>
      </footer>
    </div>
  );
}

export default App;


