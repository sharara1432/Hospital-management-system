import { useEffect, useState } from "react";

const API = "/api/patients";

// ---------- helpers ----------
const statusColor = (s = "") =>
  /high|low|abnormal|critical/i.test(s) ? "text-red-600" : "text-blue-600";

// Accepts results like { hemoglobin: "13.8 g/dL" } or
// { hemoglobin: { value: "13.8 g/dL", status: "Normal" } }
const normalizeResults = (results = {}) =>
  Object.entries(results).map(([test, v]) => {
    if (v && typeof v === "object")
      return { test, value: v.value ?? v.result ?? "-", status: v.status ?? "" };
    return { test, value: String(v), status: "" };
  });

const monthLabels = (n) => {
  const now = new Date();
  return Array.from({ length: n }, (_, i) =>
    new Date(now.getFullYear(), now.getMonth() - (n - 1 - i), 1).toLocaleString(
      "en",
      { month: "short" }
    )
  );
};

const prettyKey = (k) =>
  k.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase());

// Builds the "Details" text: the problem this patient has
const getProblem = (p) => {
  // 1) if the JSON already has a written problem, use it
  const written = p.diagnosis || p.condition || p.problem || p.details;
  if (written) return written;

  // 2) otherwise find abnormal test results (High / Low / Critical)
  const abnormal = normalizeResults(p.results)
    .filter((r) => /high|low|abnormal|critical/i.test(r.status))
    .map((r) => `${r.status} ${prettyKey(r.test).toLowerCase()}`);

  if (abnormal.length > 0) {
    const text = abnormal.join(", ");
    return text.charAt(0).toUpperCase() + text.slice(1);
  }

  return "No problems found";
};

const getPhoto = (p) => p.photo || p.image || p.avatar;

// fields that are not shown as simple "information"
const SKIP_KEYS = ["id", "results", "testsPerMonth", "photo", "image", "avatar"];

// simple fields of one patient (name, age, email, ...)
const getInfo = (p) =>
  Object.entries(p).filter(([k, v]) => !SKIP_KEYS.includes(k) && typeof v !== "object");

// escapes text before putting it in the print window
const esc = (v) =>
  String(v ?? "").replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])
  );

// ---------- print / email ONE patient ----------
const patientText = (p) => {
  const lines = [
    "NEWLIFE Hospital - Medical Record",
    "",
    `Patient ID: ${p.id}`,
    ...getInfo(p).map(([k, v]) => `${prettyKey(k)}: ${v}`),
    `Problem: ${getProblem(p)}`,
  ];
  const results = normalizeResults(p.results);
  if (results.length) {
    lines.push("", "Test results:");
    results.forEach((r) =>
      lines.push(`- ${prettyKey(r.test)}: ${r.value}${r.status ? ` (${r.status})` : ""}`)
    );
  }
  return lines.join("\n");
};

const printPatient = (p) => {
  const w = window.open("", "_blank", "width=700,height=800");
  if (!w) return alert("Please allow pop-ups to print.");

  const info = getInfo(p)
    .map(([k, v]) => `<tr><td class="k">${esc(prettyKey(k))}</td><td>${esc(v)}</td></tr>`)
    .join("");

  const results = normalizeResults(p.results);
  const resultRows = results
    .map(
      (r) =>
        `<tr><td>${esc(prettyKey(r.test))}</td><td>${esc(r.value)}</td><td>${esc(r.status || "-")}</td></tr>`
    )
    .join("");

  w.document.write(`
    <html>
      <head>
        <title>Medical Record - ${esc(p.name)}</title>
        <style>
          body { font-family: Arial, sans-serif; padding: 24px; }
          h2 { margin: 0 0 4px; color: #2563eb; }
          p.sub { color: #666; margin: 0 0 16px; }
          h3 { margin: 20px 0 8px; }
          table { width: 100%; border-collapse: collapse; }
          td, th { text-align: left; padding: 8px; border-bottom: 1px solid #ddd; }
          td.k { color: #666; width: 35%; }
          th { background: #2563eb; color: #fff; }
        </style>
      </head>
      <body>
        <h2>NEWLIFE</h2>
        <p class="sub">Medical Record</p>
        <table>
          <tr><td class="k">Patient ID</td><td>${esc(p.id)}</td></tr>
          ${info}
          <tr><td class="k">Problem</td><td><b>${esc(getProblem(p))}</b></td></tr>
        </table>
        ${
          results.length
            ? `<h3>Test results</h3>
               <table>
                 <thead><tr><th>Test</th><th>Result</th><th>Status</th></tr></thead>
                 <tbody>${resultRows}</tbody>
               </table>`
            : ""
        }
      </body>
    </html>`);
  w.document.close();
  w.focus();
  setTimeout(() => w.print(), 250);
};

const emailPatient = (p) => {
  const to = p.email ?? "";
  const subject = `Medical record - ${p.name}`;
  window.location.href = `mailto:${to}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(patientText(p))}`;
};

