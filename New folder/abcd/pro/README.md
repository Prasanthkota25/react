# Leave Management Web App

This workspace contains a starter full-stack application:

- `frontend/`: React app with registration, login, forgot password, and home page UI
- `backend/`: Spring Boot application with MySQL integration and authentication endpoints

## Setup

1. Install Node.js 18+ and Java 17+.
2. In `frontend/`:
   - `npm install`
   - `npm run dev`
3. In `backend/`:
   - update `src/main/resources/application.properties` with your MySQL settings
   - optionally run `schema.sql` in MySQL before starting the app:
     - `mysql -u root -p < backend/schema.sql`
   - run `mvn spring-boot:run`

## Seed data

- Manager: `manager@example.com` / `manager123`
- Employee: `employee@example.com` / `employee123`

## Pages

- `/` → Login
- `/register` → Registration
- `/forgot-password` → Forgot Password
- `/home` → Home dashboard
