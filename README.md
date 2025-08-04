# Restaurant Reservation System

A full-stack restaurant reservation system with admin panel for menu management.

## Features

- Customer reservation system
- Admin panel for menu management
- Real-time menu updates
- Table management
- Contact form handling
- Database integration with MySQL

## Prerequisites

- Node.js (v16 or higher)
- MySQL Server
- npm or yarn

## Quick Setup

### 1. Database Setup

First, ensure MySQL is installed and running. Then create the database:

```sql
CREATE DATABASE restaurant_db;
```

### 2. Environment Configuration

Create a `.env` file in the `Backend` directory with the following content:

```env
# Database Configuration
DB_HOST=localhost
DB_USER=root
DB_PASS=your_password_here
DB_NAME=restaurant_db

# Server Configuration
PORT=5005

# JWT Secret
JWT_SECRET=your_jwt_secret_key_here

# Environment
NODE_ENV=development
```

### 3. Quick Setup

Run the setup script to install dependencies and initialize the database:

```bash
setup-database.bat
```

### 4. Start All Services

Run the start script to launch all services:

```bash
start-all.bat
```

## Services

- **Backend**: http://localhost:5005
- **Frontend**: http://localhost:5173
- **Admin Panel**: http://localhost:5174

## Manual Setup (Alternative)

If you prefer to set up manually:

### Backend Setup
```bash
cd Backend
npm install
node init-db.js
npm start
```

### Frontend Setup
```bash
cd Frontend
npm install
npm run dev
```

### Admin Panel Setup
```bash
cd Admin/saugat
npm install
npm run dev
```

## Database Schema

The system includes the following tables:
- **Products**: Menu items with name, price, description, category, and image
- **Reservations**: Customer reservations with contact details and table assignment
- **Tables**: Available tables with capacity and status
- **Users**: Admin users for authentication
- **Contacts**: Contact form submissions

## API Endpoints

### Products
- `GET /api/product/list` - Get all menu items
- `POST /api/product/add` - Add new menu item (admin only)

### Reservations
- `GET /api/reservations` - Get all reservations (admin only)
- `POST /api/reservations` - Create new reservation

### Tables
- `GET /api/tables` - Get all tables
- `POST /api/tables` - Add new table (admin only)

## Troubleshooting

1. **Database Connection Issues**: Ensure MySQL is running and credentials are correct
2. **Port Conflicts**: Check if ports 5005, 5173, or 5174 are already in use
3. **CORS Issues**: Backend is configured to allow CORS from frontend origins
4. **Image Upload Issues**: Ensure the `uploads` directory exists in the backend

## Development

The system uses:
- **Backend**: Node.js, Express, Sequelize, MySQL
- **Frontend**: React, Vite, Tailwind CSS
- **Admin**: React, Vite, Tailwind CSS