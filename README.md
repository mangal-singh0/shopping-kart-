# AWADH VASTRAM™ - Premium Fashion E-commerce

A luxury fashion e-commerce platform inspired by ZARA's minimalist aesthetic. Built with React, Spring Boot, and MongoDB.

## Features
- **Premium UI**: Minimalist design with Framer Motion animations.
- **Role-Based Access**:
  - **USER**: Shop, Cart, Checkout.
  - **SELLER**: Manage own products and view orders.
  - **ADMIN**: Manage users, roles, and global store analytics.
- **Security**: JWT-based authentication and protected routes.
- **Responsive**: Mobile-first design for all devices.

## Tech Stack
- **Frontend**: React (Vite), Tailwind CSS, Framer Motion, Lucide React.
- **Backend**: Java Spring Boot, Spring Security, MongoDB.
- **Authentication**: JWT (JSON Web Token).

## Setup Instructions

### Prerequisites
- Java 17+
- Node.js (v18+)
- MongoDB (Running locally on `mongodb://localhost:27017/awadhvastram`)

### Backend Setup
1. Navigate to `backend/`
2. Run `./mvnw spring-boot:run` (or use your IDE)
3. The server will start on `http://localhost:8080`

### Frontend Setup
1. Navigate to `frontend/`
2. Run `npm install`
3. Run `npm run dev`
4. Access the site at `http://localhost:5173`

## Docker Deployment (Dokor)

You can run the entire stack (Frontend, Backend, and MongoDB) using Docker Compose:

1. Ensure Docker is installed and running.
2. From the project root, run:
   ```bash
   docker-compose up --build
   ```
3. Access the application:
   - **Frontend**: `http://localhost:80` (or just `http://localhost`)
   - **Backend API**: `http://localhost:8080/api`
   - **MongoDB**: `localhost:27017`

## Default Credentials (Seeded)
Registration is open. Roles can be assigned by the ADMIN.
- **ADMIN**: Create a user and then use MongoDB or a script to set role to `ROLE_ADMIN`.
- **SELLER**: Create a user and have the ADMIN promote them.

## Sample Data (Seed Script)
The backend automatically seeds the necessary Roles on startup. 
To add products, login as a SELLER and use the dashboard.
