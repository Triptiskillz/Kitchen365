# Kitchen365 Project

Kitchen365 is a full-stack application composed of a NestJS-based backend server and a client-side application.

---

## Directory Structure

- **/server**: Contains the backend server built with NestJS (handles APIs, authentication, product management, etc.).
- **/client**: Contains the client-side application.

---

## Prerequisites

- Node.js (v14+)
- PostgreSQL (or your chosen database for the server)

---

## Setup

### Clone the Repository

```bash
git clone <repository-url>
cd Kitchen365
```

### Configure Environment Variables

Both the server and client have their own environment files.

- **Server:**

  ```bash
  cd server
  cp .env.sample .env
  # Update the .env file with your database credentials, JWT secret, etc.
  ```

- **Client:**

  ```bash
  cd ../client
  cp .env.sample .env
  # Update the .env file if necessary (e.g., API URL).
  ```

---

## Server

### Install Dependencies

```bash
cd server
npm install
```

### Database Setup (If Applicable)

```bash
npm run migrate
```

### Running the Server

- **Development Mode:**

  ```bash
  npm run start:dev
  ```

- **Production Mode:**

  ```bash
  npm run start
  ```

### Additional Scripts

- **Lint**: `npm run lint`
- **Test**: `npm run test`

---

## Client

### Install Dependencies

```bash
cd client
npm install
```

### Running the Application

Start the development server:

```bash
npm start
```

The client application will use the API URL specified in the `.env` file (default is usually pointing to the server running at `http://localhost:3000`).

### Additional Scripts

- **Build**: `npm run build`
- **Test**: `npm run test`

---
