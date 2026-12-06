
# Secure Internship Portal

## Project Overview
A full-stack internship portal that allows students to
view internships and submit applications securely.

## Technologies Used
- HTML
- CSS
- JavaScript
- Node.js
- Express.js
- SQLite Database

## Features
- View available internships
- Search and view internship details
- Submit student applications
- Input validation
- Secure API
- Rate limiting
- Health check
- Request logging

## API Endpoints

| Method | Endpoint | Description |
| GET | / | API status |
| GET | /health | Server and database health |
| GET | /internships | View internships |
| GET | /internships/:id | View internship by ID |
| POST | /applications | Submit application |

## Installation

1. Clone the repository.
2. Install dependencies:

npm install

3. Start the server:

node server.js

4. Open:

http://localhost:3000

## Health Check

http://localhost:3000/health

## Security
- Helmet security headers
- Rate limiting
- Input validation
- Parameterized SQL queries
- JSON request size limit

## Project Status
Development and testing completed locally.
