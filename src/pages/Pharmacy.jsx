import { useState, useEffect } from "react";
import MedicineSales from "./MedicineSales";

const categories = ["Painkiller", "Antibiotic", "Vitamin", "Diabetes", "Heart"];
const starting = [
  { id: 1, name: "Paracetamol", category: "Painkiller", stock: 120, expiry: "2027-08-30" },
  { id: 2, name: "Amoxicillin", category: "Antibiotic", stock: 8, expiry: "2027-03-15" },
  { id: 3, name: "Vitamin C", category: "Vitamin", stock: 40, expiry: "2026-11-01" },
];
const empty = { name: "", category: "Painkiller", stock: "", expiry: "" };
const input = "border border-gray-200 rounded-lg px-3 py-2 text-sm bg-white";

const load = () => {
  try {
    return JSON.parse(localStorage.getItem("pharmacy")) ?? starting;
  } catch {
    return starting;
  }
};

const getStatus = (r) => {
  const today = new Date().toLocaleDateString("en-CA");
  if (r.expiry < today) return ["Expired", "bg-red-100 text-red-700"];
  if (Number(r.stock) <= 0) return ["Out of stock", "bg-red-100 text-red-700"];
  if (Number(r.stock) < 10) return ["Low stock", "bg-yellow-100 text-yellow-700"];
  return ["Available", "bg-blue-100 text-blue-700"];
};

export default function Pharmacy() {
  const [rows, setRows] = useState(load);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState(null);

  useEffect(() => {
    localStorage.setItem("pharmacy", JSON.stringify(rows));
  }, [rows]);

  const shown = rows.filter((r) =>
    `${r.name} ${r.category}`.toLowerCase().includes(search.toLowerCase())
  );

  const save = (e) => {
    e.preventDefault();
    const item = { ...form, stock: Number(form.stock) };
    if (item.id) {
      setRows(rows.map((r) => (r.id === item.id ? item : r)));
    } else {
      const id = Math.max(0, ...rows.map((r) => r.id)) + 1;
      setRows([...rows, { ...item, id }]);
    }
    setForm(null);
  };

  const remove = (id) => {
    if (window.confirm("Delete this medicine?")) setRows(rows.filter((r) => r.id !== id));
  };

  const cards = [
    ["Total medicines", rows.length, "bg-blue-500 text-white"],
    ["Low or out of stock", rows.filter((r) => Number(r.stock) < 10).length, "bg-white"],
    ["Expired", rows.filter((r) => getStatus(r)[0] === "Expired").length, "bg-white"],
  ];

  return (
    <div className="p-6 space-y-5">
      <h1 className="flex items-center gap-3 text-xl font-semibold">
        <span className="bg-blue-500 text-white rounded-lg p-2">
          <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor"
            strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z" />
            <path d="m8.5 8.5 7 7" />
          </svg>
        </span>
        Pharmacy
      </h1>
      <div className="grid md:grid-cols-3 gap-4">
        {cards.map(([label, value, color]) => (
          <div key={label} className={`${color} border border-gray-200 rounded-xl shadow-sm p-5`}>
            <p className="text-sm opacity-70">{label}</p>
            <p className="text-3xl font-bold">{value}</p>
          </div>
        ))}
      </div>

      <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-4">
        <div className="flex flex-wrap justify-between gap-3 mb-4">
          <input className={input} placeholder="Search medicine..." value={search}
            onChange={(e) => setSearch(e.target.value)} />
          <button type="button" onClick={() => setForm(empty)}
            className="bg-blue-500 text-white rounded-full px-4 py-2 text-sm font-medium">
            + Add New Medicine
          </button>
        </div>

        {form && (
          <form onSubmit={save} className="grid md:grid-cols-4 gap-3 mb-4 bg-gray-50 rounded-lg p-3">
            <input className={input} required placeholder="Medicine name" value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })} />
            <select className={input} value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}>
              {categories.map((c) => <option key={c}>{c}</option>)}
            </select>
            <input className={input} required type="number" min="0" step="1" placeholder="Stock" value={form.stock}
              onChange={(e) => setForm({ ...form, stock: e.target.value })} />
            <input className={input} required type="date" value={form.expiry}
              onChange={(e) => setForm({ ...form, expiry: e.target.value })} />
            <div className="flex gap-2">
              <button type="submit" className="bg-blue-500 text-white rounded-lg px-5 py-2 text-sm">Save</button>
              <button type="button" onClick={() => setForm(null)} className={input}>Cancel</button>
            </div>
          </form>
        )}

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-100 text-gray-600">
              <tr>
                {["ID", "Medicine", "Category", "Stock", "Expiry date", "Status", "Action"].map((h) => (
                  <th key={h} className="p-3">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {shown.map((r) => {
                const [text, color] = getStatus(r);
                return (
                  <tr key={r.id} className="border-b border-gray-100">
                    <td className="p-3">#MED{String(r.id).padStart(3, "0")}</td>
                    <td className="p-3 font-medium">{r.name}</td>
                    <td className="p-3">{r.category}</td>
                    <td className="p-3">{r.stock}</td>
                    <td className="p-3">{r.expiry}</td>
                    <td className="p-3">
                      <span className={`${color} rounded-full px-3 py-1 text-xs`}>{text}</span>
                    </td>
                    <td className="p-3 whitespace-nowrap space-x-3">
                      <button type="button" onClick={() => setForm(r)} className="text-blue-600">Edit</button>
                      <button type="button" onClick={() => remove(r.id)} className="text-red-600">Delete</button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {!shown.length && <p className="text-center text-gray-500 py-4">No medicines found.</p>}
        </div>
      </div>

      <MedicineSales rows={rows} setRows={setRows} />
    </div>
  );
}