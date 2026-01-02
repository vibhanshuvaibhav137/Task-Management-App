# 📋 Task Management System
A comprehensive full-stack Task Management System built with the MERN stack (MongoDB, Express.js, React.js, Node.js) featuring user authentication, role-based access control, task management with priority levels, and real-time updates.

## 🌟 Features
### 🔐 Authentication & Authorization
- JWT-based Authentication with access and refresh tokens
- Role-based Access Control (Admin & User roles)
- Secure Password Hashing with bcrypt
- Protected Routes and API endpoints
- Session Management with automatic token refresh

### 📊 Task Management
- Complete CRUD Operations for tasks
- Priority System (High, Medium, Low) with color coding
- Status Management (Pending, In Progress, Completed)
- Task Assignment (Admin to any user, Users to self only)
- Due Date Tracking with overdue indicators
- Search and Filter capabilities
- Pagination for large datasets

### 👥 User Management
- User Registration & Login
- Profile Management
- Admin User Creation via console scripts
- User Assignment for task delegation

### 🎨 Frontend Features
- Modern Responsive UI built with React and Tailwind CSS
- Real-time Updates with AJAX operations
- Interactive Dashboard with statistics
- Confirmation Dialogs for destructive actions
- Toast Notifications for user feedback
- Loading States and error handling

## 🛠 Tech Stack
### Backend
- **Node.js** - JavaScript runtime environment
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM for MongoDB with pagination
- **JWT** - JSON Web Tokens for authentication
- **bcrypt** - Password hashing library
- **CORS** - Cross-Origin Resource Sharing

### Frontend
- **React 18** - User interface library
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **Axios** - HTTP client for API requests
- **React Hook Form** - Form handling and validation
- **React Hot Toast** - Elegant toast notifications
- **Lucide React** - Beautiful icon library
- **date-fns** - Date utility library

## 🚀 Quick Start Guide
### Prerequisites
- Node.js (v16.0.0 or higher)
- MongoDB (v5.0.0 or higher) - Local installation or MongoDB Atlas
- Git - Version control
- npm or yarn - Package manager

### 📥 Installation
1.  **Clone the Repository**
    ```bash
    # Clone the repository
    git clone https://github.com/vibhanshuvaibhav137/Task-Management-App.git

    # Navigate to project directory
    cd task-management-system

    # Check the project structure
    ls -la
    ```

2.  **Backend Setup**
    ```bash
    # Install backend dependencies
    npm install

    # Create environment file
    cp .env.example .env

    # Edit the .env file with your configuration
    nano .env
    ```
    Configure `.env` file:
    ```env
    # Server Configuration
    NODE_ENV=development
    PORT=5000

    # Database Configuration
    MONGODB_URL=mongodb://localhost:27017
    # For MongoDB Atlas:
    # MONGODB_URL=mongodb+srv://username:password@cluster.mongodb.net

    # CORS Configuration
    CORS_ORIGIN=http://localhost:5173

    # JWT Configuration
    ACCESS_TOKEN_SECRET=your-super-secret-access-token-key-make-it-very-long-and-complex-12345
    ACCESS_TOKEN_EXPIRY=1d
    REFRESH_TOKEN_SECRET=your-super-secret-refresh-token-key-make-it-different-and-very-long-67890
    REFRESH_TOKEN_EXPIRY=10d
    ```

3.  **Database Setup**
    **Option A: Local MongoDB**
    ```bash
    # Start MongoDB service (Ubuntu/Debian)
    sudo systemctl start mongod
    sudo systemctl enable mongod

    # Start MongoDB service (macOS with Homebrew)
    brew services start mongodb/brew/mongodb-community

    # Start MongoDB service (Windows)
    # Use MongoDB Compass or start via Services
    ```
    **Option B: MongoDB Atlas (Cloud)**
    - Create account at MongoDB Atlas
    - Create a new cluster
    - Get connection string
    - Update `MONGODB_URL` in `.env`

4.  **Create Admin User**
    ```bash
    # OR create custom admin interactively
    npm run admin
    ```

5.  **Start Backend Server**
    ```bash
    # Development mode with auto-restart
    npm run dev

    # Production mode
    npm start
    ```
    Backend should be running at: `http://localhost:5000`

