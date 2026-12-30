import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
function App() {
  const [form, setForm] = useState({ name: "", email: "", city: "" });
  const [list, setList] = useState([]);
  const API = "http://192.168.0.198:8000/employees";
  const loadData = async () => {
    const res = await fetch(API);
    setList(await res.json());
  };
  useEffect(() => { loadData(); }, []);
  const save = async () => {
    await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    alert("Database me save ho gaya");
    loadData();
  };
  return (
    <div className="container mt-4">
      <h3>Employee Entry - React + Flask + SQLite</h3>
      <input className="form-control mb-2" placeholder="Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
      <input className="form-control mb-2" placeholder="Email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
      <input className="form-control mb-2" placeholder="City" value={form.city} onChange={e => setForm({...form, city: e.target.value})} />
      <button className="btn btn-success w-100" onClick={save}>Save to Database</button>
      <table className="table table-bordered mt-3 text-center">
        <thead className="table-dark"><tr><th>Name</th><th>Email</th><th>City</th></tr></thead>
        <tbody>{list.map(u => <tr key={u.id}><td>{u.name}</td><td>{u.email}</td><td>{u.city}</td></tr>)}</tbody>
      </table>
    </div>
  );
}
export default App;
