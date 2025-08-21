# Full-Stack Todo Application - Interview Questions & Answers

## 🎯 General Project Questions

### Q1: Can you walk me through the overall architecture of your todo application?

**Answer:** 
The application follows a three-tier architecture:

1. **Frontend (React)**: Single-page application with component-based architecture
2. **Backend (FastAPI)**: RESTful API server handling business logic and authentication
3. **Database (SQLite)**: Relational database with proper normalization

The frontend communicates with the backend through HTTP REST APIs, and the backend uses SQLAlchemy ORM to interact with the database. The architecture ensures separation of concerns and scalability.

### Q2: What was your decision-making process for choosing the technology stack?

**Answer:**
- **React**: Chosen for its component reusability, large ecosystem, and excellent developer experience
- **FastAPI**: Selected for its automatic API documentation, type hints, high performance, and modern Python features
- **SQLite**: Lightweight database perfect for development and small-scale deployment
- **SQLAlchemy**: Provides database abstraction and prevents SQL injection
- **JWT**: Industry standard for stateless authentication

## 🔐 Authentication & Security Questions

### Q3: How did you implement authentication in your application?

**Answer:**
I implemented JWT-based authentication:

1. **Registration**: User provides username, email, password → Password hashed with bcrypt → Stored in database
2. **Login**: Credentials verified → JWT token generated with expiration → Token sent to client
3. **Authorization**: Client sends token in Authorization header → Server validates token → User identified

```python
def create_access_token(data: dict, expires_delta: Optional[timedelta] = None):
    to_encode = data.copy()
    expire = datetime.utcnow() + (expires_delta or timedelta(minutes=15))
    to_encode.update({"exp": expire})
    return jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
```

### Q4: What security measures did you implement?

**Answer:**
1. **Password Security**: Bcrypt hashing with salt
2. **JWT Security**: Token expiration and secure secret key
3. **Input Validation**: Pydantic models for request validation
4. **SQL Injection Prevention**: SQLAlchemy ORM usage
5. **CORS Configuration**: Restricted origins for API access
6. **Authentication Middleware**: Protected routes requiring valid tokens

### Q5: How would you handle password reset functionality?

**Answer:**
I would implement:
1. **Reset Request**: User enters email → Generate secure token → Send email with reset link
2. **Token Validation**: Verify token validity and expiration
3. **Password Update**: Allow new password setting with token verification
4. **Security**: Token single-use, short expiration, secure random generation

## 🗄️ Database & Backend Questions

### Q6: Explain your database schema design.

**Answer:**
I designed a normalized relational schema:

```sql
Users (1) ←→ (N) Tasks
Users (1) ←→ (N) Categories
Categories (1) ←→ (N) Tasks
```

**Design Decisions:**
- **Users table**: Stores authentication and profile data
- **Categories table**: User-specific task categorization
- **Tasks table**: Core entity with foreign keys to users and categories
- **Relationships**: Proper foreign key constraints ensure data integrity
- **Timestamps**: Automatic created_at and updated_at tracking

### Q7: How did you handle database migrations and schema changes?

**Answer:**
Using SQLAlchemy's declarative base:
```python
Base.metadata.create_all(bind=engine)
```

For production, I would implement:
- **Alembic**: SQLAlchemy's migration tool
- **Version Control**: Track schema changes
- **Rollback Strategy**: Safe migration rollbacks
- **Data Migration**: Handle existing data during schema changes

### Q8: How would you optimize database performance?

**Answer:**
1. **Indexing**: Add indexes on frequently queried columns (user_id, category_id)
2. **Query Optimization**: Use select_related/joinedload for relationships
3. **Connection Pooling**: Implement connection pooling for concurrent requests
4. **Caching**: Redis for frequently accessed data
5. **Pagination**: Implement offset/limit for large datasets

```python
# Example optimization
@app.get("/tasks")
def get_tasks(skip: int = 0, limit: int = 100):
    return db.query(Task).options(joinedload(Task.category)).offset(skip).limit(limit).all()
```

