# ResumeAI - AI-Powered Resume Builder

A full-stack AI-powered resume builder with a modern glassmorphism UI, drag-and-drop editor, multiple professional templates, ATS scoring, and PDF export.

## Features

- **AI-Powered Content Generation** - Auto-generate bullet points, professional summaries, and skill suggestions using OpenAI (with offline fallback)
- **Drag & Drop Editor** - Reorder resume sections with intuitive drag-and-drop
- **4 Professional Templates** - Modern, Classic, Creative, and Executive (premium)
- **Live Preview** - See changes in real-time as you edit
- **ATS Score Checker** - Client-side resume compatibility analysis against job descriptions
- **PDF Export** - Download high-quality PDF resumes (jsPDF + html2canvas)
- **Auto-Save** - Changes saved automatically every 3 seconds
- **Session Management** - View and revoke active sessions from Settings
- **JWT Authentication** - Secure user registration and login
- **Mock Payment System** - Simulated Stripe checkout for premium templates
- **Glassmorphism UI** - Modern translucent design with gradient backgrounds

## Tech Stack

**Frontend:** React 19, Vite 7, Tailwind CSS 4, Zustand, @dnd-kit, Framer Motion, jsPDF + html2canvas
**Backend:** Node.js 18+, Express 5, MongoDB (Mongoose 9), JWT, OpenAI SDK
**Deployment:** Vercel (frontend) + Railway (backend)

> See [REQUIREMENTS.md](REQUIREMENTS.md) for full dependency list and environment variable reference.

## Project Structure

```
ai-resume-builder/
├── client/                    # React frontend (Vite)
│   ├── src/
│   │   ├── api/              # Axios API client layer
│   │   ├── components/       # React components
│   │   │   ├── ui/           # Glass UI primitives
│   │   │   ├── layout/       # Navbar, PageWrapper
│   │   │   ├── auth/         # Login, Register, ProtectedRoute
│   │   │   ├── dashboard/    # Resume list, cards
│   │   │   ├── editor/       # Section editors, drag-and-drop
│   │   │   ├── preview/      # Resume templates, live preview
│   │   │   ├── ats/          # ATS score checker
│   │   │   ├── settings/     # Session management
│   │   │   ├── templates/    # Template gallery
│   │   │   └── payment/      # Pricing, mock checkout
│   │   ├── hooks/            # Custom hooks (auto-save, debounce)
│   │   ├── store/            # Zustand state management
│   │   ├── utils/            # Client-side utilities (ATS analyzer, AI fallback)
│   │   └── pages/            # Route-level pages
│   └── package.json
│
├── server/                    # Express backend
│   ├── src/
│   │   ├── config/           # DB, CORS, OpenAI, env setup
│   │   ├── models/           # Mongoose schemas (User, Resume, Session)
│   │   ├── routes/           # Express route definitions
│   │   ├── controllers/      # Route handlers
│   │   ├── middleware/       # Auth, error handler, rate limiter
│   │   ├── services/         # AI service, payment service
│   │   ├── utils/            # Helpers, prompts, error classes
│   │   └── seeds/            # Database seed data
│   └── package.json
│
├── REQUIREMENTS.md            # Full dependency & environment reference
├── setup.sh                   # Setup script (macOS/Linux)
├── setup.bat                  # Setup script (Windows)
├── .gitignore
└── README.md
```

## Quick Start

### Option 1: Setup Script

```bash
# macOS / Linux
chmod +x setup.sh && ./setup.sh

# Windows
setup.bat
```

### Option 2: Manual Setup

#### Prerequisites

- Node.js 18+ ([download](https://nodejs.org))
- MongoDB Atlas account ([free tier](https://www.mongodb.com/atlas))
- OpenAI API key (optional — AI features have offline fallback)

#### 1. Clone and Install

```bash
git clone <repo-url>
cd ai-resume-builder

# Install server dependencies
cd server && npm install

# Install client dependencies
cd ../client && npm install
```

#### 2. Environment Setup

**Server** — Create `server/.env`:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/resume-builder
JWT_SECRET=your-secret-key-here
JWT_EXPIRES_IN=7d
OPENAI_API_KEY=sk-your-openai-key
CORS_ORIGIN=http://localhost:5173
```

**Client** — Create `client/.env`:
```env
VITE_API_URL=http://localhost:5000/api
VITE_APP_NAME=ResumeAI
```

#### 3. Seed Database (optional)

```bash
cd server
npm run seed
```

#### 4. Run Development Servers

```bash
# Terminal 1 - Server
cd server && npm run dev

# Terminal 2 - Client
cd client && npm run dev
```

Visit `http://localhost:5173`

## API Endpoints

### Auth
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/auth/register` | Register new user | No |
| POST | `/api/auth/login` | Login | No |
| GET | `/api/auth/me` | Get profile | Yes |
| PUT | `/api/auth/profile` | Update profile | Yes |
| POST | `/api/auth/logout` | Logout (delete session) | Yes |
| POST | `/api/auth/logout-all` | Logout all other sessions | Yes |

### Resumes
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/resumes` | List resumes | Yes |
| POST | `/api/resumes` | Create resume | Yes |
| GET | `/api/resumes/:id` | Get resume | Yes |
| PUT | `/api/resumes/:id` | Update resume | Yes |
| DELETE | `/api/resumes/:id` | Delete resume | Yes |
| POST | `/api/resumes/:id/duplicate` | Duplicate resume | Yes |

### Sessions
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/sessions` | List active sessions | Yes |
| DELETE | `/api/sessions/:id` | Revoke a session | Yes |
| DELETE | `/api/sessions` | Revoke all other sessions | Yes |

### AI
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/ai/generate-bullets` | AI bullet points | Yes |
| POST | `/api/ai/generate-summary` | AI summary | Yes |
| POST | `/api/ai/suggest-skills` | AI skill suggestions | Yes |
| POST | `/api/ai/improve-content` | AI content improvement | Yes |
| POST | `/api/ai/ats-score` | ATS analysis | Yes |

### Other
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/templates` | List templates | No |
| POST | `/api/payment/checkout` | Mock payment | Yes |

## Deployment

### Frontend (Vercel)
1. Connect your GitHub repo to Vercel
2. Set root directory to `client`
3. Set environment variables (`VITE_API_URL`, `VITE_APP_NAME`)
4. Deploy

### Backend (Railway)
1. Connect your GitHub repo to Railway
2. Set root directory to `server`
3. Set environment variables (see `server/.env.example`)
4. Deploy

## Resume Templates

| Template | Style | Access |
|----------|-------|--------|
| Modern | Two-column, blue accent, clean | Free |
| Classic | Single-column, serif, traditional | Free |
| Creative | Sidebar, bold colors, profile circle | Free |
| Executive | Elegant, serif, amber accents | Premium |

## License

MIT
