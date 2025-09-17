# Kitchen365 Project

**Kitchen365** is a full-stack e-commerce application for managing kitchen products.  
It consists of a **NestJS backend server** and a **ReactJS client**. The backend handles APIs, authentication, product management, and the frontend consumes these APIs.

---

## Directory Structure

- **/server**: NestJS backend server
  - Handles REST APIs, authentication, product CRUD, search/filter, etc.
- **/client**: ReactJS frontend
  - User interface for browsing, searching, adding, editing, and deleting products.

---

## Prerequisites

- Node.js (v14+)
- npm or yarn
- [Docker](https://www.docker.com/) (for PostgreSQL database)
- Git

---

## Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Triptiskillz/Kitchen365.git
cd Kitchen365
````

### 2. Configure Environment Variables

Both the server and client have their own `.env` files.

* **Server:**

```bash
cd server
cp .env.sample .env
# Update database credentials, JWT_SECRET, and other required variables.
```

* **Client:**

```bash
cd client
cp .env.sample .env
# Update API URL if needed (default is usually http://localhost:3000)
```

---

## Backend Server

### Install Dependencies

```bash
cd server
npm install
```

### Running the Server

```bash
npm run start:dev
```

This will start the server on `http://localhost:3000` by default.

### Available Scripts

* `npm run start` - Runs the server in production mode.
* `npm run start:dev` - Runs the server in development mode with hot reload.
* `npm run test` - Run tests (if implemented).
* `npm run build` - Build the production-ready server.

---

## Frontend Client

### Install Dependencies

```bash
cd client
npm install
```

### Running the Client

```bash
npm start
```

The React development server will open at `http://localhost:3001` (or the port defined in `.env`).
It will automatically connect to the backend API defined in `.env`.

---

## Docker Setup (PostgreSQL)

To run PostgreSQL via Docker:

1. Ensure Docker is installed.
2. A `docker-compose.yml` is included for easy setup:

```bash
docker-compose up --build
```

This will start a PostgreSQL container with default credentials from the `.env` file.
Make sure the server `.env` matches the database settings in the Docker Compose file.

---

## Features

* Full CRUD for products (Create, Read, Update, Delete)
* JWT-based authentication
* Search and filter products by name, description, and price
* Responsive React frontend
* Modal-based UI for adding/editing/deleting products
* Client-side validation for product inputs


