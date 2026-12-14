# Fast Results Backend

A Node.js and Express API for the Fast Results exam-evaluation prototype. It stores submitted student results in MongoDB and exposes evaluation and ranking endpoints.

## Stack

- Node.js
- Express 5
- MongoDB
- Mongoose
- dotenv
- CORS

## Setup

1. Install a current LTS version of Node.js.
2. Clone the repository and install dependencies:

```bash
git clone https://github.com/joyghatak/Fast-Results-Backend.git
cd Fast-Results-Backend
npm install
```

3. Create a local `.env` file:

```env
MONGODB_URI=your_mongodb_connection_string
PORT=5500
```

Never commit the real connection string or any database credentials.

4. Start the API:

```bash
npm start
```

For development with automatic restarts:

```bash
npm run dev
```

The API listens on port `5500` by default, or on the port supplied through `PORT`.

## API

### Health check

`GET /api/health`

Returns a basic service health response.

### Evaluate and save an answer set

`POST /api/evaluate`

Accepts JSON containing `name`, `roll`, and answer fields `q1` through `q6`. The API calculates per-question marks, stores the result, and returns the saved record.

Example request shape:

```json
{
  "name": "Example Student",
  "roll": "ROLL-001",
  "q1": "Explain time and space complexity",
  "q2": "A binary search tree stores ordered values",
  "q3": "A stack follows LIFO"
}
```

### Rankings

`GET /api/rankings`

Returns saved results ordered by total marks, with earlier submissions used as the tie-breaker.

## Scoring Method — Important

The current implementation is a **keyword-counting prototype**, not an AI-based semantic grading model. It checks each answer for configured keywords, awards one point per matched keyword, and caps each question at five marks.

This approach can miss correct answers expressed differently and can reward keyword presence without understanding. It must not be used as the sole basis for consequential academic grading. Human review and a validated rubric are required.

## Frontend

The companion browser interface is maintained in [Fast Results](https://github.com/joyghatak/Fast-Results).

## Security and Privacy

- Keep `.env` out of version control.
- Do not store real student records in a public demo database.
- Restrict CORS to trusted frontend origins before deployment.
- Add authentication, authorization, input validation, rate limiting, and appropriate access controls before exposing this API publicly.
- Use synthetic data for demonstrations.

## Current Scope

This repository documents the API currently present in `server.js`. Production deployment, robust grading, and security hardening should be treated as future work rather than completed capabilities.
