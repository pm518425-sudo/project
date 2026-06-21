# Landing Page Starter

This project gives you a simple landing page stack with:

- `backend/`: Java Spring Boot REST API
- `frontend/`: React + Vite frontend
- `postgres`: PostgreSQL database via Docker Compose

## What it does

The backend seeds one landing page record with the slug `home`.
The frontend requests `/api/landing-pages/home` and renders the hero content from the API, with a local fallback if the backend is unavailable.

## Project structure

```text
backend/   Spring Boot API + JPA + PostgreSQL config
frontend/  React landing page UI
docker-compose.yml
```

## Prerequisites

For local development outside Docker:

- Java 17+
- Maven 3.9+
- Node.js 20+
- npm 10+
- PostgreSQL 16+

This machine did not currently have `java`, `mvn`, `node`, or `npm` available on `PATH` when the project was scaffolded, so the code was prepared but not built locally yet.

## Run with Docker

From the project root:

```bash
docker compose up --build
```

Then open:

- Frontend: `http://localhost:3000`
- Backend API: `http://localhost:8080/api/landing-pages/home`

## Run locally

### 1. Start PostgreSQL

Create a database and user that match the defaults in `backend/src/main/resources/application.properties`:

- Database: `landingpage_db`
- User: `landingpage_user`
- Password: `landingpage_password`

You can also override them with environment variables:

```bash
SPRING_DATASOURCE_URL
SPRING_DATASOURCE_USERNAME
SPRING_DATASOURCE_PASSWORD
```

### 2. Start the backend

```bash
cd backend
mvn spring-boot:run
```

### 3. Start the frontend

```bash
cd frontend
npm install
npm run dev
```

Then open `http://localhost:5173`.

The Vite dev server proxies `/api` requests to `http://localhost:8080`.

## Main API endpoint

```http
GET /api/landing-pages/home
```

Example response:

```json
{
  "eyebrow": "Spring Boot + React + PostgreSQL",
  "headline": "Launch your product with a landing page that already feels production-ready.",
  "subheading": "This starter gives you a modern React frontend, a Java Spring Boot API, and PostgreSQL persistence so you can start customizing instead of scaffolding.",
  "primaryCta": {
    "label": "Start Building",
    "url": "#features"
  }
}
```