## ⚛️ Frontend & React Questions

### Q9: How did you structure your React application?

**Answer:**
I used a feature-based structure:

```
src/
├── components/     # Reusable UI components
├── context/        # Global state management
├── App.js         # Main application component
└── index.css      # Global styles
```

**Key Patterns:**
- **Functional Components**: Using hooks for state management
- **Context API**: Global state for authentication and theme
- **Component Composition**: Reusable, single-responsibility components
- **Custom Hooks**: Extractable logic (could be added)

### Q10: Explain your state management approach.

**Answer:**
I used a hybrid approach:

1. **Context API**: Global state (authentication, theme)
```javascript
const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);
```

2. **Local State**: Component-specific state with useState
3. **Server State**: API calls with useEffect
4. **Form State**: Controlled components

**Benefits**: Avoids prop drilling, keeps state close to where it's used, minimal boilerplate.

### Q11: How did you handle API calls and error handling?

**Answer:**
I implemented a centralized approach:

```javascript
// API calls with error handling
const fetchTasks = async () => {
  try {
    const response = await axios.get('/tasks');
    setTasks(response.data);
  } catch (error) {
    console.error('Error fetching tasks:', error);
    // Could add toast notifications
  }
};
```

**Improvements I would add:**
- Custom hooks for API calls
- Global error boundary
- Toast notifications
- Retry logic
- Loading states

### Q12: How did you implement the theme switching functionality?

**Answer:**
I used CSS variables with Context API:

```javascript
const ThemeContext = createContext();

const toggleTheme = () => {
  const newTheme = theme === 'light' ? 'dark' : 'light';
  setTheme(newTheme);
  localStorage.setItem('theme', newTheme);
  document.documentElement.setAttribute('data-theme', newTheme);
};
```

CSS variables allow dynamic theme switching without component re-renders.

## 🔄 API Design Questions

### Q13: How did you design your REST API?

**Answer:**
I followed RESTful principles:

- **Resource-based URLs**: `/tasks`, `/categories`
- **HTTP Methods**: GET (read), POST (create), PUT (update), DELETE (delete)
- **Status Codes**: 200 (success), 201 (created), 404 (not found), 401 (unauthorized)
- **Consistent Response Format**: JSON with proper error messages
- **Filtering**: Query parameters for filtering and pagination

### Q14: How would you handle API versioning?

**Answer:**
Several approaches:
1. **URL Versioning**: `/api/v1/tasks`
2. **Header Versioning**: `Accept: application/vnd.api+json;version=1`
3. **Query Parameter**: `/tasks?version=1`

I prefer URL versioning for clarity and caching benefits.

### Q15: How would you implement rate limiting?

**Answer:**
Using middleware:
```python
from slowapi import Limiter
from slowapi.util import get_remote_address

limiter = Limiter(key_func=get_remote_address)

@app.get("/tasks")
@limiter.limit("100/minute")
def get_tasks():
    pass
```

**Strategies:**
- **Fixed Window**: Simple but can have burst issues
- **Sliding Window**: More accurate but complex
- **Token Bucket**: Allows bursts within limits

## 🧪 Testing Questions

### Q16: How would you test this application?

**Answer:**

**Frontend Testing:**
```javascript
// Component testing with React Testing Library
test('renders task item correctly', () => {
  render(<TaskItem task={mockTask} />);
  expect(screen.getByText('Test Task')).toBeInTheDocument();
});
```

**Backend Testing:**
```python
def test_create_task():
    response = client.post("/tasks", json={"title": "Test Task"})
    assert response.status_code == 201
    assert response.json()["title"] == "Test Task"
```

**Test Types:**
- Unit tests for individual functions
- Integration tests for API endpoints
- E2E tests for user workflows

### Q17: How would you implement CI/CD for this project?

**Answer:**
Using GitHub Actions:

