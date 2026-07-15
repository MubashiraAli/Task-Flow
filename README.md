# TaskFlow - Full Stack Drag & Drop Todo Application

![TaskFlow](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![TaskFlow](https://img.shields.io/badge/Node.js-Express-339933?logo=express)
![TaskFlow](https://img.shields.io/badge/MongoDB-Mongoose-47A248?logo=mongodb)
![TaskFlow](https://img.shields.io/badge/JWT-Auth-000000?logo=jsonwebtokens)

TaskFlow is a production-ready task management application inspired by Notion and Trello. Built with React 19, Node.js, Express, and MongoDB.

---

## Features

- **User Authentication** — Register, login, logout with JWT cookies
- **Drag & Drop** — Reorder tasks with smooth drag and drop
- **Task Management** — Create, edit, delete, toggle complete
- **Search & Filter** — Instant search, filter by status/priority/category
- **Sort Options** — Sort by due date, priority, newest, oldest
- **Categories** — Organize tasks with custom categories
- **Progress Bar** — Visual progress tracking
- **Dark/Light Theme** — Toggle with persistent preference
- **Responsive Design** — Works on desktop, tablet, and mobile
- **Dashboard Stats** — Total, completed, active, high priority counts
- **Protected Routes** — Authenticated access only

---

## Tech Stack

### Frontend
- React 19
- Vite
- React Router DOM v7
- Axios
- React Icons
- @hello-pangea/dnd (drag & drop)
- Plain CSS with CSS variables

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT Authentication
- bcryptjs (password hashing)
- cookie-parser
- cors
- dotenv

---

## Project Structure

```
taskflow/
├── client/                     # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/         # Reusable UI components
│   │   │   ├── EmptyState.jsx
│   │   │   ├── FilterBar.jsx
│   │   │   ├── Loader.jsx
│   │   │   ├── Modal.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── ProgressBar.jsx
│   │   │   ├── ProtectedRoute.jsx
│   │   │   ├── SearchBar.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   ├── TaskCard.jsx
│   │   │   ├── TaskForm.jsx
│   │   │   ├── TaskList.jsx
│   │   │   ├── ThemeToggle.jsx
│   │   │   └── Toast.jsx
│   │   ├── context/            # React context providers
│   │   │   ├── AuthContext.jsx
│   │   │   ├── TaskContext.jsx
│   │   │   ├── ThemeContext.jsx
│   │   │   └── ToastContext.jsx
│   │   ├── pages/              # Page components
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Landing.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── NotFound.jsx
│   │   │   └── Register.jsx
│   │   ├── services/           # API service layer
│   │   │   ├── api.js
│   │   │   └── index.js
│   │   ├── styles/
│   │   │   └── index.css
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── server/                     # Express backend
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   └── taskController.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── User.js
│   │   └── Task.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── taskRoutes.js
│   ├── utils/
│   │   └── jwt.js
│   ├── .env
│   ├── package.json
│   └── server.js
│
└── README.md
```

---

## Installation

### Prerequisites
- Node.js v18+
- MongoDB (local or Atlas)

### 1. Clone the repository
```bash
git clone https://github.com/yourusername/taskflow.git
cd taskflow
```

### 2. Setup Backend
```bash
cd server
npm install
```

Create a `.env` file in `server/`:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/taskflow
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

### 3. Setup Frontend
```bash
cd client
npm install
```

### 4. Run Development Servers

**Backend:**
```bash
cd server
npm run dev
```

**Frontend (separate terminal):**
```bash
cd client
npm run dev
```

The app will be available at `http://localhost:5173`.

---

## API Documentation

### Authentication

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/auth/register` | Register a new user | No |
| POST | `/api/auth/login` | Login user | No |
| GET | `/api/auth/profile` | Get user profile | Yes |
| POST | `/api/auth/logout` | Logout user | Yes |

#### POST /api/auth/register
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

#### POST /api/auth/login
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

### Tasks (All routes require authentication)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tasks` | Get all tasks (with filters) |
| GET | `/api/tasks/:id` | Get single task |
| POST | `/api/tasks` | Create a task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |
| PATCH | `/api/tasks/:id/complete` | Toggle task completion |
| PATCH | `/api/tasks/reorder` | Reorder tasks |

#### Query Parameters for GET /api/tasks
| Parameter | Type | Description |
|-----------|------|-------------|
| search | string | Search by title (case-insensitive) |
| status | string | `all`, `active`, or `completed` |
| sort | string | `newest`, `oldest`, `dueDate`, `priority` |
| priority | string | `low`, `medium`, `high` |
| category | string | Filter by category name |

#### POST /api/tasks
```json
{
  "title": "Buy groceries",
  "description": "Milk, eggs, bread",
  "priority": "high",
  "category": "Personal",
  "dueDate": "2024-12-31"
}
```

#### PATCH /api/tasks/reorder
```json
{
  "tasks": [
    { "_id": "task_id_1", "order": 0 },
    { "_id": "task_id_2", "order": 1 }
  ]
}
```

---

## Deployment

### Frontend — Vercel

1. Push the `client` folder to a GitHub repository
2. Import the project in [Vercel](https://vercel.com)
3. Set the root directory to `client`
4. Set build command: `npm run build`
5. Set output directory: `dist`
6. Add environment variable:
   - No frontend env vars needed (API proxy handled by vite.config.js)

### Backend — Render

1. Push the `server` folder to a GitHub repository
2. Create a new Web Service in [Render](https://render.com)
3. Set root directory to `server`
4. Set build command: `npm install`
5. Set start command: `node server.js`
6. Add environment variables:
   - `PORT`: `5000`
   - `MONGO_URI`: Your MongoDB Atlas connection string
   - `JWT_SECRET`: A secure random string
   - `JWT_EXPIRES_IN`: `7d`
   - `CLIENT_URL`: Your Vercel app URL
   - `NODE_ENV`: `production`

### Database — MongoDB Atlas

1. Create a free cluster at [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a database user
3. Whitelist all IPs (0.0.0.0/0)
4. Copy the connection string and set as `MONGO_URI`

---

## Environment Variables

### Server (.env)
| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | `5000` |
| `MONGO_URI` | MongoDB connection string | Required |
| `JWT_SECRET` | JWT signing secret | Required |
| `JWT_EXPIRES_IN` | Token expiration | `7d` |
| `CLIENT_URL` | Frontend URL for CORS | `http://localhost:5173` |
| `NODE_ENV` | Environment mode | `development` |

---

## License

MIT
