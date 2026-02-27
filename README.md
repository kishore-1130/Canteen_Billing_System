# Canteen System

A full-stack web application with a Java Spring Boot backend and a React JS frontend.

## Prerequisites

- **Java JDK 17** (or compatible)
- **Maven** (to build and run the backend)
- **Node.js** and **npm** (to run the React frontend)
- **MySQL** (make sure your database properties are set in `src/main/resources/application.properties`)

## Getting Started

### 1. Starting the Backend (Spring Boot)
The backend is a standard Maven-based Spring Boot application.

Open your terminal, ensure you are in the project root directory (`canteen-system`), and run the following command:

```bash
mvn spring-boot:run
```
Alternatively, you can run the `CanteenApplication.java` main class directly from your IDE.

**Default Port:** The backend server runs by default on `http://localhost:8080`.

### 2. Starting the Frontend (React)
The frontend application is built using React and is located in the `src/canteen-frontend` directory.

Open a **new terminal window**, navigate to the frontend directory, and run the start command:

```bash
cd src/canteen-frontend
npm install   
npm start
```

**Default Port:** The frontend development server runs by default on `http://localhost:3000`. It will usually open in your default browser automatically.
