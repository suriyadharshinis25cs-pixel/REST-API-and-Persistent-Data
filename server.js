
const express = require("express");
const db = require("./database");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const cors = require("cors");

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json({ limit: "10kb" }));

// Rate limiting
app.use(rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
    message: { error: "Too many requests. Try again later." }
}));

// Home
app.get("/", (req, res) => {
    res.json({ message: "Secure Internship API is running" });
});

// GET internships
app.get("/internships", (req, res) => {
    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(50, Math.max(1, Number(req.query.limit) || 5));
    const offset = (page - 1) * limit;

    const data = db.prepare(
        "SELECT * FROM internships LIMIT ? OFFSET ?"
    ).all(limit, offset);

    const total = db.prepare(
        "SELECT COUNT(*) AS count FROM internships"
    ).get().count;

    res.json({ page, limit, total, data });
});

// GET internship by ID
app.get("/internships/:id", (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id < 1) {
        return res.status(400).json({ error: "Invalid ID" });
    }

    const data = db.prepare(
        "SELECT * FROM internships WHERE id = ?"
    ).get(id);

    if (!data) {
        return res.status(404).json({ error: "Internship not found" });
    }

    res.json(data);
});

// Submit application
app.post("/applications", (req, res) => {
    const { student_name, email, phone, internship_id } = req.body || {};

    if (
        typeof student_name !== "string" ||
        !student_name.trim() ||
        student_name.trim().length > 100 ||
        typeof email !== "string" ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
        typeof phone !== "string" ||
        !/^[0-9]{10}$/.test(phone) ||
        !Number.isInteger(internship_id) ||
        internship_id < 1
    ) {
        return res.status(400).json({
            error: "Please provide valid application details"
        });
    }

    const internship = db.prepare(
        "SELECT id FROM internships WHERE id = ?"
    ).get(internship_id);

    if (!internship) {
        return res.status(404).json({
            error: "Internship not found"
        });
    }

    const result = db.prepare(`
        INSERT INTO applications
        (student_name, email, phone, internship_id)
        VALUES (?, ?, ?, ?)
    `).run(
        student_name.trim(),
        email.trim(),
        phone.trim(),
        internship_id
    );

    res.status(201).json({
        message: "Application submitted successfully!",
        applicationId: result.lastInsertRowid
    });
});

// Error handler
app.use((err, req, res, next) => {
    console.error(err.message);
    res.status(400).json({ error: "Invalid request" });
});

// Start server
app.listen(3000, () => {
    console.log("Secure API running at http://localhost:3000");
});
