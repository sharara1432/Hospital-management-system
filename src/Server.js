import express from "express";
import cors from "cors";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 5000;
const DATA_FILE = path.join(__dirname, "JSON", "Patients.json");

app.use(cors());
app.use(express.json());

const readPatients = () => JSON.parse(fs.readFileSync(DATA_FILE, "utf-8"));
const writePatients = (data) =>
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));

// Get all patients
app.get("/api/patients", (req, res) => {
  try {
    res.json(readPatients());
  } catch (err) {
    res.status(500).json({ error: "Could not read Patients.json" });
  }
});

// Get one patient
app.get("/api/patients/:id", (req, res) => {
  const patient = readPatients().find((p) => String(p.id) === req.params.id);
  if (!patient) return res.status(404).json({ error: "Patient not found" });
  res.json(patient);
});

// Add a patient
app.post("/api/patients", (req, res) => {
  const patients = readPatients();
  const newPatient = { id: Date.now(), ...req.body };
  patients.push(newPatient);
  writePatients(patients);
  res.status(201).json(newPatient);
});

// Update a patient
app.put("/api/patients/:id", (req, res) => {
  const patients = readPatients();
  const index = patients.findIndex((p) => String(p.id) === req.params.id);
  if (index === -1) return res.status(404).json({ error: "Patient not found" });
  patients[index] = { ...patients[index], ...req.body };
  writePatients(patients);
  res.json(patients[index]);
});

// Delete a patient
app.delete("/api/patients/:id", (req, res) => {
  const patients = readPatients();
  const filtered = patients.filter((p) => String(p.id) !== req.params.id);
  if (filtered.length === patients.length)
    return res.status(404).json({ error: "Patient not found" });
  writePatients(filtered);
  res.json({ success: true });
});

app.listen(PORT, () => console.log(`Patients server running on port ${PORT}`));