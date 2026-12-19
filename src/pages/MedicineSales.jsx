import { useState, useEffect } from "react";

const input = "border border-gray-200 rounded-lg px-3 py-2 text-sm bg-white";
const empty = { patient: "", medicineId: "", quantity: "", price: "" };

const load = () => {
  try {
    return JSON.parse(localStorage.getItem("pharmacySales")) ?? [];
  } catch {
    return [];
  }
};

export default function MedicineSales({ rows, setRows }) {
  const [sales, setSales] = useState(load);
  const [form, setForm] = useState(empty);

  useEffect(() => {
    localStorage.setItem("pharmacySales", JSON.stringify(sales));
  }, [sales]);

  const today = new Date().toLocaleDateString("en-CA");
  const sellable = rows.filter((r) => r.stock > 0 && r.expiry >= today);
  const medicine = sellable.find((r) => r.id === Number(form.medicineId));
  const change = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const sell = (e) => {
    e.preventDefault();
    const quantity = Number(form.quantity);
    if (!medicine || quantity > medicine.stock) return;

    setRows(rows.map((r) => (r.id === medicine.id ? { ...r, stock: r.stock - quantity } : r)));
    setSales([
      {
        id: Math.max(0, ...sales.map((s) => s.id)) + 1,
        patient: form.patient.trim(),
        medicine: medicine.name,
        quantity,
        total: quantity * Number(form.price),
        date: today,
      },
      ...sales,
    ]);
    setForm(empty);
  };

  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-4">
      <h2 className="text-lg font-semibold mb-3">Sold to Patients</h2>

      <form onSubmit={sell} className="grid md:grid-cols-5 gap-3 mb-4">
        <input className={input} required placeholder="Patient name" value={form.patient}
          onChange={change("patient")} />
        <select className={input} required value={form.medicineId} onChange={change("medicineId")}>
          <option value="">Select medicine</option>
          {sellable.map((r) => (
            <option key={r.id} value={r.id}>{r.name} ({r.stock} left)</option>
          ))}
        </select>
        <input className={input} required type="number" min="1" max={medicine?.stock} step="1"
          placeholder="Quantity" value={form.quantity} onChange={change("quantity")} />
        <input className={input} required type="number" min="0" step="0.01"
          placeholder="Price per unit" value={form.price} onChange={change("price")} />
        <button type="submit" className="bg-blue-500 text-white rounded-lg px-4 py-2 text-sm">Sell</button>
      </form>

      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-gray-100 text-gray-600">
            <tr>
              {["Sale ID", "Patient", "Medicine", "Quantity", "Total", "Date"].map((h) => (
                <th key={h} className="p-3">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sales.map((s) => (
              <tr key={s.id} className="border-b border-gray-100">
                <td className="p-3">#SAL{String(s.id).padStart(3, "0")}</td>
                <td className="p-3 font-medium">{s.patient}</td>
                <td className="p-3">{s.medicine}</td>
                <td className="p-3">{s.quantity}</td>
                <td className="p-3">{s.total.toFixed(2)}</td>
                <td className="p-3">{s.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {!sales.length && <p className="text-center text-gray-500 py-4">No sales yet.</p>}
      </div>
    </div>
  );
}