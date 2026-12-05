
const express = require("express");
const db = require("./database");

const app = express();
app.use(express.json());

// Input validation
app.use((req, res, next) => {
    if (req.method === "POST" || req.method === "PUT") {
        if (!req.is("application/json")) {
            return res.status(415).json({ error: "JSON required" });
        }
    }
    next();
});

// Home
app.get("/", (req, res) => {
    res.json({ message: "Internship API is running" });
});

// GET with pagination
app.get("/internships", (req, res) => {
    const page = Number(req.query.page || 1);
    const limit = Number(req.query.limit || 5);

    if (!Number.isInteger(page) || page < 1 ||
        !Number.isInteger(limit) || limit < 1 || limit > 100) {
        return res.status(400).json({ error: "Invalid page or limit" });
    }

    const offset = (page - 1) * limit;
    const data = db.prepare(
        "SELECT * FROM internships LIMIT ? OFFSET ?"
    ).all(limit, offset);

    const total = db.prepare(
        "SELECT COUNT(*) AS count FROM internships"
    ).get().count;

    res.json({ page, limit, total, data });
});

// GET by ID
app.get("/internships/:id", (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id < 1)
        return res.status(400).json({ error: "Invalid ID" });

    const data = db.prepare(
        "SELECT * FROM internships WHERE id=?"
    ).get(id);

    if (!data) return res.status(404).json({ error: "Not found" });
    res.json(data);
});

// POST
app.post("/internships", (req, res) => {
    const { company, role, location } = req.body || {};

    if (![company, role, location].every(
        value => typeof value === "string" && value.trim()
    )) {
        return res.status(400).json({ error: "All fields are required" });
    }

    const result = db.prepare(
        "INSERT INTO internships (company, role, location) VALUES (?, ?, ?)"
    ).run(company.trim(), role.trim(), location.trim());

    res.status(201).json({
        id: result.lastInsertRowid,
        company: company.trim(),
        role: role.trim(),
        location: location.trim()
    });
});

// PUT
app.put("/internships/:id", (req, res) => {
    const id = Number(req.params.id);
    const { company, role, location } = req.body || {};

    if (!Number.isInteger(id) || id < 1)
        return res.status(400).json({ error: "Invalid ID" });

    if (![company, role, location].every(
        value => typeof value === "string" && value.trim()
    )) {
        return res.status(400).json({ error: "All fields are required" });
    }

    const result = db.prepare(
        "UPDATE internships SET company=?, role=?, location=? WHERE id=?"
    ).run(company.trim(), role.trim(), location.trim(), id);

    if (!result.changes)
        return res.status(404).json({ error: "Not found" });

    res.json({ message: "Updated successfully" });
});

// DELETE
app.delete("/internships/:id", (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id < 1)
        return res.status(400).json({ error: "Invalid ID" });

    const result = db.prepare(
        "DELETE FROM internships WHERE id=?"
    ).run(id);

    if (!result.changes)
        return res.status(404).json({ error: "Not found" });

    res.json({ message: "Deleted successfully" });
});

app.use((err, req, res, next) => {
    res.status(400).json({ error: "Invalid request" });
});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
