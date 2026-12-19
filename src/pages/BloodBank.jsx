import { useState, useEffect } from "react";
import { CrudTable, Badge } from "./Shared";


const groups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];
const fields = [
  { key: "donor", label: "Donor" },
  { key: "group", label: "Blood group", options: groups },
  { key: "units", label: "Units", type: "number" },
  { key: "date", label: "Donation date", type: "date" },
];
const opening = { "A+": 1, "A-": 9, "B+": 0, "B-": 5, "AB+": 7, "AB-": 1, "O+": 2, "O-": 6 };

// read saved data, or use the default
const load = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
};

export default function BloodBank() {
  const [rows, setRows] = useState(() => load("bloodDonations", []));
  const [issued, setIssued] = useState(() => load("bloodIssued", {}));

  useEffect(() => {
    localStorage.setItem("bloodDonations", JSON.stringify(rows));
    localStorage.setItem("bloodIssued", JSON.stringify(issued));
  }, [rows, issued]);

  const stock = (g) => {
    const donated = rows
      .filter((r) => r.group === g)
      .reduce((sum, r) => sum + Math.max(0, Math.floor(Number(r.units) || 0)), 0);
    return Math.max(0, opening[g] + donated - (issued[g] || 0));
  };

  const issueUnit = (g) => {
    if (stock(g) > 0) setIssued({ ...issued, [g]: (issued[g] || 0) + 1 });
  };

  return (
    <div className="p-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {groups.map((g) => {
          const units = stock(g);
          return (
            <div key={g} className="bg-white border border-gray-200 rounded-lg shadow-sm p-4 text-center">
              <p className="font-semibold text-red-600">{g}</p>
              <p className="text-2xl font-bold">{units}</p>
              <Badge tone={units < 3 ? "red" : "blue"}>
                {units === 0 ? "Out of stock" : units < 3 ? "Low" : "Available"}
              </Badge>
              <button type="button" disabled={units === 0} onClick={() => issueUnit(g)}
                className="block mx-auto mt-2 text-sm text-blue-600 disabled:text-gray-400">
                Issue 1 unit
              </button>
            </div>
          );
        })}
      </div>
      <CrudTable title="Donations" addLabel="Add donation" fields={fields} rows={rows} setRows={setRows} />
    </div>
  );
}