6.  **Frontend Setup**
    ```bash
    # Navigate to frontend directory
    cd frontend

    # Install frontend dependencies
    npm install

    # Install additional packages if not already installed
    npm install clsx

    # Create environment file
    cp .env.example .env

    # Edit the frontend .env file
    nano .env
    ```
    Configure Frontend `.env` file:
    ```env
    VITE_API_URL=http://localhost:5000/api/v1
    ```

7.  **Start Frontend Server**
    ```bash
    # Start development server
    npm run dev

    # Build for production
    npm run build

    # Preview production build
    npm run preview
    ```
    Frontend should be running at: `http://localhost:5173`

### 🎯 Initial Setup Verification
**Backend Health Check:**
```bash
curl http://localhost:5000/health
```
Expected response:
```json
{
  "status": "OK",
  "message": "Server is running"
}
```

**Frontend Access:**
- Open `http://localhost:5173` in your browser
- You should see the login page


## 📚 API Documentation
**Base URL**
```
http://localhost:5000/api/v1
```

### 🔐 Authentication Endpoints
#### 1. Register User
`POST /users/register`

**Request Body:**
```json
{
  "fullName": "John Doe",
  "email": "john@example.com",
  "username": "johndoe",
  "password": "securepassword123",
  "role": "user"
}
```
**Response (201 Created):**
```json
{
  "statusCode": 200,
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "fullName": "John Doe",
    "email": "john@example.com",
    "username": "johndoe",
    "role": "user",
    "createdAt": "2025-09-26T15:50:56.000Z",
    "updatedAt": "2025-09-26T15:50:56.000Z"
  },
  "message": "User registered successfully",
  "success": true
}
```
**Error Response (409 Conflict):**
```json
{
  "statusCode": 409,
  "message": "User with email or username already exists",
  "success": false,
  "errors": []
}
```

