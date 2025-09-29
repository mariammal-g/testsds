# Trivent Middleware API

A secure Laravel API application with JWT authentication, user management, and role-based access control.

## Features

- **JWT Authentication** with remember me functionality
- **Login Attempt Limiting** - Maximum 5 attempts per 24 hours per IP/email combination
- **User Management** with CRUD operations
- **Role-based Access Control** with user-role mapping
- **Email System** with welcome and password reset emails
- **Swagger API Documentation** with comprehensive annotations
- **Docker Support** with MySQL and MailHog
- **High Security** with proper validation and middleware
- **Pacific Time (PT) Timezone** support

## Technology Stack

- **Laravel 12** (Latest version)
- **JWT Authentication** (tymon/jwt-auth)
- **Swagger Documentation** (darkaonline/l5-swagger)
- **Docker** with MySQL 8.0 and MailHog
- **PHP 8.2**

## Project Structure

```
Middleware/
├── docker/
│   ├── mysqlconf/
│   │   └── my.cnf
├── src/
│   ├── app/
│   │   ├── Http/Controllers/
│   │   │   ├── AuthController.php
│   │   │   ├── UserController.php
│   │   │   └── Controller.php
│   │   ├── Mail/
│   │   │   ├── WelcomeMail.php
│   │   │   └── ResetPasswordMail.php
│   │   └── Models/
│   │       ├── User.php
│   │       ├── Role.php
│   │       └── UserRoleMapping.php
│   ├── database/
│   │   ├── migrations/
│   │   └── seeders/
│   ├── resources/
│   │   └── views/
│   │       └── emails/
│   ├── routes/
│   │   └── api.php
│   └── config/
├── docker-compose.yml
├── Dockerfile
└── README.md
```

## Database Schema

### Users Table
- `id` (Primary Key)
- `first_name` (VARCHAR)
- `last_name` (VARCHAR)
- `email` (VARCHAR, Unique)
- `password` (VARCHAR, Hashed)
- `status` (BOOLEAN)
- `email_verified_at` (TIMESTAMP)
- `created_by` (BIGINT)
- `modified_by` (BIGINT)
- `created_at` (TIMESTAMP)
- `updated_at` (TIMESTAMP)
- `deleted_at` (TIMESTAMP, Soft Delete)

### Roles Table
- `id` (Primary Key)
- `name` (VARCHAR, Unique)
- `description` (VARCHAR)
- `created_at` (TIMESTAMP)
- `updated_at` (TIMESTAMP)

### User Role Mapping Table
- `id` (Primary Key)
- `user_id` (BIGINT, Foreign Key)
- `role_id` (BIGINT, Foreign Key)
- `created_at` (TIMESTAMP)
- `updated_at` (TIMESTAMP)

## API Endpoints

### Authentication Endpoints

#### POST `/api/auth/login`
Login with email and password.

**Request Body:**
```json
{
    "email": "user@example.com",
    "password": "password123",
    "remember_me": false
}
```

**Response:**
```json
{
    "status": 200,
    "message": "Login successful",
    "data": {
        "user": {...},
        "token": "jwt_token_here",
        "expires_in": 3600
    }
}
```

**Failed Login Response (with attempt tracking):**
```json
{
    "status": 401,
    "message": "Invalid credentials",
    "details": {
        "attempts_remaining": 4,
        "attempts_made": 1
    }
}
```

**Too Many Attempts Response:**
```json
{
    "status": 429,
    "message": "Too many login attempts. Account temporarily locked.",
    "details": {
        "attempts_made": 5,
        "blocked_until": "2025-09-06T05:00:00.000000Z",
        "remaining_time": 1440,
        "remaining_time_formatted": "24h 0m",
        "suggestion": "Please use the forgot password feature to reset your password."
    }
}
```

#### GET `/api/auth/me`
Get current authenticated user information.

**Headers:** `Authorization: Bearer {token}`

#### POST `/api/auth/forgot-password`
Send password reset email.

**Request Body:**
```json
{
    "email": "user@example.com"
}
```

#### POST `/api/auth/verify-token`
Verify password reset token.

**Request Body:**
```json
{
    "token": "reset_token_here"
}
```

#### POST `/api/auth/setup-password`
Set new password using reset token.

**Request Body:**
```json
{
    "token": "reset_token_here",
    "password": "newpassword123",
    "password_confirmation": "newpassword123"
}
```

#### POST `/api/auth/update-email`
Update user email.

**Request Body:**
```json
{
    "email": "newemail@example.com"
}
```

#### POST `/api/auth/update-password`
Update user password.

**Request Body:**
```json
{
    "current_password": "currentpassword",
    "password": "newpassword123",
    "password_confirmation": "newpassword123"
}
```

#### POST `/api/auth/update-name`
Update user name.

**Request Body:**
```json
{
    "first_name": "John",
    "last_name": "Doe"
}
```

### User Management Endpoints

#### GET `/api/users`
Get all users except current user with pagination and search.

**Headers:** `Authorization: Bearer {token}`

**Query Parameters:**
- `page` (optional): Page number (default: 1)
- `per_page` (optional): Number of items per page (default: 10)
- `search` (optional): Search by name or email

