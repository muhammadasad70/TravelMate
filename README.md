# TravelMate

A full-stack travel planning and social networking application developed as a Final Year Project (FYP), combining intelligent travel recommendations, collaborative itinerary planning, and travel-related services.

## Features

- User registration and JWT-based authentication
- Traveler and vendor profiles
- AI-powered travel recommendations
- Personalized itinerary planning
- Collaborative group trip planning
- Real-time messaging and group communication
- Social networking and travel posts
- Weather information and event discovery
- Travel service listings and bookings
- Emergency assistance features
- Google and Facebook authentication integrations

## Technology Stack

| Category | Technologies |
|---|---|
| Backend | Go (Golang), Gin |
| Frontend | React Native, Expo, JavaScript |
| Database | PostgreSQL |
| Authentication | JWT, OAuth |
| Communication | REST APIs, WebSockets |
| Containerization | Docker, Docker Compose |
| Media Storage | Cloudinary |
| External APIs | Mistral AI, OpenWeatherMap, PredictHQ, Unsplash |
| Version Control | Git, GitHub |

## System Architecture

```mermaid
flowchart TD
    A[React Native / Expo] --> B[Go / Gin Backend]
    B --> C[Controllers]
    C --> D[Models and Services]
    D --> E[(PostgreSQL)]
    B --> F[WebSocket Communication]
    D --> G[External API Integrations]
    D --> H[Cloudinary]
```

The application uses a modular backend architecture with separate routing, controllers, middleware, models, and services.

## Project Structure

```text
TravelMate/
├── backend/
│   ├── cloudinary/
│   ├── controllers/
│   ├── database/
│   ├── middlewares/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── utils/
│   ├── ws/
│   ├── main.go
│   ├── go.mod
│   ├── Dockerfile
│   └── .env.example
├── frontend/
│   ├── assets/
│   ├── components/
│   ├── config/
│   ├── screens/
│   ├── package.json
│   └── .env.example
├── datasets/
├── docker-compose.yml
├── .env.example
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

- Docker and Docker Compose
- Node.js and npm
- Expo-compatible development environment

### 1. Clone the repository

```bash
git clone https://github.com/muhammadasad70/TravelMate.git
cd TravelMate
```

### 2. Configure environment variables

```bash
cp .env.example .env
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

Generate secure values for `DB_PASSWORD` and `JWT_SECRET`:

```bash
openssl rand -hex 32
```

Run the command separately for each secret and place the generated values in the corresponding environment files.

Docker Compose automatically configures the PostgreSQL connection URL.

External API credentials are required for their corresponding integrations.

### 3. Start the backend

```bash
docker compose up -d --build
```

Check the running services:

```bash
docker compose ps
```

Verify backend availability:

```bash
curl http://localhost:8082/ping
```

Expected response:

```json
{"msg":"pong"}
```

### 4. Start the frontend

```bash
cd frontend
npm ci
npm start
```

Platform-specific commands:

```bash
npm run android
npm run ios
npm run web
```

The default backend URL is `http://localhost:8082` for web and the iOS simulator, and `http://10.0.2.2:8082` for the Android emulator.

Physical devices require additional LAN configuration.

## API Endpoints

Selected backend endpoints:

| Method | Endpoint | Description |
|---|---|---|
| GET | `/ping` | Backend health check |
| POST | `/auth/signup` | User registration |
| POST | `/auth/login` | User authentication |
| GET | `/user/profile/me` | Retrieve authenticated user profile |
| GET | `/user/profile-status` | Check profile completion |
| PUT | `/user/profile` | Update user profile |
| PATCH | `/user/profile/me` | Modify user profile |
| GET | `/vendor/profile/me` | Retrieve vendor profile |
| GET | `/users/:id/profile` | Retrieve public user profile |

Protected endpoints require a valid JWT access token.

## Docker Infrastructure

The Docker Compose configuration provides:

- Multi-stage Go backend image
- PostgreSQL 16 database
- Persistent database storage
- Database health checks
- Service dependency management
- Environment-based configuration
- Localhost-only API port binding

## Backend Engineering Highlights

- Modular REST API architecture
- JWT authentication and authorization middleware
- PostgreSQL database integration
- WebSocket-based communication
- Third-party API integrations
- Containerized development environment
- Environment-based credential management
- Separation of application responsibilities

## Verification Status

The following backend functionality has been manually verified:

- Docker image compilation
- Docker Compose service startup
- PostgreSQL connectivity
- Backend health endpoint
- User registration
- User login
- JWT-protected profile retrieval

Additional application features and external integrations require further runtime verification.

## Security

Sensitive credentials are excluded from version control. Environment templates are provided for local configuration.

Never commit actual `.env` files, API credentials, database passwords, or JWT secrets.

## Project Background

TravelMate was developed as a Computer Science Final Year Project at COMSATS University Islamabad, demonstrating full-stack application development, backend engineering, database management, real-time communication, and external service integration.