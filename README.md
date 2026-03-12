# Mini Task Management System

A full-stack task management application with JWT authentication, role-based access control, and REST API built with Spring Boot and Next.js.

## Features

### Backend (Spring Boot)
- ✅ JWT Authentication & Authorization
- ✅ Role-based access control (USER, ADMIN)
- ✅ Complete CRUD operations for tasks
- ✅ Task filtering by status and priority
- ✅ Pagination and sorting
- ✅ Input validation
- ✅ Global exception handling
- ✅ MySQL database with Hibernate ORM

### Frontend (Next.js)
- ✅ User registration and login
- ✅ Protected routes with JWT
- ✅ Task dashboard with filtering
- ✅ Create, edit, and delete tasks
- ✅ Mark tasks as completed
- ✅ Responsive design
- ✅ Real-time task management

## Technology Stack

### Backend
- Java 21
- Spring Boot 4.0.3
- Spring Security 7.0.3
- Spring Data JPA
- MySQL 8.0
- JWT (io.jsonwebtoken 0.11.5)
- Maven

### Frontend
- Next.js 14.1.0
- React 18.2.0
- TypeScript 5.3.3
- Axios 1.6.7
- CSS3

## Project Structure

```
demo/
├── src/                          # Backend source code
│   ├── main/
│   │   ├── java/
│   │   │   └── com/minitaskmanager/demo/
│   │   │       ├── config/       # Security & password configuration
│   │   │       ├── controller/   # REST API endpoints
│   │   │       ├── model/        # Entity classes (User, Task)
│   │   │       ├── repository/   # Data access layer
│   │   │       ├── service/      # Business logic
│   │   │       ├── security/     # JWT utilities & filters
│   │   │       └── exception/    # Custom exceptions & handlers
│   │   └── resources/
│   │       └── application.properties
│   └── test/
├── frontend/                     # Next.js frontend
│   ├── components/               # React components
│   ├── lib/                      # API services & utilities
│   ├── pages/                    # Next.js pages/routes
│   ├── styles/                   # CSS stylesheets
│   └── package.json
├── pom.xml                       # Maven configuration
└── README.md
```

## Prerequisites

- Java 21 or higher
- Maven 3.6+
- MySQL 8.0+
- Node.js 18+ and npm/yarn
- Git

## Database Setup

1. Install MySQL and start the MySQL service

2. Create the database:
```sql
CREATE DATABASE taskmanager_db;
```

3. Create a MySQL user (optional):
```sql
CREATE USER 'taskuser'@'localhost' IDENTIFIED BY 'your_password';
GRANT ALL PRIVILEGES ON taskmanager_db.* TO 'taskuser'@'localhost';
FLUSH PRIVILEGES;
```

## Backend Setup

1. Navigate to the project root directory:
```bash
cd demo
```

2. Copy the environment template and configure:
```bash
copy .env.example .env
```

3. Edit `.env` file with your database credentials:
```
DB_URL=jdbc:mysql://localhost:3306/taskmanager_db
DB_USERNAME=root
DB_PASSWORD=your_mysql_password
JWT_SECRET=your_secure_jwt_secret_key_here
```

4. Set environment variables in PowerShell (Windows):
```powershell
$env:DB_PASSWORD="your_mysql_password"
$env:JWT_SECRET="your_secure_jwt_secret"
```

Or in bash (Linux/Mac):
```bash
export DB_PASSWORD="your_mysql_password"
export JWT_SECRET="your_secure_jwt_secret"
```

5. Build and run the backend:
```bash
# Windows
.\mvnw.cmd clean install
.\mvnw.cmd spring-boot:run

# Linux/Mac
./mvnw clean install
./mvnw spring-boot:run
```

The backend will start on `http://localhost:8080`

## Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
# or
yarn install
```

3. Copy environment template:
```bash
copy .env.example .env
```

4. The `.env` file should contain:
```
NEXT_PUBLIC_API_URL=http://localhost:8080
```

5. Run the development server:
```bash
npm run dev
# or
yarn dev
```

The frontend will start on `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login and get JWT token

