# Restaurant Reservation System - Setup Guide

## Prerequisites

1. **Node.js** (v16 or higher)
2. **MySQL Server** (v8.0 or higher)
3. **npm** or **yarn**

## Step-by-Step Setup

### 1. Database Setup

1. Install MySQL Server if not already installed
2. Start MySQL service
3. Create the database:

```sql
CREATE DATABASE restaurant_db;
```

### 2. Environment Configuration

Create a `.env` file in the `Backend` directory with the following content:

```env
# Database Configuration
DB_HOST=localhost
DB_USER=root
DB_PASS=your_mysql_password_here
DB_NAME=restaurant_db

# Server Configuration
PORT=5005

# JWT Secret
JWT_SECRET=your_jwt_secret_key_here

# Environment
NODE_ENV=development
```

**Important**: Replace `your_mysql_password_here` with your actual MySQL password.

### 3. Quick Setup (Recommended)

Run the automated setup script:

```bash
setup-database.bat
```

This script will:
- Install all dependencies
- Initialize the database with sample data
- Set up all required components

### 4. Start All Services

Run the start script:

```bash
start-all.bat
```

This will start:
- Backend server on http://localhost:5005
- Frontend on http://localhost:5173
- Admin panel on http://localhost:5174

## Manual Setup (Alternative)

If you prefer manual setup:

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

## Testing the Connection

### 1. Test Backend
Visit http://localhost:5005 - you should see "API working"

### 2. Test Frontend
Visit http://localhost:5173 - you should see the restaurant website

### 3. Test Admin Panel
Visit http://localhost:5174 - you should see the admin login page

## Database Verification

After running `init-db.js`, you should have:

1. **Tables** table with 6 sample tables
2. **Products** table with 6 sample menu items
3. **Users** table (empty, for admin authentication)

## Troubleshooting

### Common Issues:

1. **"Database connection failed"**
   - Check if MySQL is running
   - Verify database credentials in `.env`
   - Ensure database `restaurant_db` exists

2. **"Port already in use"**
   - Check if other services are using ports 5005, 5173, or 5174
   - Kill existing processes or change ports

3. **"Module not found" errors**
   - Run `npm install` in the respective directories
   - Check if all dependencies are installed

4. **CORS errors**
   - Backend is configured to allow CORS
   - Check if backend is running on correct port

5. **Image upload issues**
   - Ensure `uploads` directory exists in Backend folder
   - Check file permissions

## Admin Access

Default admin credentials:
- Email: saugatbistro@gmail.com
- Password: saugatbistro123

## API Testing

Test the API endpoints:

```bash
# Test backend health
curl http://localhost:5005

# Test menu items
curl http://localhost:5005/api/product/list

# Test tables
curl http://localhost:5005/api/tables
```

## Next Steps

1. **Add Menu Items**: Use the admin panel to add new menu items
2. **Make Reservations**: Test the reservation system on the frontend
3. **Customize**: Modify the styling and content as needed

## Support

If you encounter issues:
1. Check the console logs in each terminal window
2. Verify all services are running
3. Check the database connection
4. Ensure all environment variables are set correctly 