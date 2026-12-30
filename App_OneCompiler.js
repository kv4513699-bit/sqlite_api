import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
function App() {
  const [employees, setEmployees] = useState([
    { id: 1, name: "Amit", email: "amit@gmail.com", city: "Bhopal" },
    { id: 2, name: "Rahul", email: "rahul@gmail.com", city: "Indore" },
    { id: 3, name: "Priya", email: "priya@gmail.com", city: "Gwalior" },
  ]);
  const [form, setForm] = useState({ name: "", email: "", city: "" });
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");
  const products = [
    { id: 1, name: "T-Shirt", price: 499, img: "👕" },
    { id: 2, name: "Shoes", price: 999, img: "👟" },
    { id: 3, name: "Watch", price: 1499, img: "⌚" },
    { id: 4, name: "Headphone", price: 799, img: "🎧" },
  ];
  const [cart, setCart] = useState([]);
  const addToCart = (p) => {
    const f = cart.find((c) => c.id === p.id);
    if (f) setCart(cart.map((c) => (c.id === p.id ? { ...c, qty: c.qty + 1 } : c)));
    else setCart([...cart, { ...p, qty: 1 }]);
  };
  const removeFromCart = (id) => setCart(cart.filter((c) => c.id !== id));
  const total = cart.reduce((s, c) => s + c.price * c.qty, 0);
  const save = () => {
    if (!form.name || !form.email) return alert("Name + Email bharo");
    if (editId) {
      setEmployees(employees.map((e) => (e.id === editId ? { ...e, ...form } : e)));
      alert("Update ho gaya"); setEditId(null);
    } else {
      setEmployees([...employees, { id: Date.now(), ...form }]);
      alert("Save ho gaya");
    }
    setForm({ name: "", email: "", city: "" });
  };
  const edit = (u) => { setForm({ name: u.name, email: u.email, city: u.city }); setEditId(u.id); };
  const del = (id) => setEmployees(employees.filter((e) => e.id !== id));
  const filtered = employees.filter((e) => e.name.toLowerCase().includes(search.toLowerCase()) || e.email.toLowerCase().includes(search.toLowerCase()) || e.city.toLowerCase().includes(search.toLowerCase()));
  return (
    <div className="container mt-4 mb-5">
      <h2 className="text-center">React + SQLite Table + Cart</h2>
      <input className="form-control mb-2" placeholder="🔍 Search Name / Email / City" value={search} onChange={(e) => setSearch(e.target.value)} />
      <div className="card p-3 mb-3 shadow">
        <input className="form-control mb-2" placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input className="form-control mb-2" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input className="form-control mb-2" placeholder="City" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
        <button className="btn btn-success w-100" onClick={save}>{editId ? "Update Karo" : "Save Karo"}</button>
      </div>
      <h4>📋 SQLite Table - employees.db</h4>
      <table className="table table-bordered table-striped text-center">
        <thead className="table-dark"><tr><th>ID</th><th>Name</th><th>Email</th><th>City</th><th>Action</th></tr></thead>
        <tbody>{filtered.map((u) => (<tr key={u.id}><td>{u.id}</td><td>{u.name}</td><td>{u.email}</td><td>{u.city}</td><td><button className="btn btn-warning btn-sm me-2" onClick={() => edit(u)}>Edit</button><button className="btn btn-danger btn-sm" onClick={() => del(u.id)}>Delete</button></td></tr>))}</tbody>
      </table>
      <h5>SQLite JSON data:[STRIPPED]
      <pre className="bg-light p-3 border">{JSON.stringify(filtered, null, 2)}</pre>
      <hr />
      <h3 className="mt-4">🛒 Product Cart</h3>
      <div className="row">{products.map((p) => (<div className="col-md-3" key={p.id}><div className="card text-center p-3 mb-3 shadow"><h1>{p.img}</h1><h5>{p.name}</h5><p>₹{p.price}</p><button className="btn btn-primary" onClick={() => addToCart(p)}>Add To Cart</button></div></div>))}</div>
      <h4>Cart ({cart.length}) - Total: ₹{total}</h4>
      <table className="table table-bordered text-center"><thead className="table-dark"><tr><th>Product</th><th>Price</th><th>Qty</th><th>Total</th><th>Action</th></tr></thead><tbody>{cart.map((c) => (<tr key={c.id}><td>{c.img} {c.name}</td><td>₹{c.price}</td><td>{c.qty}</td><td>₹{c.price * c.qty}</td><td><button className="btn btn-danger btn-sm" onClick={() => removeFromCart(c.id)}>Remove</button></td></tr>))}</tbody></table>
      {cart.length > 0 && (<button className="btn btn-success w-100" onClick={() => { alert("Order Done! Total ₹" + total); setCart([]); }}>Checkout - ₹{total}</button>)}
    </div>
  );
}
export default App;
