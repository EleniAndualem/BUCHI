# Buchi Pet Finder — Backend API

A Node.js + Express REST API for managing pet listings, customers, and adoption requests for the Buchi assessment. The external pet search integration now uses [TheDogAPI](https://docs.thedogapi.com/docs/intro) because Petfinder API is unavailable.

## Tech Stack
- **Runtime**: Node.js 20
- **Framework**: Express.js
- **Database**: PostgreSQL (Neon)
- **File Uploads**: Multer
- **External API**: TheDogAPI
- **Testing**: Jest + Supertest
- **Containerization**: Docker + Docker Compose

## Quick Start

### 1. Clone & Install
```bash
npm install
```

### 2. Configure Environment
```bash
cp .env.example .env
# Optional: add DOG_API_KEY in .env for higher TheDogAPI limits
```

### 3. Run (Local)
```bash
npm run dev    # Development (with hot reload)
npm start      # Production
```

### 4. Docker (App + PostgreSQL)
```bash
docker-compose up --build
```
The command starts:
- `db` (PostgreSQL 16)
- `app` (Node.js API on port `3001` by default; set `APP_PORT` to change)

### 5. Stop Docker Services
```bash
docker-compose down
```

## Assessor Run Instructions
To run this project exactly as required by the assessment:

```bash
docker-compose up --build
```

API base URL (default): `http://localhost:3001`

Postman API documentation:
- https://documenter.getpostman.com/view/38088025/2sBXqDrhfK

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/create_pet` | Create a pet (multipart form with photos) |
| GET | `/get_pets` | Search pets (local DB + TheDogAPI) |
| POST | `/add_customer` | Add customer (returns existing if phone matches) |
| POST | `/adopt` | Create adoption request |
| GET | `/get_adoption_requests` | Get adoptions by date range |
| POST | `/generate_report` | Generate adoption statistics report |

## Testing
```bash
npm test
```

## Request/Response Notes (Assessment Contract)
- `/get_pets` requires `limit`.
- Multi-select filters are supported with comma-separated values, e.g. `?type=Dog,Cat&age=baby,young&limit=5`.
- `/get_adoption_requests` uses `from_date` and `to_date`.
- `/generate_report` expects `from_date` and `to_date` in the body.
- `/get_pets` response uses `source: "local"` for DB pets and `source: "external"` + `external_provider: "thedogapi"` for externally fetched pets.
- `/get_pets` also returns `source_summary` with `local_count` and `external_count`.

## Environment Variables
- `PORT` - Express server port (default `3000` inside container)
- `DATABASE_URL` - PostgreSQL connection string
- `DATABASE_SSL` - `true` for cloud SSL DBs, `false` for local docker DB
- `DOG_API_KEY` - optional API key for TheDogAPI

## Project Structure
```
├── src/
│   ├── config/         # Database connection & init
│   ├── controllers/    # Request handlers
│   ├── routes/         # Express routes
│   └── services/       # DB + external API logic
├── tests/               # Jest unit tests
├── uploads/             # Uploaded pet photos
├── Dockerfile
├── docker-compose.yml
└── .env.example
```

## Demo Video

[Watch the demo video here](https://drive.google.com/file/d/1Nvw0AJqBY9qQfjbxHmabIsmyLg4OfrZ3/view?usp=sharing)

