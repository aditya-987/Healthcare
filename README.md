# Healthcare Management System

A full-stack web application built with React, Node.js, Express, and MongoDB for managing healthcare operations with separate portals for doctors and users/patients.

## Features

### Doctor Portal
- Doctor login with unique Doctor ID and password
- Secure authentication with JWT tokens

### User/Patient Portal
- User registration with:
  - Full name
  - Aadhar card number (unique identifier)
  - Phone number
  - Address
  - Date of birth
  - Email ID
  - Password
- User login with Aadhar card number and password
- Secure authentication with JWT tokens

## Tech Stack

- **Frontend**: React.js, React Router, Axios
- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (JSON Web Tokens)
- **Security**: bcryptjs for password hashing

## Project Structure

```
SIH/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Homepage.js
│   │   │   ├── DoctorLogin.js
│   │   │   └── UserAuth.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
├── backend/
│   ├── models/
│   │   ├── Doctor.js
│   │   └── User.js
│   ├── routes/
│   │   ├── doctorRoutes.js
│   │   └── userRoutes.js
│   ├── server.js
│   ├── .env
│   └── package.json
└── README.md
```

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)

### Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Update the `.env` file with your MongoDB connection string and JWT secret:
   ```
   MONGODB_URI=mongodb://localhost:27017/healthcare
   JWT_SECRET=your_jwt_secret_key_here
   ```

4. Start the server:
   ```bash
   npm run dev
   ```

### Frontend Setup
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the React development server:
   ```bash
   npm start
   ```

### Database Setup
The application will automatically create the required collections when you first register users or doctors.

## API Endpoints

### Doctor Routes
- `POST /api/doctor/login` - Doctor login
- `POST /api/doctor/register` - Register new doctor (admin)

### User Routes
- `POST /api/user/register` - User registration
- `POST /api/user/login` - User login
- `GET /api/user/profile` - Get user profile (protected)

## Usage

1. Access the application at `http://localhost:3000`
2. Choose between Doctor or User/Patient portal
3. Register or login with appropriate credentials
4. Navigate through the authenticated sections

## Security Features

- Password hashing using bcryptjs
- JWT token-based authentication
- Input validation and sanitization
- Unique constraints on Aadhar numbers and email addresses
- Protected routes for sensitive operations

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request
