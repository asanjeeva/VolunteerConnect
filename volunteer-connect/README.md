# VolunteerConnect

A full-stack MERN (MongoDB, Express, React, Node.js) application for managing volunteer events and signups.

## 📋 Project Overview

VolunteerConnect is a web platform that helps users discover and sign up for volunteer opportunities in their community. The platform allows users to browse events, view detailed information, and manage their volunteer commitments.

### Features

- **Event Listing**: Browse all available volunteer events with filtering by type and location
- **Event Details**: View comprehensive information about each event including mission, requirements, and availability
- **User Authentication**: Secure registration and login system
- **Event Signup**: Sign up for events with duplicate prevention
- **My Signups Dashboard**: Track upcoming and past volunteer commitments
- **Responsive Design**: Works on desktop and mobile devices

## 🛠️ Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **bcryptjs** - Password hashing

### Frontend
- **React 18** - UI library
- **React Router v6** - Client-side routing
- **Axios** - HTTP client
- **CSS3** - Custom styling

## 📁 Project Structure

```
volunteer-connect/
├── backend/
│   ├── config/
│   │   └── db.js              # MongoDB connection
│   ├── middleware/
│   │   └── auth.js            # JWT authentication middleware
│   ├── models/
│   │   ├── User.js            # User schema
│   │   ├── Event.js           # Event schema
│   │   └── Signup.js          # Signup schema
│   ├── routes/
│   │   ├── auth.js            # Authentication routes
│   │   ├── events.js          # Event routes
│   │   └── signups.js         # Signup routes
│   ├── .env                   # Environment variables
│   ├── package.json
│   ├── seed.js                # Database seeder
│   └── server.js              # Express server
│
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.js      # Navigation component
    │   │   └── EventCard.js   # Event card component
    │   ├── context/
    │   │   └── AuthContext.js # Authentication context
    │   ├── pages/
    │   │   ├── Home.js        # Home page
    │   │   ├── Events.js      # Events listing
    │   │   ├── EventDetail.js # Event details
    │   │   ├── Login.js       # Login page
    │   │   ├── Register.js    # Registration page
    │   │   └── MySignups.js   # User signups
    │   ├── services/
    │   │   └── api.js         # API service
    │   ├── App.js             # Main app component
    │   ├── index.js           # Entry point
    │   └── index.css          # Global styles
    └── package.json
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd volunteer-connect
   ```

2. **Backend Setup**
   ```bash
   cd backend
   npm install
   ```

3. **Configure Environment Variables**
   
   Edit `.env` file in the backend directory:
   ```env
   MONGODB_URI=mongodb://localhost:27017/volunteerconnect
   JWT_SECRET=your-secret-key-here
   PORT=5000
   NODE_ENV=development
   ```

4. **Seed the Database**
   ```bash
   npm run seed
   ```

5. **Start the Backend Server**
   ```bash
   npm run dev
   ```

6. **Frontend Setup** (new terminal)
   ```bash
   cd frontend
   npm install
   npm start
   ```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## 📡 API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register new user |
| POST | /api/auth/login | Login user |
| GET | /api/auth/me | Get current user profile |

### Events
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/events | Get all events (with filters) |
| GET | /api/events/:id | Get single event |
| GET | /api/events/types | Get volunteer types |

### Signups
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/signups | Sign up for event |
| GET | /api/signups/my | Get user's signups |
| GET | /api/signups/check/:eventId | Check if signed up |
| DELETE | /api/signups/:id | Cancel signup |

## 🗄️ Database Collections

### Users
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  createdAt: Date
}
```

### Events
```javascript
{
  title: String,
  description: String,
  mission: String,
  volunteerType: String,
  date: Date,
  startTime: String,
  endTime: String,
  location: {
    address: String,
    city: String,
    state: String,
    zipCode: String
  },
  hoursNeeded: Number,
  spotsAvailable: Number,
  spotsTotal: Number,
  organization: String,
  contactEmail: String,
  requirements: [String],
  isActive: Boolean
}
```

### Signups
```javascript
{
  user: ObjectId (ref: User),
  event: ObjectId (ref: Event),
  status: String,
  notes: String,
  signupDate: Date
}
```

## 🔒 Security Features

- Password hashing with bcrypt
- JWT-based authentication
- Protected routes
- Input validation
- Duplicate signup prevention

## 👨‍💻 Author

**Archie Sanjeeva**

IT2830 Final Project

## 📄 License

This project is for educational purposes.
