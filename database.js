const Database = require("better-sqlite3");

const db = new Database("internships.db");

db.exec(`
CREATE TABLE IF NOT EXISTS internships (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    company TEXT NOT NULL,
    role TEXT NOT NULL,
    location TEXT NOT NULL
);
`);

module.exports = db;