**Example Request:**
```
GET /api/users?page=1&per_page=10&search=john
```

**Response:**
```json
{
    "status": 200,
    "message": "Users retrieved successfully",
    "data": {
        "current_page": 1,
        "data": [
            {
                "id": 2,
                "first_name": "John",
                "last_name": "Doe",
                "email": "john@example.com",
                "status": true,
                "email_verified_at": "2025-09-05T12:00:00.000000Z",
                "created_at": "2025-09-05T12:00:00.000000Z",
                "updated_at": "2025-09-05T12:00:00.000000Z",
                "roles": [
                    {
                        "id": 1,
                        "name": "User",
                        "description": "Regular user role"
                    }
                ]
            }
        ],
        "first_page_url": "http://localhost:8000/api/users?page=1",
        "from": 1,
        "last_page": 5,
        "last_page_url": "http://localhost:8000/api/users?page=5",
        "links": [...],
        "next_page_url": "http://localhost:8000/api/users?page=2",
        "path": "http://localhost:8000/api/users",
        "per_page": 10,
        "prev_page_url": null,
        "to": 10,
        "total": 50
    }
}
```

#### GET `/api/roles`
Get all available roles.

**Headers:** `Authorization: Bearer {token}`

**Response:**
```json
{
    "status": 200,
    "message": "Roles retrieved successfully",
    "data": [
        {
            "id": 1,
            "name": "Admin",
            "description": "Administrator role",
            "created_at": "2025-09-05T12:00:00.000000Z",
            "updated_at": "2025-09-05T12:00:00.000000Z"
        },
        {
            "id": 2,
            "name": "User",
            "description": "Regular user role",
            "created_at": "2025-09-05T12:00:00.000000Z",
            "updated_at": "2025-09-05T12:00:00.000000Z"
        },
        {
            "id": 3,
            "name": "Moderator",
            "description": "Moderator role",
            "created_at": "2025-09-05T12:00:00.000000Z",
            "updated_at": "2025-09-05T12:00:00.000000Z"
        }
    ]
}
```

#### POST `/api/users`
Create a new user.

**Request Body:**
```json
{
    "first_name": "John",
    "last_name": "Doe",
    "email": "john@example.com",
    "role": 1,
    "status": true,
    "send_welcome_email": true
}
```

#### GET `/api/users/{id}`
Get user by ID.

#### PUT `/api/users/{id}`
Update user.

**Request Body:**
```json
{
    "first_name": "John",
    "last_name": "Doe",
    "email": "john@example.com",
    "role": 1,
    "status": true,
    "send_welcome_email": false
}
```

#### PUT `/api/users/{id}/password`
Update user password and reset login attempts.

**Headers:** `Authorization: Bearer {token}`

**Request Body:**
```json
{
    "password": "newpassword123",
    "password_confirmation": "newpassword123"
}
```

**Response:**
```json
{
    "status": 200,
    "message": "Password updated successfully"
}
```

#### DELETE `/api/users/{id}`
Delete user (soft delete).

## Docker Setup

### Prerequisites
- Docker
- Docker Compose

### Environment Variables

Create a `.env` file in the `src` directory with the following configuration:

```env
APP_NAME="Trivent Middleware"
APP_ENV=local
APP_KEY=base64:7TasmCop3K80M7ouvcMxaL5CHC4TPfYv2Dvr4Lw54AYGCTprrhtRwA0YmdLvA8QV=
APP_DEBUG=true
APP_URL=http://localhost:8000

DB_CONNECTION=mysql
DB_HOST=db
DB_PORT=3306
DB_DATABASE=homestead
DB_USERNAME=homestead
DB_PASSWORD=secret

MAIL_MAILER=smtp
MAIL_HOST=mailhog
MAIL_PORT=1025
MAIL_USERNAME=null
MAIL_PASSWORD=null
MAIL_ENCRYPTION=null
MAIL_FROM_ADDRESS=no-reply@example.com
MAIL_FROM_NAME="${APP_NAME}"

JWT_SECRET=7TasmCop3K80M7ouvcMxaL5CHC4TPfYv2Dvr4Lw54AYGCTprrhtRwA0YmdLvA8QV
JWT_ALGO=HS256
JWT_TTL=60
JWT_REFRESH_TTL=20160
JWT_BLACKLIST_ENABLED=true

L5_SWAGGER_GENERATE_ALWAYS=true
L5_SWAGGER_CONST_HOST=http://localhost:8000

FRONTEND_ADMIN_URL=http://localhost:3000
```

### Running the Application

1. **Start Docker containers:**
   ```bash
   docker-compose up -d
   ```

2. **Install dependencies:**
   ```bash
   docker-compose exec app composer install
   ```

3. **Run migrations:**
   ```bash
   docker-compose exec app php artisan migrate
   ```

4. **Seed the database:**
   ```bash
   docker-compose exec app php artisan db:seed
   ```

5. **Generate Swagger documentation:**
   ```bash
   docker-compose exec app php artisan l5-swagger:generate
   ```

### Access Points

