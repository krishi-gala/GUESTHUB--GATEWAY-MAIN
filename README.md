# Guest Hub Gateway

A full-stack application for guest and staff management built with Spring Boot and React.

## Features

- User authentication (register/login)
- Role-based access control (guest, staff, admin)
- Frontend built with React + Vite + TypeScript
- Backend built with Spring Boot
- MongoDB database

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- Java Development Kit (JDK 17 or higher)
- MongoDB

### Backend Setup

```bash
cd backend/guesthub
./mvnw spring-boot:run
```

The backend will start on http://localhost:8080

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The frontend will start on http://localhost:5173

## Technologies Used

### Frontend
- React
- TypeScript
- Vite
- Shadcn/ui
- TailwindCSS

### Backend
- Spring Boot
- Spring Security
- MongoDB
- Java