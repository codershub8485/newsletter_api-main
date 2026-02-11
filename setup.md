# Backend Setup Instructions

## Database Setup

The backend is failing to connect to PostgreSQL. You have two options:

### Option 1: Use SQLite (Easiest for Development)

1. Install SQLite dependencies:
```bash
npm install sqlite3
npm install --save-dev @types/sqlite3
```

2. Update the `.env` file to use SQLite:
```env
# Database Configuration - SQLite
POSTGRES_HOST=localhost
POSTGRES_PORT=5432
POSTGRES_USER=sqlite
POSTGRES_PASSWORD=sqlite
POSTGRES_DB=newsletter_db

# Override for SQLite
DB_TYPE=sqlite
SQLITE_DATABASE=./newsletter.db

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRES_IN=24h

# Email Configuration (Optional for testing)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-app-password

# Application Configuration
PORT=8000
NODE_ENV=development
```

### Option 2: Use PostgreSQL (Recommended for Production)

1. Install PostgreSQL on your system
2. Create a database:
```sql
CREATE DATABASE newsletter_db;
CREATE USER newsletter_user WITH PASSWORD 'your_password';
GRANT ALL PRIVILEGES ON DATABASE newsletter_db TO newsletter_user;
```

3. Update the `.env` file:
```env
# Database Configuration - PostgreSQL
POSTGRES_HOST=localhost
POSTGRES_PORT=5432
POSTGRES_USER=newsletter_user
POSTGRES_PASSWORD=your_password
POSTGRES_DB=newsletter_db

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRES_IN=24h

# Email Configuration (Optional for testing)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-app-password

# Application Configuration
PORT=8000
NODE_ENV=development
```

## Quick Start with SQLite

For fastest setup, use SQLite:

1. Stop the current backend server (Ctrl+C)
2. Install SQLite:
```bash
npm install sqlite3
npm install --save-dev @types/sqlite3
```

3. Update the database configuration in `src/app.module.ts` to support SQLite
4. Restart the server

## Testing the Backend

Once the database is configured, you can test the API endpoints:

1. Start the backend:
```bash
npm run start:dev
```

2. Test health endpoint:
```bash
curl http://localhost:8000/api/health
```

3. Test registration:
```bash
curl -X POST http://localhost:8000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"fullName": "Test User", "email": "test@example.com", "password": "password123", "organizationName": "Test Org"}'
```

## Frontend Integration

Make sure the frontend is configured to connect to the backend:

In `newsletter_frontend/.env`:
```env
VITE_API_URL=http://localhost:8000/api
```

Then start the frontend:
```bash
cd ../newsletter_frontend
npm run dev
```

## Troubleshooting

- **Database Connection Error**: Ensure your database server is running
- **Port Already in Use**: Change the PORT in .env or kill the process using the port
- **Permission Errors**: Ensure the database user has the correct permissions