// ---------- small components ----------
function Avatar({ patient, size = "w-8 h-8", text = "text-sm" }) {
  const photo = getPhoto(patient);
  const initial = (patient.name || "?").trim().charAt(0).toUpperCase();

  if (photo) {
    return (
      <img
        src={photo}
        alt={patient.name}
        className={`${size} rounded-full object-cover border-2 border-blue-100`}
      />
    );
  }
  return (
    <div
      className={`${size} ${text} rounded-full bg-blue-100 text-blue-700 font-bold flex items-center justify-center shrink-0`}
    >
      {initial}
    </div>
  );
}

function Modal({ title, onClose, children }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl shadow-xl w-full max-w-3xl max-h-[90vh] overflow-y-auto p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">{title}</h2>
          <button onClick={onClose} className="text-2xl leading-none px-2">
            ×
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

function LineChart({ data }) {
  const W = 600,
    H = 220,
    P = 30;
  const max = Math.max(...data, 1);
  const labels = monthLabels(data.length);
  const x = (i) => P + (i * (W - 2 * P)) / Math.max(data.length - 1, 1);
  const y = (v) => H - P - (v / max) * (H - 2 * P);
  const points = data.map((v, i) => `${x(i)},${y(v)}`).join(" ");

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full">
      <polygon
        points={`${x(0)},${H - P} ${points} ${x(data.length - 1)},${H - P}`}
        fill="#eff6ff"
      />
      <polyline points={points} fill="none" stroke="#2563eb" strokeWidth="3" />
      {data.map((v, i) => (
        <g key={i}>
          <circle cx={x(i)} cy={y(v)} r="4" fill="#2563eb" />
          <text x={x(i)} y={y(v) - 10} textAnchor="middle" fontSize="12">
            {v}
          </text>
          <text x={x(i)} y={H - 8} textAnchor="middle" fontSize="12" fill="#666">
            {labels[i]}
          </text>
        </g>
      ))}
    </svg>
  );
}

