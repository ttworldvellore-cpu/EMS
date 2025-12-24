# MySQL Database Setup Guide

Complete guide to set up your Enquiry Management System with MySQL database.

## 📋 Prerequisites

Before starting, ensure you have:
- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **MySQL Server** (v5.7 or higher) - [Download](https://dev.mysql.com/downloads/)
- A MySQL client (MySQL Workbench, command line, or phpMyAdmin)

## 🚀 Step-by-Step Setup

### Step 1: Install MySQL

**Windows:**
1. Download MySQL Installer from https://dev.mysql.com/downloads/installer/
2. Run the installer and choose "Developer Default"
3. Set a root password (remember this!)
4. Complete the installation

**Mac:**
```bash
brew install mysql
brew services start mysql
mysql_secure_installation
```

**Linux (Ubuntu/Debian):**
```bash
sudo apt-get update
sudo apt-get install mysql-server
sudo mysql_secure_installation
```

### Step 2: Create the Database

**Option A: Using MySQL Command Line**

1. Open terminal/command prompt
2. Login to MySQL:
   ```bash
   mysql -u root -p
   ```
3. Enter your MySQL password
4. Run the schema file:
   ```sql
   source /path/to/your/project/database/schema.sql
   ```
   Or manually copy and paste the SQL commands from `database/schema.sql`

**Option B: Using MySQL Workbench**

1. Open MySQL Workbench
2. Connect to your MySQL server
3. Open the file `database/schema.sql`
4. Click "Execute" (lightning bolt icon)

### Step 3: Configure Backend Server

1. Open `backend/server.js`
2. Find the `dbConfig` section (around line 16)
3. Update with your MySQL credentials:

```javascript
const dbConfig = {
  host: 'localhost',           // Usually 'localhost'
  user: 'root',               // Your MySQL username
  password: 'YOUR_ACTUAL_PASSWORD',  // ⚠️ REPLACE WITH YOUR MYSQL PASSWORD
  database: 'enquiry_management',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
};
```

### Step 4: Install Backend Dependencies

1. Open terminal/command prompt
2. Navigate to the backend folder:
   ```bash
   cd backend
   ```
3. Install dependencies:
   ```bash
   npm install
   ```

### Step 5: Start the Backend Server

In the `backend` folder, run:
```bash
npm start
```

You should see:
```
✅ Successfully connected to MySQL database
🚀 Server is running on http://localhost:3001
📡 API available at http://localhost:3001/api
```

### Step 6: Start the Frontend

1. Open a NEW terminal window
2. Navigate to your project root folder
3. The frontend should already be running in Figma Make
4. If you see "Connected to MySQL Database" in green, you're ready! ✅

## 🧪 Testing the Connection

### Test Backend API Directly

Open your browser and visit:
- Health Check: http://localhost:3001/api/health
- Get All Enquiries: http://localhost:3001/api/enquiries

You should see JSON data.

### Test in the Application

1. Click on any category card (TTworld, Talent Tech Manufacturing, etc.)
2. The popup should show enquiries from the database
3. Try adding a new enquiry
4. Try changing the status of an enquiry
5. Check MySQL to verify the data is saved:
   ```sql
   mysql -u root -p
   USE enquiry_management;
   SELECT * FROM enquiries;
   ```

## ⚠️ Common Issues & Solutions

### Issue 1: "Cannot connect to backend API"

**Solutions:**
- Ensure MySQL server is running
- Check if backend server is running (`npm start` in backend folder)
- Verify the port 3001 is not being used by another application
- Check firewall settings

### Issue 2: "Access denied for user"

**Solutions:**
- Verify MySQL username and password in `backend/server.js`
- Ensure the MySQL user has proper permissions:
  ```sql
  GRANT ALL PRIVILEGES ON enquiry_management.* TO 'root'@'localhost';
  FLUSH PRIVILEGES;
  ```

### Issue 3: "Database does not exist"

**Solutions:**
- Run the schema.sql file again
- Manually create the database:
  ```sql
  CREATE DATABASE enquiry_management;
  ```

### Issue 4: "Port 3001 already in use"

**Solutions:**
- Change the port in `backend/server.js`:
  ```javascript
  const PORT = process.env.PORT || 3002; // Change to 3002
  ```
- Update the API URL in `utils/api.ts`:
  ```typescript
  const API_BASE_URL = 'http://localhost:3002/api';
  ```

### Issue 5: CORS Errors

**Solution:**
The backend is already configured to allow CORS from all origins. If you still see errors:
- Clear browser cache
- Try a different browser
- Restart both frontend and backend servers

## 📊 Database Schema

The system uses one main table:

**enquiries table:**
- `id` - Unique identifier (VARCHAR 255)
- `name` - Customer name (VARCHAR 255)
- `email` - Email address (VARCHAR 255)
- `phone` - Phone number (VARCHAR 50)
- `subject` - Enquiry subject (VARCHAR 500)
- `message` - Enquiry message (TEXT)
- `status` - Status (ENUM: new, processing, succeeded, cancelled)
- `category` - Category (ENUM: ttworld, talent-tech-manufacturing, tt-event, thamizhan-matrimony, tt-recruiters)
- `created_at` - Creation timestamp
- `updated_at` - Last update timestamp

## 🔒 Security Notes

**⚠️ IMPORTANT FOR PRODUCTION:**

1. **Never expose database credentials** in frontend code
2. The backend server keeps credentials secure on the server-side
3. For production deployment:
   - Use environment variables for credentials
   - Enable HTTPS
   - Restrict CORS to your domain only
   - Use strong passwords
   - Keep MySQL updated

**Example using environment variables:**
```javascript
// In server.js
const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME || 'enquiry_management',
};
```

Then create a `.env` file:
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_secure_password
DB_NAME=enquiry_management
```

## 📞 Need Help?

If you encounter any issues:

1. Check the backend server console for error messages
2. Check the browser console (F12) for frontend errors
3. Verify MySQL is running: `sudo service mysql status` (Linux) or check Task Manager (Windows)
4. Ensure all dependencies are installed: `npm install` in backend folder

## ✅ Quick Checklist

- [ ] MySQL installed and running
- [ ] Database created using schema.sql
- [ ] Backend server.js configured with correct password
- [ ] Backend dependencies installed (`npm install`)
- [ ] Backend server running (`npm start`)
- [ ] Frontend shows "Connected to MySQL Database"
- [ ] Can add, view, update, and delete enquiries
- [ ] Changes persist after page refresh

**Congratulations! Your enquiry management system is now connected to MySQL! 🎉**
