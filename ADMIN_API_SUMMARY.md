# Admin Dashboard API Summary

## Folder Structure
```
birthdayplannerbot/
├── admin/
│   ├── admin-login.php
│   ├── admin-dashboard.php
│   ├── customers.php
│   ├── reviews.php
│   ├── db-settings.php
│   ├── edit-customer.php
│   ├── logout.php
│   ├── admin_session_check.php
│   └── api/
│       ├── api_utils.php
│       ├── customers.php
│       ├── reviews.php
│       └── db-settings.php
├── database/
│   └── db_connection.php
└── php/
    ├── database.sql (updated)
    └── config.php
```

## Database Schema Updates

### New Tables
1. **admins** - Stores admin account information
2. **reviews** - Stores user reviews and ratings

### Updated database.sql
- Added admins table with fields: id, username, email, password, fullname, role, last_login, created_at, is_active
- Added reviews table with fields: id, user_id, rating, review_text, status, created_at, updated_at
- Added sample admin user
- Added indexes for better performance

## API Routes

### Customer Management API (`/admin/api/customers.php`)
- **GET /admin/api/customers.php** - Get all customers with pagination and search
- **GET /admin/api/customers.php?id={id}** - Get specific customer
- **POST /admin/api/customers.php** - Create new customer
- **PUT /admin/api/customers.php** - Update customer
- **DELETE /admin/api/customers.php?id={id}** - Delete customer

### Review Management API (`/admin/api/reviews.php`)
- **GET /admin/api/reviews.php** - Get all reviews with pagination and filtering
- **GET /admin/api/reviews.php?id={id}** - Get specific review
- **POST /admin/api/reviews.php** - Create new review
- **PUT /admin/api/reviews.php** - Update review
- **DELETE /admin/api/reviews.php?id={id}** - Delete review

### Database Settings API (`/admin/api/db-settings.php`)
- **GET /admin/api/db-settings.php** - Get database statistics
- **POST /admin/api/db-settings.php** - Perform database operations (backup, optimize, clear logs)

## Admin Pages

### Authentication
- **admin-login.php** - Admin login page with email/password authentication
- **admin-session-check.php** - Session validation for protected pages
- **logout.php** - Admin logout functionality

### Dashboard
- **admin-dashboard.php** - Main dashboard with statistics and navigation
- **customers.php** - Customer management with search, pagination, and actions
- **reviews.php** - Review management with filtering and moderation
- **db-settings.php** - Database settings (super admin only)
- **edit-customer.php** - Edit customer details

## Features Implemented

### Admin Authentication
- Secure login with session management
- Role-based access control (admin/super_admin)
- Password hashing
- Session timeout handling

### Customer Management
- View all customers in a searchable table
- Add, edit, delete customers
- Enable/disable customer accounts
- Search and filter functionality
- Pagination for large datasets
- Sorting by columns

### Review Management
- View all reviews with user information
- Approve, hide, or delete reviews
- Filter by status (pending, approved, hidden)
- Sort by rating, date, or user
- Pagination for large datasets

### Database Settings
- Database statistics display
- Backup functionality
- Optimization tools
- Log management
- Restricted to super admins

### API Features
- RESTful API design
- JSON response format
- Error handling
- Input validation
- Authentication checking
- CORS support

## Security Features
- Password hashing using PHP's password_hash()
- Session-based authentication
- SQL injection prevention with prepared statements
- XSS prevention with input sanitization
- Role-based access control
- CSRF protection (forms)
- Secure session management

## Frontend Features
- Responsive design
- Modern UI with consistent styling
- Interactive tables with sorting
- Form validation
- Success/error messaging
- Pagination controls
- Search functionality
- Modal confirmations for destructive actions

## How to Access

1. Navigate to `admin/admin-login.php`
2. Use default admin credentials:
   - Email: admin@example.com
   - Password: password
3. Access different sections through the dashboard navigation

## API Usage Examples

### Get Customers
```bash
curl -X GET "http://yoursite.com/admin/api/customers.php?page=1&per_page=10"
```

### Create Customer
```bash
curl -X POST "http://yoursite.com/admin/api/customers.php" \
  -H "Content-Type: application/json" \
  -d '{"fullname":"John Doe","email":"john@example.com","phone":"1234567890","password":"password123"}'
```

### Update Review Status
```bash
curl -X PUT "http://yoursite.com/admin/api/reviews.php" \
  -H "Content-Type: application/json" \
  -d '{"id":1,"status":"approved"}'
```

## Requirements
- PHP 7.0 or higher
- MySQL 5.6 or higher
- PDO extension enabled
- Session support enabled