function PatientDetails({ patient }) {
  const results = normalizeResults(patient.results);
  const info = getInfo(patient);

  const problem = getProblem(patient);
  const healthy = problem === "No problems found";

  return (
    <div className="space-y-6">
      {/* Avatar */}
      <div className="flex flex-col items-center">
        <Avatar patient={patient} size="w-24 h-24" text="text-4xl" />
        <p className="mt-3 text-lg font-semibold">{patient.name}</p>
        <p className="text-sm text-gray-500">Patient ID: {patient.id}</p>
      </div>

      {/* Patient info */}
      <div className="border rounded-xl p-4">
        <h3 className="font-semibold mb-3">Patient information</h3>
        <div className="grid grid-cols-2 gap-3">
          {info.map(([k, v]) => (
            <div key={k}>
              <p className="text-sm text-gray-500">{prettyKey(k)}</p>
              <p className="font-medium">{String(v)}</p>
            </div>
          ))}
          <div className="col-span-2">
            <p className="text-sm text-gray-500">Problem</p>
            <p
              className={`font-medium ${
                healthy ? "text-blue-600" : "text-red-600"
              }`}
            >
              {problem}
            </p>
          </div>
        </div>
      </div>

      {/* Test overview */}
      {results.length > 0 && (
        <div className="border rounded-xl p-4">
          <h3 className="font-semibold mb-3">Test overview: {patient.name}</h3>
          <div className="grid grid-cols-2 gap-4">
            {results.map((r) => (
              <div key={r.test} className="border-b-2 border-blue-200 pb-1">
                <p className="text-sm text-gray-500">{prettyKey(r.test)}</p>
                <p className={`font-semibold ${statusColor(r.status)}`}>
                  {r.value} {r.status && `(${r.status})`}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tests per month */}
      {patient.testsPerMonth?.length > 0 && (
        <div className="border rounded-xl p-4">
          <h3 className="font-semibold mb-3">Tests per month: {patient.name}</h3>
          <LineChart data={patient.testsPerMonth} />
        </div>
      )}

      {/* Results table */}
      {results.length > 0 && (
        <div className="border rounded-xl p-4">
          <h3 className="font-semibold mb-3">Blood test: {patient.name}</h3>
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-black">
                <th className="py-2">Test</th>
                <th>Result</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {results.map((r) => (
                <tr key={r.test} className="border-b border-black">
                  <td className="py-2">{prettyKey(r.test)}</td>
                  <td>{r.value}</td>
                  <td className={statusColor(r.status)}>{r.status || "-"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

// ---------- main page ----------
export default function MedicalRecords() {
  const [patients, setPatients] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [viewing, setViewing] = useState(null);
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);

  useEffect(() => {
    fetch(API)
      .then((res) => {
        if (!res.ok) throw new Error(`Server error ${res.status}`);
        return res.json();
      })
      .then(setPatients)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async () => {
    try {
      const res = await fetch(`${API}/${editing.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editing),
      });
      if (!res.ok) throw new Error("Could not save");
      const updated = await res.json();
      setPatients((list) => list.map((p) => (p.id === updated.id ? updated : p)));
      setEditing(null);
    } catch (err) {
      alert(err.message);
    }
  };

  const handleDelete = async () => {
    try {
      const res = await fetch(`${API}/${deleting.id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Could not delete");
      setPatients((list) => list.filter((p) => p.id !== deleting.id));
      setDeleting(null);
    } catch (err) {
      alert(err.message);
    }
  };

  const filtered = patients.filter((p) => {
    const text = `${JSON.stringify(p)} ${getProblem(p)}`.toLowerCase();
    return search
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean)
      .every((word) => text.includes(word));
  });

  if (loading) return <p className="p-6">Loading patients...</p>;
  if (error) return <p className="p-6 text-red-600">{error}</p>;

  // editable = simple text/number fields only
  const editableKeys = editing
    ? Object.keys(editing).filter(
        (k) => k !== "id" && typeof editing[k] !== "object"
      )
    : [];

  return (
    <div className="p-6">
      <div className="bg-white border rounded-2xl shadow-sm p-6">
        <div className="flex flex-wrap justify-between items-center gap-3 mb-4">
          {/* icon + title */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-500 flex items-center justify-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                className="w-6 h-6"
                fill="none"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <path d="M14 2v6h6" />
                <path d="M12 11v6M9 14h6" />
              </svg>
            </div>
            <h1 className="text-xl font-bold text-blue-600">Medical Records</h1>
          </div>

          {/* search */}
          <input
            type="text"
            placeholder="Search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border rounded-lg px-3 py-2 w-56"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-black">
                <th className="py-2 pr-6 font-semibold w-16">ID</th>
                <th className="py-2 pr-6 font-semibold w-64">Name</th>
                <th className="py-2 pr-6 font-semibold w-24">Age</th>
                <th className="py-2 pr-6 font-semibold">Details</th>
                <th className="py-2"></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => {
                const problem = getProblem(p);
                const healthy = problem === "No problems found";
                return (
                  <tr key={p.id} className="border-b border-black">
                    <td className="py-3 pr-6">{p.id}</td>
                    <td className="py-3 pr-6">
                      <div className="flex items-center gap-3">
                        <Avatar patient={p} />
                        {p.name}
                      </div>
                    </td>
                    <td className="py-3 pr-6">{p.age}</td>
                    <td
                      className={`py-3 pr-6 ${
                        healthy ? "text-blue-600" : "text-red-600"
                      }`}
                    >
                      {problem}
                    </td>
                    <td className="py-3 space-x-3 whitespace-nowrap">
                      <button
                        onClick={() => setViewing(p)}
                        className="text-blue-600 hover:underline"
                      >
                        View
                      </button>
                      <button
                        onClick={() => setEditing({ ...p })}
                        className="text-blue-600 hover:underline"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => printPatient(p)}
                        className="text-blue-600 hover:underline"
                      >
                        Print
                      </button>
                      <button
                        onClick={() => emailPatient(p)}
                        className="text-blue-600 hover:underline"
                      >
                        Email
                      </button>
                      <button
                        onClick={() => setDeleting(p)}
                        className="text-red-600 hover:underline"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {filtered.length === 0 && <p className="py-4">No patients found.</p>}
        </div>
      </div>

      {/* View */}
      {viewing && (
        <Modal title={`Patient: ${viewing.name}`} onClose={() => setViewing(null)}>
          <PatientDetails patient={viewing} />
        </Modal>
      )}

      {/* Edit */}
      {editing && (
        <Modal title={`Edit: ${editing.name}`} onClose={() => setEditing(null)}>
          <div className="space-y-3">
            {editableKeys.map((k) => (
              <div key={k}>
                <label className="text-sm text-gray-600">{prettyKey(k)}</label>
                <input
                  type={typeof editing[k] === "number" ? "number" : "text"}
                  value={editing[k]}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      [k]:
                        typeof editing[k] === "number"
                          ? Number(e.target.value)
                          : e.target.value,
                    })
                  }
                  className="border rounded px-3 py-2 w-full"
                />
              </div>
            ))}
            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setEditing(null)}
                className="px-4 py-2 rounded border"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="px-4 py-2 rounded bg-blue-500 text-white"
              >
                Save
              </button>
            </div>
          </div>
        </Modal>
      )}

      {/* Delete confirm */}
      {deleting && (
        <Modal title="Delete patient" onClose={() => setDeleting(null)}>
          <p className="mb-4">
            Are you sure you want to delete <b>{deleting.name}</b>? This cannot be
            undone.
          </p>
          <div className="flex justify-end gap-2">
            <button
              onClick={() => setDeleting(null)}
              className="px-4 py-2 rounded border"
            >
              Cancel
            </button>
            <button
              onClick={handleDelete}
              className="px-4 py-2 rounded bg-red-500 text-white"
            >
              Delete
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}