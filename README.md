# REST-API-and-Persistent-Data
Internship Management REST API using Node.js and Express
# REST API and Persistent Data

## Project Description
A REST API for managing internship records using Node.js, Express.js and SQLite.

## Technologies Used
- Node.js
- Express.js
- SQLite
- better-sqlite3

## Installation

1. Clone the repository.
2. Install dependencies:

```bash
npm install
```

3. Start the server:

```bash
node server.js
```

Server URL: http://localhost:3000

## Database Schema

Table: internships

| Column | Type |
|---|---|
| id | INTEGER |
| company | TEXT |
| role | TEXT |
| location | TEXT |

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /internships | List all records |
| GET | /internships/:id | View one record |
| POST | /internships | Create record |
| PUT | /internships/:id | Update record |
| DELETE | /internships/:id | Delete record |

## Sample JSON

```json
{
  "company": "Google",
  "role": "Python Developer",
  "location": "Chennai"
}
```

## Pagination

Example:

`GET /internships?page=1&limit=5`

## Validation
Required fields: company, role and location.

## Author
Internship Project
