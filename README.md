# Enquiry Management System - Backend API

This is the backend API server for the Enquiry Management System using Node.js, Express, and MySQL.

## Prerequisites

- Node.js (v14 or higher)
- MySQL Server (v5.7 or higher)
- npm or yarn

## Setup Instructions

### 1. Install MySQL

If you don't have MySQL installed:
- **Windows**: Download from https://dev.mysql.com/downloads/installer/
- **Mac**: `brew install mysql`
- **Linux**: `sudo apt-get install mysql-server`

### 2. Create Database

Run the SQL schema file to create the database and tables:

```bash
mysql -u root -p < ../database/schema.sql
```

Or manually run the SQL commands in MySQL Workbench or command line.

### 3. Configure Database Connection

Edit `server.js` and update the database configuration:

```javascript
const dbConfig = {
  host: 'localhost',        // Your MySQL host
  user: 'root',            // Your MySQL username
  password: 'YOUR_PASSWORD_HERE',  // Your MySQL password
  database: 'enquiry_management',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
};
```

### 4. Install Dependencies

```bash
cd backend
npm install
```

### 5. Start the Server

```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

The server will start on `http://localhost:3001`

## API Endpoints

### Get All Enquiries
```
GET /api/enquiries
```

### Get Single Enquiry
```
GET /api/enquiries/:id
```

### Create New Enquiry
```
POST /api/enquiries
Body: {
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+1234567890",
  "subject": "Subject",
  "message": "Message content",
  "status": "new",
  "category": "ttworld"
}
```

### Update Enquiry Status
```
PATCH /api/enquiries/:id/status
Body: {
  "status": "processing"
}
```

### Delete Enquiry
```
DELETE /api/enquiries/:id
```

### Get Enquiries by Category
```
GET /api/enquiries/category/:category
```

### Get Enquiries by Status
```
GET /api/enquiries/status/:status
```

### Health Check
```
GET /api/health
```

## Testing the API

You can test the API using:
- Postman
- cURL
- Thunder Client (VS Code extension)

Example cURL command:
```bash
curl http://localhost:3001/api/enquiries
```

## Troubleshooting

### Connection Issues
- Ensure MySQL server is running
- Check database credentials in `server.js`
- Verify database exists: `SHOW DATABASES;` in MySQL

### Port Already in Use
- Change the PORT in `server.js` or set environment variable:
  ```bash
  PORT=3002 npm start
  ```

### CORS Errors
- The server is configured to allow all origins
- For production, update CORS settings in `server.js`
