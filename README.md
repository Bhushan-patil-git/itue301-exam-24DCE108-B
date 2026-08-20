# Hospital Appointment System

A React and Express hospital appointment system with React Router, REST APIs, and a separate MongoDB/Mongoose implementation.

## Repository Name

For submission, make the public GitHub repository name:

```text
itue301-exam-24DCE108-B
```

## Project Structure

```text
frontend/
  src/
  index.html
  package.json
backend/
  models/
  server.js
  mongo-server.js
  package.json
.env.example
.gitignore
README.md
```

## Setup

Install dependencies in both applications:

```bash
cd frontend
npm install
cd ../backend
npm install
```

Copy `.env.example` to `backend/.env` and update `MONGO_URI` if needed.
Do not commit `backend/.env`; only commit `.env.example`.

## Run the frontend

```bash
cd frontend
npm run dev
```

The frontend runs at `http://localhost:5173`.

## Run the in-memory REST API

```bash
cd backend
npm start
```

The API runs at `http://localhost:5000`.

`npm start` is equivalent to `node server.js`.

## Run the MongoDB API

Make sure MongoDB is running, then:

```bash
cd backend
npm run mongo-server
```

The MongoDB API runs at `http://localhost:5001`.

## MongoDB endpoints

- `POST /api/v1/mongo/patients`
- `POST /api/v1/mongo/doctors`
- `POST /api/v1/mongo/appointments`
- `GET /api/v1/mongo/appointments`
