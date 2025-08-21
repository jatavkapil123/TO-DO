# Full-Stack Todo Application

A comprehensive, production-ready todo application demonstrating modern full-stack development practices with React frontend, FastAPI backend, and SQLite database.

## 📋 Project Overview

This project showcases a complete full-stack application with authentication, CRUD operations, real-time filtering, theme management, and responsive design. Built with modern technologies and following industry best practices.

## 🚀 Live Demo & Documentation

- **📱 Frontend**: http://localhost:3000 (after running `npm start`)
- **🔧 Backend API**: http://localhost:8000 (after running `python main.py`)
- **📚 API Documentation**: http://localhost:8000/docs (Interactive Swagger UI)
- **📖 Project Analysis**: [PROJECT_ANALYSIS.md](./PROJECT_ANALYSIS.md)
- **❓ Interview Q&A**: [INTERVIEW_QUESTIONS.md](./INTERVIEW_QUESTIONS.md)

## ✨ Key Features

### 🎨 Frontend (React)
- ✅ **Modern UI/UX**: Responsive design with smooth animations
- ✅ **Authentication**: Secure login/register with JWT tokens
- ✅ **Task Management**: Full CRUD operations with real-time updates
- ✅ **Smart Filtering**: Search, priority, category, and status filters
- ✅ **Theme System**: Dark/Light mode with CSS variables
- ✅ **Priority Management**: High, Medium, Low priority levels with color coding
- ✅ **Due Date Tracking**: Calendar integration with overdue alerts
- ✅ **Statistics Dashboard**: Task completion analytics and insights
- ✅ **Category Organization**: Custom categories with color coding

### ⚡ Backend (FastAPI)
- ✅ **RESTful API**: Clean, documented API endpoints
- ✅ **JWT Authentication**: Secure token-based authentication
- ✅ **Data Validation**: Pydantic models for request/response validation
- ✅ **Database ORM**: SQLAlchemy with relationship management
- ✅ **CORS Support**: Configured for frontend integration
- ✅ **Error Handling**: Comprehensive error responses
- ✅ **Auto Documentation**: Swagger UI and ReDoc integration
- ✅ **Security**: Password hashing, input sanitization

### 🗄️ Database (SQLite)
- ✅ **Relational Design**: Normalized schema with foreign keys
- ✅ **User Management**: Secure user accounts and sessions
- ✅ **Data Integrity**: Proper constraints and relationships
- ✅ **Timestamp Tracking**: Automatic created/updated timestamps

## 🛠️ Technology Stack

| Layer | Technology | Version | Purpose |
|-------|------------|---------|---------|
| **Frontend** | React | 18.2.0 | UI Framework |
| | React Router | 6.8.0 | Client-side routing |
| | Axios | 1.6.0 | HTTP client |
| | Lucide React | 0.294.0 | Icon library |
| | Date-fns | 2.29.3 | Date manipulation |
| **Backend** | FastAPI | 0.104.1 | Web framework |
| | SQLAlchemy | 2.0.23 | ORM |
| | Pydantic | 2.5.0 | Data validation |
| | Python-JOSE | 3.3.0 | JWT handling |
| | Passlib | 1.7.4 | Password hashing |
| | Uvicorn | 0.24.0 | ASGI server |
| **Database** | SQLite | Built-in | Database engine |

## 🏗️ Architecture

```
┌─────────────────┐    HTTP/REST API    ┌─────────────────┐    SQLAlchemy ORM    ┌─────────────────┐
│   React Frontend│ ◄─────────────────► │ FastAPI Backend │ ◄─────────────────► │ SQLite Database │
│                 │                     │                 │                     │                 │
│ • Components    │                     │ • Authentication│                     │ • Users         │
│ • Context API   │                     │ • CRUD APIs     │                     │ • Tasks         │
│ • Axios HTTP    │                     │ • Data Validation│                     │ • Categories    │
│ • React Router  │                     │ • CORS Support  │                     │                 │
└─────────────────┘                     └─────────────────┘                     └─────────────────┘
```

## 📁 Project Structure

```
todo-app/
├── 📁 frontend/                 # React application
│   ├── 📁 public/              # Static files
│   ├── 📁 src/
│   │   ├── 📁 components/      # React components
│   │   ├── 📁 context/         # Context providers
│   │   ├── App.js              # Main app component
│   │   ├── index.js            # Entry point
│   │   └── index.css           # Global styles
│   └── package.json            # Dependencies
├── 📁 backend/                  # FastAPI server
│   ├── main.py                 # FastAPI application
│   ├── database.py             # Database models
│   ├── auth.py                 # Authentication logic
│   ├── schemas.py              # Pydantic schemas
│   ├── requirements.txt        # Python dependencies
│   └── run.py                  # Development server
├── 📄 PROJECT_ANALYSIS.md       # Detailed technical analysis
├── 📄 INTERVIEW_QUESTIONS.md    # Comprehensive Q&A guide
├── 📄 start.sh                 # Automated startup script
└── 📄 README.md                # This file
```

## 🚀 Quick Start

### Option 1: Automated Setup (Recommended)
```bash
# Make the script executable and run
chmod +x start.sh
./start.sh
```

### Option 2: Manual Setup

#### Backend Setup
```bash
cd backend
python3 -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
python main.py
```

#### Frontend Setup
```bash
cd frontend
npm install
npm start
```

## 🔗 API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/auth/register` | User registration |
| POST | `/auth/login` | User authentication |

### Tasks Management
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/tasks` | Get user tasks (with filtering) |
| POST | `/tasks` | Create new task |
| GET | `/tasks/{id}` | Get specific task |
| PUT | `/tasks/{id}` | Update task |
| DELETE | `/tasks/{id}` | Delete task |

### Categories
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/categories` | Get user categories |
| POST | `/categories` | Create new category |

## 📊 Database Schema

### Users Table
- `id` (Primary Key)
- `username` (Unique)
- `email` (Unique)
- `hashed_password`
- `created_at`

### Tasks Table
- `id` (Primary Key)
- `title`
- `description`
- `completed` (Boolean)
- `priority` (high/medium/low)
- `due_date`
- `created_at`, `updated_at`
- `user_id` (Foreign Key)
- `category_id` (Foreign Key)

### Categories Table
- `id` (Primary Key)
- `name`
- `color`
- `user_id` (Foreign Key)

## 🔐 Security Features

- **Password Hashing**: Bcrypt with salt
- **JWT Authentication**: Secure token-based auth
- **Input Validation**: Pydantic model validation
- **SQL Injection Prevention**: SQLAlchemy ORM
- **CORS Configuration**: Secure cross-origin requests
- **Route Protection**: Middleware-based authentication

## 🎯 Key Learning Outcomes

This project demonstrates proficiency in:

- **Full-Stack Development**: End-to-end application development
- **Modern React Patterns**: Hooks, Context API, functional components
- **API Design**: RESTful principles and documentation
- **Database Design**: Relational modeling and ORM usage
- **Authentication Systems**: JWT implementation and security
- **State Management**: Global and local state handling
- **Responsive Design**: Mobile-first CSS and theming
- **Development Workflow**: Project setup and deployment

## 📚 Additional Resources

- **[Detailed Project Analysis](./PROJECT_ANALYSIS.md)**: Technical deep-dive, architecture decisions, and implementation details
- **[Interview Questions & Answers](./INTERVIEW_QUESTIONS.md)**: 30+ comprehensive questions covering all aspects of the project
- **API Documentation**: Visit http://localhost:8000/docs after starting the backend

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

Built with ❤️ to demonstrate modern full-stack development practices.

---

**⭐ If you found this project helpful, please give it a star!**