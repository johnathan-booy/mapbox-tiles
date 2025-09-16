# Veritree Interview App

A monorepo containing a backend API built with Fastify, TypeScript, and Sequelize ORM connected to a MySQL database.

## Prerequisites

Before running this application, ensure you have the following installed:

- **Docker** (version 20.0 or later)
- **Docker Compose** (version 2.0 or later)
- **Git** (for cloning the repository)

Docker will handle all other dependencies including Node.js, MySQL, and npm packages.

## Getting Started

Follow these steps to run the application in development:

### 1. Clone the repository

```bash
git clone <repository-url>
cd interview-app
```

### 2. Set up environment variables

Create the following environment files:

**`.env` (in root directory)**

```
# Database Configuration
MYSQL_ROOT_PASSWORD=password
MYSQL_DATABASE=veritree_dev
MYSQL_USER=veritree
MYSQL_PASSWORD=password
```

**`be/.env` (in backend directory)**

```
PORT=3000
DB_HOST=db
DB_PORT=3306
DB_USER=veritree
DB_PASSWORD=password
DB_NAME=veritree_dev
```

> **Note**: The root `.env` file is used by Docker Compose for database container configuration, while `be/.env` is used by the API service.

### 3. Start the development environment

#### Backend (API) and Database
```bash
# Start all services
docker-compose up

# Or run in the background
docker-compose up -d
```

This will:

- Pull the MySQL 8.0 Docker image
- Build the Node.js API container
- Install all npm dependencies
- Start both the database and API services
- Set up networking between containers

#### Frontend
```bash
# Navigate to frontend directory
cd fe

# Use correct Node.js version (if using nvm)
nvm use

# Install dependencies
npm ci

# Start development server
npm run dev
```

### 4. Verify the setup

Once the containers are running, test the connectivity:

```bash
# Test API health
curl http://localhost:3000/health
```

## Development Workflow

### Viewing logs

```bash
# View logs for all services
docker-compose logs

# View logs for specific service
docker-compose logs api
docker-compose logs db
```

### Stopping the services

```bash
# Stop all services
docker-compose down
```

### Rebuilding after dependency changes

If you add new npm packages, rebuild the containers:

```bash
# Stop, rebuild, and start
docker-compose down
docker-compose up --build
```

## Available Services

- **API Server**: http://localhost:3000
  - Health check: `GET /health`
- **Frontend**: http://localhost:5173 (Vite dev server)
- **MySQL Database**: localhost:3306

## Technology Stack

- **Backend**: Fastify, TypeScript, Sequelize
- **Frontend**: Vue 3, TypeScript, Vite
- **Database**: MySQL 8.0
- **Development**: Docker, Docker Compose, tsx (TypeScript execution)
- **Code Quality**: ESLint, Prettier

## Troubleshooting

### Container won't start

```bash
# Check container status
docker-compose ps
```

### Port already in use

If port 3000 or 3306 is already in use:

```bash
# Find process using the port
lsof -i :3000
lsof -i :3306

# Kill the process or modify docker-compose.yml ports
kill <PID>
```
