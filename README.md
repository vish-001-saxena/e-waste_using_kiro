# E-Waste Management Portal

Full-stack web application for managing e-waste collection with three user roles: Customer, Collector, and Company.

## Features

- User authentication with role-based access
- Customer: Book pickups, track status in real-time
- Collector: View assigned pickups, update status, route planning
- Company: Manage rates, dispatch collected items, calculate payments

## Tech Stack

- Frontend: React.js with React Router
- Backend: Node.js with Express
- Database: MongoDB
- Authentication: JWT

## Setup

1. Install dependencies:
```bash
npm install
cd client && npm install
```

2. Start MongoDB

3. Start backend:
```bash
npm run dev
```

4. Start frontend:
```bash
npm run client
```

5. Access at http://localhost:3000

## API Endpoints

- POST /api/auth/register - Register user
- POST /api/auth/login - Login user
- POST /api/pickups - Create pickup
- GET /api/pickups/:id - Get pickup details
- PATCH /api/pickups/:id/status - Update status
- POST /api/pickups/:id/dispatch - Dispatch pickup
- GET /api/rates - Get all rates
- PUT /api/rates/:category - Update rate
"# e-waste_using_kiro" 