- **API:** http://localhost:8000
- **Swagger Documentation:** http://localhost:8000/api/documentation
- **MailHog (Email Testing):** http://localhost:8025
- **Database:** localhost:3306

## Default Credentials

After running the seeder, you can use these credentials to login:

- **Email:** admin@example.com
- **Password:** password123

## Security Features

1. **JWT Authentication** with configurable expiry times
2. **Login Attempt Limiting** - Maximum 5 attempts per 24 hours per IP/email combination
3. **Password Hashing** using bcrypt
4. **Input Validation** with comprehensive rules
5. **SQL Injection Protection** through Eloquent ORM
6. **CSRF Protection** for web routes
7. **Rate Limiting** on API endpoints
8. **Soft Deletes** for data integrity
9. **Audit Trail** with created_by and modified_by fields
10. **Account Lockout** with automatic reset after 24 hours

## Login Attempt Limiting

The application implements a simple and effective login attempt limiting system:

### Features:
- **Maximum 5 attempts** per user per 24-hour period
- **Automatic account lockout** after 5 failed attempts
- **24-hour cooldown period** before account is unlocked
- **Detailed error messages** showing remaining attempts
- **Automatic reset** on successful login or password change
- **Time-based reset** - attempts reset after 24 hours from first attempt

### How it works:
1. Each failed login attempt increments the `attempts` counter and updates `last_attempt_at`
2. After 5 failed attempts, account is locked for 24 hours
3. Users receive detailed feedback about remaining attempts
4. Locked users are directed to use "forgot password" flow
5. Successful login resets all attempt counters
6. Password changes reset all attempt counters
7. Attempts automatically reset after 24 hours from first attempt

### Response Examples:

**After 1 failed attempt:**
```json
{
    "status": 401,
    "message": "Invalid credentials",
    "details": {
        "attempts_remaining": 4,
        "attempts_made": 1
    }
}
```

**After 5 failed attempts:**
```json
{
    "status": 429,
    "message": "Too many login attempts. Account temporarily locked.",
    "details": {
        "attempts_made": 5,
        "blocked_until": "2025-09-06T05:00:00.000000Z",
        "remaining_time": 1440,
        "remaining_time_formatted": "24h 0m",
        "suggestion": "Please use the forgot password feature to reset your password."
    }
}
```

## Email Templates

The application includes two email templates:

1. **Welcome Email** (`resources/views/emails/welcome.blade.php`)
   - Sent to new users when `send_welcome_email` is true
   - Contains a link to set up their password

2. **Password Reset Email** (`resources/views/emails/reset-password.blade.php`)
   - Sent when users request password reset
   - Contains a secure token for password reset

## API Documentation

The API documentation is automatically generated using Swagger annotations. Access it at:

http://localhost:8000/api/documentation

All endpoints are documented with:
- Request/response schemas
- Authentication requirements
- Example requests and responses
- Error codes and messages

## Development

### Running Tests
```bash
docker-compose exec app php artisan test
```

### Code Style
```bash
docker-compose exec app ./vendor/bin/pint
```

### Regenerating Swagger Docs
```bash
docker-compose exec app php artisan l5-swagger:generate
```

## cURL Examples

### Authentication

#### Login
```bash
curl -X POST "http://localhost:8000/api/auth/login" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@trivent.com",
    "password": "Nframes@123",
    "remember_me": false
  }'
```

#### Get Current User
```bash
curl -X GET "http://localhost:8000/api/auth/me" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

#### Logout
```bash
curl -X POST "http://localhost:8000/api/auth/logout" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

#### Update Email
```bash
curl -X POST "http://localhost:8000/api/auth/update-email" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "newemail@example.com"
  }'
```

#### Update Name
```bash
curl -X POST "http://localhost:8000/api/auth/update-name" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "first_name": "John",
    "last_name": "Doe"
  }'
```

#### Update Password
```bash
curl -X POST "http://localhost:8000/api/auth/update-password" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "current_password": "currentpassword",
    "password": "newpassword123",
    "password_confirmation": "newpassword123"
  }'
```

### User Management

#### Get Users with Pagination
```bash
# Get first page with 10 users per page
curl -X GET "http://localhost:8000/api/users?page=1&per_page=10" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"

# Search users by name or email
curl -X GET "http://localhost:8000/api/users?search=john&page=1&per_page=5" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

#### Get All Roles
```bash
curl -X GET "http://localhost:8000/api/roles" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

#### Create User
```bash
curl -X POST "http://localhost:8000/api/users" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "first_name": "John",
    "last_name": "Doe",
    "email": "john@example.com",
    "role": 2,
    "status": true,
    "send_welcome_email": true
  }'
```

#### Update User
```bash
curl -X PUT "http://localhost:8000/api/users/2" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "first_name": "Jane",
    "last_name": "Smith",
    "email": "jane@example.com",
    "role": 1,
    "status": true,
    "send_welcome_email": false
  }'
```

#### Get User by ID
```bash
curl -X GET "http://localhost:8000/api/users/2" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

#### Delete User
```bash
curl -X DELETE "http://localhost:8000/api/users/2" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support, please contact the development team or create an issue in the repository.