```yaml
name: CI/CD Pipeline
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Setup Python
        uses: actions/setup-python@v2
      - name: Install dependencies
        run: pip install -r requirements.txt
      - name: Run tests
        run: pytest
      - name: Run frontend tests
        run: npm test
```

## 🚀 Performance & Scalability Questions

### Q18: How would you optimize the application for production?

**Answer:**

**Frontend Optimization:**
- Code splitting with React.lazy()
- Bundle analysis and optimization
- Image optimization and lazy loading
- Service worker for caching
- CDN for static assets

**Backend Optimization:**
- Database connection pooling
- Redis caching for frequent queries
- API response compression
- Database query optimization
- Async processing for heavy operations

### Q19: How would you scale this application?

**Answer:**

**Horizontal Scaling:**
- Load balancer (Nginx/HAProxy)
- Multiple API server instances
- Database read replicas
- Microservices architecture

**Vertical Scaling:**
- Increase server resources
- Database optimization
- Caching layers

**Architecture Changes:**
- Message queues (Redis/RabbitMQ)
- Microservices separation
- Event-driven architecture

### Q20: How would you monitor the application in production?

**Answer:**

**Application Monitoring:**
- **Logging**: Structured logging with correlation IDs
- **Metrics**: Response times, error rates, throughput
- **Health Checks**: Endpoint monitoring
- **Error Tracking**: Sentry for error reporting

**Infrastructure Monitoring:**
- **Server Metrics**: CPU, memory, disk usage
- **Database Monitoring**: Query performance, connections
- **Network Monitoring**: Latency, bandwidth

**Tools**: Prometheus + Grafana, ELK stack, New Relic

## 🔧 DevOps & Deployment Questions

### Q21: How would you deploy this application?

**Answer:**

**Container Deployment:**
```dockerfile
# Backend Dockerfile
FROM python:3.12-slim
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

**Deployment Options:**
1. **Docker Compose**: Local/small deployments
2. **Kubernetes**: Large-scale orchestration
3. **Cloud Platforms**: AWS ECS, Google Cloud Run
4. **Traditional VPS**: Nginx + Gunicorn

### Q22: How would you handle environment configuration?

**Answer:**
Using environment variables:

```python
import os
from pydantic import BaseSettings

class Settings(BaseSettings):
    database_url: str = os.getenv("DATABASE_URL", "sqlite:///./todo.db")
    secret_key: str = os.getenv("SECRET_KEY", "dev-secret")
    
    class Config:
        env_file = ".env"
```

**Best Practices:**
- Never commit secrets to version control
- Use different configs for dev/staging/prod
- Validate required environment variables
- Use secret management services in production

## 🐛 Debugging & Problem-Solving Questions

### Q23: How would you debug a performance issue?

**Answer:**

**Identification:**
1. **Monitoring**: Check metrics for slow endpoints
2. **Profiling**: Use Python profilers (cProfile, py-spy)
3. **Database**: Analyze slow queries
4. **Frontend**: Browser dev tools, React DevTools

**Resolution:**
1. **Database**: Add indexes, optimize queries
2. **API**: Implement caching, optimize algorithms
3. **Frontend**: Code splitting, memoization
4. **Infrastructure**: Scale resources, add CDN

### Q24: How would you handle a security vulnerability?

**Answer:**

**Immediate Response:**
1. **Assess Impact**: Determine severity and affected systems
2. **Contain**: Temporarily disable affected features if critical
3. **Fix**: Implement security patch
4. **Test**: Verify fix doesn't break functionality

**Long-term:**
1. **Security Audit**: Review entire codebase
2. **Dependency Updates**: Keep libraries updated
3. **Security Testing**: Implement automated security scans
4. **Documentation**: Update security procedures

## 🔮 Future Enhancements Questions

### Q25: What features would you add to improve this application?

**Answer:**

**User Experience:**
- Real-time updates with WebSockets
- Drag-and-drop task reordering
- Bulk operations (select multiple tasks)
- Advanced search with filters
- Task templates and recurring tasks

**Technical Improvements:**
- Offline support with service workers
- Push notifications
- File attachments for tasks
- Task collaboration and sharing
- Advanced analytics and reporting

**Architecture:**
- Microservices separation
- Event sourcing for audit trails
- GraphQL API option
- Mobile app with React Native

### Q26: How would you implement real-time updates?

**Answer:**

**WebSocket Implementation:**
```python
# FastAPI WebSocket
@app.websocket("/ws")
async def websocket_endpoint(websocket: WebSocket):
    await websocket.accept()
    # Handle real-time task updates
