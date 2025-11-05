# Project Setup Guide

## Prerequisites

### 1. Java Development Kit (JDK)
- Download and install JDK 17 or higher from: https://adoptium.net/
- Set JAVA_HOME environment variable:
  1. Search for "Environment Variables" in Windows
  2. Under System Variables, click "New"
  3. Variable name: JAVA_HOME
  4. Variable value: Path to your JDK installation (e.g., C:\Program Files\Java\jdk-17)
  5. Add %JAVA_HOME%\bin to Path variable

### 2. MongoDB
- Download and install MongoDB Community Server from: https://www.mongodb.com/try/download/community
- Verify installation:
  1. Open Services app in Windows
  2. Look for "MongoDB" service
  3. Make sure it's running
  4. Default port should be 27017

### 3. Node.js
- Download and install Node.js (v16 or higher) from: https://nodejs.org/
- Verify installation:
  ```bash
  node --version
  npm --version
  ```

## Project Setup

### 1. Clone the Repository
```bash
# Install Git if you haven't already
# Download from: https://git-scm.com/download/win

# Clone the repository
git clone <repository-url>
cd guesthub-gateway-main
```

### 2. Backend Setup
```bash
# Navigate to backend directory
cd backend/guesthub

# Run the application
# For Windows:
./mvnw.cmd spring-boot:run

# For Linux/Mac:
./mvnw spring-boot:run
```

The backend will start on http://localhost:8080

### 3. Frontend Setup
```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

The frontend will start on http://localhost:5173 or http://localhost:5174

## Verification Steps

1. **Check MongoDB Connection**:
   - Backend logs should show successful MongoDB connection
   - No MongoDB-related errors in console

2. **Test Backend**:
   - Visit http://localhost:8080/api/auth/register in browser
   - Should see a response (even if it's an error)

3. **Test Frontend**:
   - Visit http://localhost:5173 or http://localhost:5174
   - Should see the application interface

## Common Issues & Solutions

### MongoDB Connection Issues
- Ensure MongoDB service is running
- Check if port 27017 is available
- Verify MongoDB installation

### Port Already in Use
- Backend: Change port in `application.properties` if 8080 is taken
- Frontend: Will automatically try next available port

### Node Modules Issues
```bash
# If you get node_modules related errors:
rm -rf node_modules
npm install
```

## Testing the Setup

1. **Register a Test User**:
   - Go to /register
   - Create an account with:
     - Name
     - Email
     - Password (min 6 characters)
     - Phone (optional)
     - Role (guest/staff/admin)

2. **Test Login**:
   - Go to /login
   - Use registered email and password
   - Make sure to use correct role

## Development Tools (Recommended)

- VS Code or IntelliJ IDEA for backend development
- VS Code with following extensions for frontend:
  - ESLint
  - Prettier
  - TypeScript and JavaScript extensions