#### 2. Login User
`POST /users/login`

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "securepassword123"
}
```
**Response (200 OK):**
```json
{
  "statusCode": 200,
  "data": {
    "user": {
      "_id": "507f1f77bcf86cd799439011",
      "fullName": "John Doe",
      "email": "john@example.com",
      "username": "johndoe",
      "role": "user",
      "createdAt": "2025-09-26T15:50:56.000Z",
      "updatedAt": "2025-09-26T15:50:56.000Z"
    },
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  },
  "message": "User logged In Successfully",
  "success": true
}
```

#### 3. Logout User
`POST /users/logout`

**Headers:**
```
Authorization: Bearer <access_token>
```
**Response (200 OK):**
```json
{
  "statusCode": 200,
  "data": {},
  "message": "User logged out",
  "success": true
}
```

#### 4. Refresh Access Token
`POST /users/refresh-token`

**Request Body:**
```json
{
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```
**Response (200 OK):**
```json
{
  "statusCode": 200,
  "data": {
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  },
  "message": "Access token refreshed",
  "success": true
}
```

#### 5. Get Current User
`GET /users/current-user`

**Headers:**
```
Authorization: Bearer <access_token>
```
**Response (200 OK):**
```json
{
  "statusCode": 200,
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "fullName": "John Doe",
    "email": "john@example.com",
    "username": "johndoe",
    "role": "user",
    "createdAt": "2025-09-26T15:50:56.000Z",
    "updatedAt": "2025-09-26T15:50:56.000Z"
  },
  "message": "Current user fetched successfully",
  "success": true
}
```

#### 6. Get All Users (Admin Only)
`GET /users/all-users`

**Headers:**
```
Authorization: Bearer <access_token>
```
**Response (200 OK):**
```json
{
  "statusCode": 200,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "fullName": "John Doe",
      "email": "john@example.com",
      "username": "johndoe",
      "role": "user",
      "createdAt": "2025-09-26T15:50:56.000Z",
      "updatedAt": "2025-09-26T15:50:56.000Z"
    },
    {
      "_id": "507f1f77bcf86cd799439012",
      "fullName": "Admin User",
      "email": "admin@example.com",
      "username": "admin",
      "role": "admin",
      "createdAt": "2025-09-26T15:45:30.000Z",
      "updatedAt": "2025-09-26T15:45:30.000Z"
    }
  ],
  "message": "Users fetched successfully",
  "success": true
}
```

#### 7. Update Account Details
`PATCH /users/update-account`

**Headers:**
```
Authorization: Bearer <access_token>
```
**Request Body:**
```json
{
  "fullName": "John Doe Updated",
  "email": "john.updated@example.com"
}
```
**Response (200 OK):**
```json
{
  "statusCode": 200,
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "fullName": "John Doe Updated",
    "email": "john.updated@example.com",
    "username": "johndoe",
    "role": "user",
    "createdAt": "2025-09-26T15:50:56.000Z",
    "updatedAt": "2025-09-26T16:15:30.000Z"
  },
  "message": "Account details updated successfully",
  "success": true
}
```

#### 8. Change Password
`POST /users/change-password`

**Headers:**
```
Authorization: Bearer <access_token>
```
**Request Body:**
```json
{
  "oldPassword": "currentpassword123",
  "newPassword": "newpassword456"
}
```
**Response (200 OK):**
```json
{
  "statusCode": 200,
  "data": {},
  "message": "Password changed successfully",
  "success": true
}
```

### 📋 Task Management Endpoints
#### 1. Create Task
`POST /tasks`

**Headers:**
```
Authorization: Bearer <access_token>
```
**Request Body:**
```json
{
  "title": "Complete Project Documentation",
  "description": "Create comprehensive documentation for the task management system including API docs and setup guide",
  "dueDate": "2025-10-15T23:59:59.000Z",
  "priority": "high",
  "assignedTo": "507f1f77bcf86cd799439011"
}
```
**Response (201 Created):**
```json
{
  "statusCode": 201,
  "data": {
    "_id": "507f1f77bcf86cd799439013",
    "title": "Complete Project Documentation",
    "description": "Create comprehensive documentation for the task management system including API docs and setup guide",
    "dueDate": "2025-10-15T23:59:59.000Z",
    "priority": "high",
    "status": "pending",
    "assignedTo": {
      "_id": "507f1f77bcf86cd799439011",
      "fullName": "John Doe",
      "email": "john@example.com",
      "username": "johndoe"
    },
    "createdBy": {
      "_id": "507f1f77bcf86cd799439012",
      "fullName": "Admin User",
      "email": "admin@example.com",
      "username": "admin"
    },
    "createdAt": "2025-09-26T15:50:56.000Z",
    "updatedAt": "2025-09-26T15:50:56.000Z"
  },
  "message": "Task created successfully",
  "success": true
}
```

#### 2. Get All Tasks (with Pagination and Filters)
`GET /tasks?page=1&limit=10&status=pending&priority=high&search=documentation&sortBy=dueDate&sortOrder=asc`

**Headers:**
```
Authorization: Bearer <access_token>
```
**Query Parameters:**
- `page` (number): Page number for pagination (default: 1)
- `limit` (number): Number of items per page (default: 10)
- `status` (string): Filter by status (pending, in-progress, completed)
- `priority` (string): Filter by priority (high, medium, low)
- `assignedTo` (string): Filter by assigned user ID
- `search` (string): Search in title and description
- `sortBy` (string): Sort field (createdAt, dueDate, priority, status)
- `sortOrder` (string): Sort order (asc, desc)

**Response (200 OK):**
```json
{
  "statusCode": 200,
  "data": {
    "docs": [
      {
        "_id": "507f1f77bcf86cd799439013",
        "title": "Complete Project Documentation",
        "description": "Create comprehensive documentation for the task management system including API docs and setup guide",
        "dueDate": "2025-10-15T23:59:59.000Z",
        "priority": "high",
        "status": "pending",
        "assignedTo": {
          "_id": "507f1f77bcf86cd799439011",
          "fullName": "John Doe",
          "email": "john@example.com",
          "username": "johndoe"
        },
        "createdBy": {
          "_id": "507f1f77bcf86cd799439012",
          "fullName": "Admin User",
          "email": "admin@example.com",
          "username": "admin"
        },
        "createdAt": "2025-09-26T15:50:56.000Z",
        "updatedAt": "2025-09-26T15:50:56.000Z"
      }
    ],
    "totalDocs": 1,
    "limit": 10,
    "page": 1,
    "totalPages": 1,
    "hasPrevPage": false,
    "hasNextPage": false,
    "prevPage": null,
    "nextPage": null,
    "pagingCounter": 1
  },
  "message": "Tasks fetched successfully",
  "success": true
}
```

#### 3. Get My Tasks
`GET /tasks/my-tasks?page=1&limit=10`

**Headers:**
```
Authorization: Bearer <access_token>
```
**Response (200 OK):**
```json
{
  "statusCode": 200,
  "data": {
    "docs": [
      {
        "_id": "507f1f77bcf86cd799439013",
        "title": "Complete Project Documentation",
        "description": "Create comprehensive documentation for the task management system",
        "dueDate": "2025-10-15T23:59:59.000Z",
        "priority": "high",
        "status": "in-progress",
        "assignedTo": {
          "_id": "507f1f77bcf86cd799439011",
          "fullName": "John Doe",
          "email": "john@example.com",
          "username": "johndoe"
        },
        "createdBy": {
          "_id": "507f1f77bcf86cd799439012",
          "fullName": "Admin User",
          "email": "admin@example.com",
          "username": "admin"
        },
        "createdAt": "2025-09-26T15:50:56.000Z",
        "updatedAt": "2025-09-26T16:20:15.000Z"
      }
    ],
    "totalDocs": 5,
    "limit": 10,
    "page": 1,
    "totalPages": 1,
    "hasPrevPage": false,
    "hasNextPage": false
  },
  "message": "My tasks fetched successfully",
  "success": true
}
```

#### 4. Get Task by ID
`GET /tasks/507f1f77bcf86cd799439013`

**Headers:**
```
Authorization: Bearer <access_token>
```
**Response (200 OK):**
```json
{
  "statusCode": 200,
  "data": {
    "_id": "507f1f77bcf86cd799439013",
    "title": "Complete Project Documentation",
    "description": "Create comprehensive documentation for the task management system including API docs, setup guide, and user manual",
    "dueDate": "2025-10-15T23:59:59.000Z",
    "priority": "high",
    "status": "in-progress",
    "assignedTo": {
      "_id": "507f1f77bcf86cd799439011",
      "fullName": "John Doe",
      "email": "john@example.com",
      "username": "johndoe"
    },
    "createdBy": {
      "_id": "507f1f77bcf86cd799439012",
      "fullName": "Admin User",
      "email": "admin@example.com",
      "username": "admin"
    },
    "createdAt": "2025-09-26T15:50:56.000Z",
    "updatedAt": "2025-09-26T16:20:15.000Z"
  },
  "message": "Task fetched successfully",
  "success": true
}
```

#### 5. Update Task
`PATCH /tasks/507f1f77bcf86cd799439013`

**Headers:**
```
Authorization: Bearer <access_token>
```
**Request Body:**
```json
{
  "title": "Complete Project Documentation - Updated",
  "description": "Create comprehensive documentation including API docs, setup guide, user manual, and troubleshooting section",
  "dueDate": "2025-10-20T23:59:59.000Z",
  "priority": "medium",
  "status": "in-progress",
  "assignedTo": "507f1f77bcf86cd799439014"
}
```
**Response (200 OK):**
```json
{
  "statusCode": 200,
  "data": {
    "_id": "507f1f77bcf86cd799439013",
    "title": "Complete Project Documentation - Updated",
    "description": "Create comprehensive documentation including API docs, setup guide, user manual, and troubleshooting section",
    "dueDate": "2025-10-20T23:59:59.000Z",
    "priority": "medium",
    "status": "in-progress",
    "assignedTo": {
      "_id": "507f1f77bcf86cd799439014",
      "fullName": "Jane Smith",
      "email": "jane@example.com",
      "username": "janesmith"
    },
    "createdBy": {
      "_id": "507f1f77bcf86cd799439012",
      "fullName": "Admin User",
      "email": "admin@example.com",
      "username": "admin"
    },
    "createdAt": "2025-09-26T15:50:56.000Z",
    "updatedAt": "2025-09-26T16:35:22.000Z"
  },
  "message": "Task updated successfully",
  "success": true
}
```

#### 6. Delete Task
`DELETE /tasks/507f1f77bcf86cd799439013`

**Headers:**
```
Authorization: Bearer <access_token>
```
**Response (200 OK):**
```json
{
  "statusCode": 200,
  "data": {},
  "message": "Task deleted successfully",
  "success": true
}
```

#### 7. Update Task Status
`PATCH /tasks/507f1f77bcf86cd799439013/status`

**Headers:**
```
Authorization: Bearer <access_token>
```
**Request Body:**
```json
{
  "status": "completed"
}
```
**Response (200 OK):**
```json
{
  "statusCode": 200,
  "data": {
    "_id": "507f1f77bcf86cd799439013",
    "title": "Complete Project Documentation",
    "description": "Create comprehensive documentation for the task management system",
    "dueDate": "2025-10-15T23:59:59.000Z",
    "priority": "high",
    "status": "completed",
    "completedAt": "2025-09-26T16:45:30.000Z",
    "assignedTo": {
      "_id": "507f1f77bcf86cd799439011",
      "fullName": "John Doe",
      "email": "john@example.com",
      "username": "johndoe"
    },
    "createdBy": {
      "_id": "507f1f77bcf86cd799439012",
      "fullName": "Admin User",
      "email": "admin@example.com",
      "username": "admin"
    },
    "createdAt": "2025-09-26T15:50:56.000Z",
    "updatedAt": "2025-09-26T16:45:30.000Z"
  },
  "message": "Task status updated successfully",
  "success": true
}
```

#### 8. Get Task Statistics
`GET /tasks/stats`

**Headers:**
```
Authorization: Bearer <access_token>
```
**Response (200 OK):**
```json
{
  "statusCode": 200,
  "data": {
    "total": 25,
    "pending": 8,
    "inProgress": 12,
    "completed": 5,
    "highPriority": 6,
    "mediumPriority": 14,
    "lowPriority": 5,
    "overdue": 3
  },
  "message": "Task statistics fetched successfully",
  "success": true
}
```

#### 9. Get Assignable Users
`GET /tasks/assignable-users`

**Headers:**
```
Authorization: Bearer <access_token>
```
**Response (200 OK):**

For Admin Users:
```json
{
  "statusCode": 200,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "fullName": "John Doe",
      "email": "john@example.com",
      "username": "johndoe",
      "role": "user"
    },
    {
      "_id": "507f1f77bcf86cd799439014",
      "fullName": "Jane Smith",
      "email": "jane@example.com",
      "username": "janesmith",
      "role": "user"
    },
    {
      "_id": "507f1f77bcf86cd799439012",
      "fullName": "Admin User",
      "email": "admin@example.com",
      "username": "admin",
      "role": "admin"
    }
  ],
  "message": "Assignable users fetched successfully",
  "success": true
}
```
For Regular Users:
```json
{
  "statusCode": 200,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "fullName": "John Doe",
      "email": "john@example.com",
      "username": "johndoe",
      "role": "user"
    }
  ],
  "message": "Assignable users fetched successfully",
  "success": true
}
```

## 🛡 Error Handling
### Common Error Responses
**400 Bad Request**
```json
{
  "statusCode": 400,
  "message": "Validation error message",
  "success": false,
  "errors": ["Field is required", "Invalid format"]
}
```
**401 Unauthorized**
```json
{
  "statusCode": 401,
  "message": "Invalid access token",
  "success": false,
  "errors": []
}
```
**403 Forbidden**
```json
{
  "statusCode": 403,
  "message": "You can only assign tasks to yourself. Only admins can assign tasks to other users.",
  "success": false,
  "errors": []
}
```
**404 Not Found**
```json
{
  "statusCode": 404,
  "message": "Task not found",
  "success": false,
  "errors": []
}
```
**409 Conflict**
```json
{
  "statusCode": 409,
  "message": "User with email or username already exists",
  "success": false,
  "errors": []
}
```
**500 Internal Server Error**
```json
{
  "statusCode": 500,
  "message": "Something went wrong while processing your request",
  "success": false,
  "errors": [],
  "stack": "Error stack trace (development only)"
}
```