```

**Frontend:**
```javascript
const ws = new WebSocket('ws://localhost:8000/ws');
ws.onmessage = (event) => {
  const update = JSON.parse(event.data);
  // Update task list in real-time
};
```

**Alternatives:**
- Server-Sent Events (SSE)
- Polling with short intervals
- Push notifications

## 📚 Learning & Growth Questions

### Q27: What challenges did you face and how did you overcome them?

**Answer:**

**Technical Challenges:**
1. **CORS Issues**: Learned about cross-origin policies and proper configuration
2. **Authentication Flow**: Implemented secure JWT handling with proper token management
3. **State Management**: Balanced between local state and global state effectively
4. **Database Relationships**: Designed proper foreign key relationships

**Problem-Solving Approach:**
- Research documentation and best practices
- Break down complex problems into smaller parts
- Test solutions incrementally
- Learn from community resources and examples

### Q28: What would you do differently if you started over?

**Answer:**

**Architecture Improvements:**
- Start with TypeScript for better type safety
- Implement comprehensive testing from the beginning
- Use a more robust database (PostgreSQL) for production readiness
- Implement proper logging and monitoring from day one

**Development Process:**
- Set up CI/CD pipeline early
- Use feature branches and proper Git workflow
- Implement code review process
- Add comprehensive documentation

**Technical Decisions:**
- Consider using Next.js for SSR benefits
- Implement proper error boundaries
- Use a state management library like Redux Toolkit for complex state
- Add comprehensive input validation

### Q29: How do you stay updated with new technologies?

**Answer:**

**Learning Resources:**
- Technical blogs and documentation
- Online courses and tutorials
- Open source contributions
- Tech conferences and meetups
- Peer code reviews and discussions

**Practical Application:**
- Side projects to experiment with new technologies
- Refactoring existing code with new patterns
- Contributing to open source projects
- Building proof-of-concepts

### Q30: How would you explain this project to a non-technical person?

**Answer:**

"I built a digital task management system, like a smart to-do list that you can access from any device. 

**What it does:**
- Helps people organize their tasks and stay productive
- Allows creating, editing, and tracking completion of tasks
- Provides categories and priorities to organize work
- Shows statistics about productivity

**How it works:**
- Users create an account and log in securely
- They can add tasks with details like due dates and priorities
- The system saves everything safely in a database
- Users can access their tasks from any web browser

**Why it's valuable:**
- Increases productivity through better organization
- Provides insights into work patterns
- Accessible from anywhere with internet
- Secure and private to each user

It's like having a personal assistant that never forgets and helps you stay organized!"

---

## 💡 Tips for Interview Success

1. **Be Honest**: If you don't know something, say so and explain how you'd find out
2. **Show Process**: Explain your thinking process, not just the final answer
3. **Ask Questions**: Clarify requirements and show engagement
4. **Use Examples**: Reference specific code from your project
5. **Discuss Trade-offs**: Show understanding of different approaches
6. **Stay Current**: Be prepared to discuss recent developments in your tech stack
7. **Practice**: Review your code before the interview
8. **Be Enthusiastic**: Show passion for the technologies and problem-solving

Remember: The goal is to demonstrate your problem-solving ability, technical knowledge, and growth mindset, not to know everything perfectly!