### Tasks (Requires Authentication)
- `GET /api/tasks/my` - Get current user's tasks with pagination & filtering
- `POST /api/tasks` - Create a new task
- `PUT /api/tasks/{id}` - Update a task
- `DELETE /api/tasks/{id}` - Delete a task
- `PATCH /api/tasks/{id}/complete` - Mark task as completed

### Query Parameters for GET /api/tasks/my:
- `status` - Filter by status (TODO, IN_PROGRESS, DONE)
- `priority` - Filter by priority (LOW, MEDIUM, HIGH)
- `page` - Page number (default: 0)
- `size` - Page size (default: 10)
- `sortBy` - Sort field (createdAt, dueDate, priority, title)
- `sortDirection` - Sort direction (ASC, DESC)

## Usage

### 1. Register a New User

Navigate to `http://localhost:3000/register` and create an account:
- Username (min 3 characters)
- Password (min 6 characters)
- Role (USER or ADMIN)

### 2. Login

Login at `http://localhost:3000/login` with your credentials. You'll be redirected to the task dashboard.

### 3. Manage Tasks

On the dashboard (`/tasks`), you can:
- Create new tasks with title, description, priority, and due date
- Filter tasks by status and priority
- Sort tasks by various fields
- Edit existing tasks
- Mark tasks as completed
- Delete tasks
- Navigate through paginated results

## Testing with cURL

### Register:
```bash
curl -X POST http://localhost:8080/api/auth/register ^
  -H "Content-Type: application/json" ^
  -d "{\"username\":\"testuser\",\"password\":\"password123\",\"role\":\"USER\"}"
```

### Login:
```bash
curl -X POST http://localhost:8080/api/auth/login ^
  -H "Content-Type: application/json" ^
  -d "{\"username\":\"testuser\",\"password\":\"password123\"}"
```

### Create Task (with JWT token):
```bash
curl -X POST http://localhost:8080/api/tasks ^
  -H "Content-Type: application/json" ^
  -H "Authorization: Bearer YOUR_JWT_TOKEN" ^
  -d "{\"title\":\"My Task\",\"description\":\"Task description\",\"priority\":\"HIGH\",\"dueDate\":\"2026-12-31T10:00:00\"}"
```

### Get My Tasks:
```bash
curl -X GET "http://localhost:8080/api/tasks/my?page=0&size=10&sortBy=priority&sortDirection=DESC" ^
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## Data Models

### User
```json
{
  "id": 1,
  "username": "testuser",
  "role": "USER"
}
```

### Task
```json
{
  "id": 1,
  "title": "Complete project",
  "description": "Finish the task management system",
  "status": "TODO",
  "priority": "HIGH",
  "dueDate": "2026-12-31T10:00:00",
  "createdAt": "2026-03-12T10:00:00",
  "updatedAt": "2026-03-12T10:00:00"
}
```

### Enums
- **TaskStatus**: `TODO`, `IN_PROGRESS`, `DONE`
- **TaskPriority**: `LOW`, `MEDIUM`, `HIGH`
- **UserRole**: `USER`, `ADMIN`

## Security Features

- Passwords are encrypted using BCrypt
- JWT tokens expire after 24 hours
- Stateless session management
- Role-based endpoint protection
- Users can only access their own tasks
- CORS enabled for frontend integration

## Troubleshooting

### Port 8080 already in use
```powershell
# Windows PowerShell
netstat -ano | findstr :8080
Stop-Process -Id <PID> -Force
```

### Database connection error
- Verify MySQL is running
- Check database credentials in environment variables
- Ensure `taskmanager_db` database exists

### Frontend can't connect to backend
- Ensure backend is running on port 8080
- Check `NEXT_PUBLIC_API_URL` in frontend/.env
- Verify CORS configuration in Spring Boot

### JWT token issues
- Check JWT_SECRET is set in environment variables
- Ensure token is included in Authorization header as `Bearer <token>`

## Future Enhancements

- [ ] Task sharing between users
- [ ] Task comments and attachments
- [ ] Email notifications for due tasks
- [ ] Task categories/tags
- [ ] Advanced search functionality
- [ ] Task analytics dashboard
- [ ] Mobile app (React Native)
- [ ] Real-time updates with WebSocket


## Author

Kaveesha Prabuddhi