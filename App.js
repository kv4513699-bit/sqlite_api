import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
function App() {
  const [form, setForm] = useState({ name: "", email: "", city: "" });
  const [list, setList] = useState([]);
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");
  const API = "http://192.168.0.198:8000/employees";

  // PRODUCT CART WALA PART
  const products = [
    { id: 1, name: "T-Shirt", price: 499, img: "👕" },
    { id: 2, name: "Shoes", price: 999, img: "👟" },
    { id: 3, name: "Watch", price: 1499, img: "⌚" },
    { id: 4, name: "Headphone", price: 799, img: "🎧" },
  ];
  const [cart, setCart] = useState([]);
  const addToCart = (p) => {
    const found = cart.find(c => c.id === p.id);
    if (found) {
      setCart(cart.map(c => c.id === p.id ? { ...c, qty: c.qty + 1 } : c));
    } else {
      setCart([...cart, { ...p, qty: 1 }]);
    }
  };
  const removeFromCart = (id) => setCart(cart.filter(c => c.id !== id));
  const total = cart.reduce((sum, c) => sum + c.price * c.qty, 0);

  const loadData = async (q="") => {
    const res = await fetch(q ? `${API}?search=${q}` : API);
    setList(await res.json());
  };
  useEffect(() => { loadData(); }, []);
  const save = async () => {
    if (editId) {
      await fetch(`${API}/${editId}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      alert("Update ho gaya"); setEditId(null);
    } else {
      await fetch(API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      alert("Save ho gaya");
    }
    setForm({ name: "", email: "", city: "" }); loadData(search);
  };
  const edit = (u) => { setForm({ name: u.name, email: u.email, city: u.city }); setEditId(u.id); };
  const del = async (id) => {
    if (!confirm("Delete karna hai?")) return;
    await fetch(`${API}/${id}`, { method: "DELETE" });
    alert("Delete ho gaya"); loadData(search);
  };

  return (
    <div className="container mt-4">
      <h3>Employee - Search + Update + Delete</h3>
      <input className="form-control mb-2" placeholder="🔍 Search by Name / Email / City" value={search} onChange={e => { setSearch(e.target.value); loadData(e.target.value); }} />
      <input className="form-control mb-2" placeholder="Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
      <input className="form-control mb-2" placeholder="Email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
      <input className="form-control mb-2" placeholder="City" value={form.city} onChange={e => setForm({...form, city: e.target.value})} />
      <button className="btn btn-success w-100" onClick={save}>{editId ? "Update Karo" : "Save Karo"}</button>
      <table className="table table-bordered mt-3 text-center">
        <thead className="table-dark"><tr><th>Name</th><th>Email</th><th>City</th><th>Action</th></tr></thead>
        <tbody>{list.map(u => (<tr key={u.id}><td>{u.name}</td><td>{u.email}</td><td>{u.city}</td><td><button className="btn btn-warning btn-sm me-2" onClick={() => edit(u)}>Edit</button><button className="btn btn-danger btn-sm" onClick={() => del(u.id)}>Delete</button></td></tr>))}</tbody>
      </table>

      <hr />
      <h3 className="mt-4">🛒 Product Cart - Add To Cart</h3>
      <div className="row">
        {products.map(p => (
          <div className="col-md-3" key={p.id}>
            <div className="card text-center p-3 mb-3 shadow">
              <h1>{p.img}</h1>
              <h5>{p.name}</h5>
              <p>₹{p.price}</p>
              <button className="btn btn-primary" onClick={() => addToCart(p)}>Add To Cart</button>
            </div>
          </div>
        ))}
      </div>

      <h4>Cart ({cart.length} items) - Total: ₹{total}</h4>
      <table className="table table-bordered text-center">
        <thead className="table-dark"><tr><th>Product</th><th>Price</th><th>Qty</th><th>Total</th><th>Action</th></tr></thead>
        <tbody>
          {cart.map(c => (<tr key={c.id}><td>{c.img} {c.name}</td><td>₹{c.price}</td><td>{c.qty}</td><td>₹{c.price * c.qty}</td><td><button className="btn btn-danger btn-sm" onClick={() => removeFromCart(c.id)}>Remove</button></td></tr>))}
        </tbody>
      </table>
      {cart.length > 0 && <button className="btn btn-success w-100" onClick={() => { alert("Order Place ho gaya! Total ₹" + total); setCart([]); }}>Checkout - ₹{total}</button>}
    </div>
  );
}
export default App;
