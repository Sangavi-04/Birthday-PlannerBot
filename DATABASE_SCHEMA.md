# Database Schema for BirthdayPlannerBot

## Overview
This document outlines the database schema for the BirthdayPlannerBot application, including tables for administrators, users, reviews, and other essential entities.

## Tables

### 1. admins
Stores administrator account information.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | INT | PRIMARY KEY, AUTO_INCREMENT | Unique identifier |
| username | VARCHAR(50) | UNIQUE, NOT NULL | Admin username |
| email | VARCHAR(100) | UNIQUE, NOT NULL | Admin email |
| password_hash | VARCHAR(255) | NOT NULL | Hashed password |
| first_name | VARCHAR(50) | NOT NULL | Admin's first name |
| last_name | VARCHAR(50) | NOT NULL | Admin's last name |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Account creation timestamp |
| last_login | TIMESTAMP | NULL | Last login timestamp |
| is_active | BOOLEAN | DEFAULT TRUE | Account status |

### 2. users
Stores registered user information.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | INT | PRIMARY KEY, AUTO_INCREMENT | Unique identifier |
| first_name | VARCHAR(50) | NOT NULL | User's first name |
| last_name | VARCHAR(50) | NOT NULL | User's last name |
| email | VARCHAR(100) | UNIQUE, NOT NULL | User's email |
| phone | VARCHAR(20) | NOT NULL | User's phone number |
| password_hash | VARCHAR(255) | NOT NULL | Hashed password |
| user_type | ENUM('user', 'admin') | DEFAULT 'user' | Account type |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Registration timestamp |
| updated_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP | Last update timestamp |
| is_active | BOOLEAN | DEFAULT TRUE | Account status |

### 3. reviews
Stores user reviews and ratings.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | INT | PRIMARY KEY, AUTO_INCREMENT | Unique identifier |
| user_id | INT | FOREIGN KEY (users.id) | Reference to user |
| rating | TINYINT | NOT NULL, CHECK (rating BETWEEN 1 AND 5) | Star rating (1-5) |
| review_text | TEXT | NULL | Review content |
| status | ENUM('pending', 'approved', 'hidden') | DEFAULT 'pending' | Review status |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Review creation timestamp |
| updated_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP | Last update timestamp |

### 4. bookings
Stores booking information.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | INT | PRIMARY KEY, AUTO_INCREMENT | Unique identifier |
| user_id | INT | FOREIGN KEY (users.id) | Reference to user |
| event_date | DATE | NOT NULL | Event date |
| event_type | VARCHAR(50) | NOT NULL | Type of event |
| guest_count | INT | NOT NULL | Number of guests |
| budget_range | VARCHAR(50) | NULL | Budget range |
| status | ENUM('pending', 'confirmed', 'completed', 'cancelled') | DEFAULT 'pending' | Booking status |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Booking creation timestamp |
| updated_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP | Last update timestamp |

## API Routes

### Authentication
- `POST /api/admin/login` - Admin login
- `POST /api/admin/logout` - Admin logout

### User Management
- `GET /api/admin/users` - Get all users
- `GET /api/admin/users/:id` - Get specific user
- `PUT /api/admin/users/:id` - Update user
- `DELETE /api/admin/users/:id` - Delete user

### Reviews Management
- `GET /api/admin/reviews` - Get all reviews
- `GET /api/admin/reviews/:id` - Get specific review
- `PUT /api/admin/reviews/:id/approve` - Approve review
- `PUT /api/admin/reviews/:id/hide` - Hide review
- `DELETE /api/admin/reviews/:id` - Delete review

### Analytics
- `GET /api/admin/analytics/users` - User statistics
- `GET /api/admin/analytics/bookings` - Booking statistics
- `GET /api/admin/analytics/reviews` - Review statistics

## Client-Side Storage Structure

Since this is a client-side implementation, data is stored in localStorage with the following structure:

### Users Storage
```javascript
// Key: 'birthdaybot_users'
{
  "user@example.com": {
    "firstName": "John",
    "lastName": "Doe",
    "email": "user@example.com",
    "phone": "1234567890",
    "password": "hashed_password", // In real implementation
    "userType": "user",
    "createdAt": "2023-01-01T00:00:00.000Z"
  },
  "admin@example.com": {
    "firstName": "Admin",
    "lastName": "User",
    "email": "admin@example.com",
    "phone": "0987654321",
    "password": "hashed_password", // In real implementation
    "userType": "admin",
    "createdAt": "2023-01-01T00:00:00.000Z"
  }
}
```

### Current User Storage
```javascript
// Key: 'birthdaybot_current_user'
{
  "email": "admin@example.com",
  "firstName": "Admin",
  "lastName": "User",
  "userType": "admin",
  "phone": "0987654321"
}
```

### Reviews Storage (Future Implementation)
```javascript
// Key: 'birthdaybot_reviews'
[
  {
    "id": 1,
    "userId": "user@example.com",
    "rating": 5,
    "reviewText": "Excellent service!",
    "status": "approved",
    "createdAt": "2023-01-01T00:00:00.000Z"
  }
]
```