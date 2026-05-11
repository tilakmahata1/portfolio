# 🚀 Full Stack Developer Portfolio

A modern, animated developer portfolio built with **React + Vite** (frontend) and **Django REST Framework** (backend).

---

## ✨ Features

- Animated particle hero with typewriter text effect
- Scroll-triggered Framer Motion animations throughout
- Projects loaded dynamically from Django REST API
- Contact form that saves to database + optional email notification
- Glassmorphism dark-mode UI with electric cyan/blue accent colors
- Fully responsive (mobile-first)
- Admin panel for managing projects and messages

---

## 📁 Project Structure

```
portfolio/
├── portfolio-frontend/   ← React + Vite
└── portfolio-backend/    ← Django REST Framework
```

---

## 🔧 Backend Setup (Django)

### Prerequisites
- Python 3.10+
- pip

### Steps

```bash
cd portfolio-backend

# Create and activate virtual environment
python -m venv venv
source venv/bin/activate        # macOS/Linux
# or: venv\Scripts\activate     # Windows

# Install dependencies
pip install -r requirements.txt

# Run migrations
python manage.py migrate

# Seed initial project data
python manage.py seed_projects

# Create admin user (optional but recommended)
python manage.py createsuperuser

# Start development server
python manage.py runserver
```

The backend runs at **http://127.0.0.1:8000**

### API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/projects/` | List all projects |
| POST | `/api/contact/` | Submit contact form |

### Admin Panel
Visit **http://127.0.0.1:8000/admin/** to manage projects and view messages.

### Email Configuration
By default, contact form emails print to the console.
To enable real email sending, edit `portfolio_backend/settings.py`:
```python
EMAIL_BACKEND = 'django.core.mail.backends.smtp.EmailBackend'
EMAIL_HOST = 'smtp.gmail.com'
EMAIL_PORT = 587
EMAIL_USE_TLS = True
EMAIL_HOST_USER = 'your-email@gmail.com'
EMAIL_HOST_PASSWORD = 'your-app-password'
CONTACT_RECIPIENT_EMAIL = 'your-email@gmail.com'
```

---

## ⚛️ Frontend Setup (React + Vite)

### Prerequisites
- Node.js 18+
- npm

### Steps

```bash
cd portfolio-frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

The frontend runs at **http://localhost:5173** and automatically proxies `/api` requests to Django.

### Build for Production

```bash
npm run build
```

---

## 🎨 Customization Checklist

Search the codebase for `// TODO` comments — they mark every place to personalize:

- [ ] **Your Name** — in `Hero.jsx`, `About.jsx`, `Footer.jsx`, `index.html`
- [ ] **Profile photo** — place as `public/profile.jpg` and update `About.jsx`
- [ ] **Resume** — place as `public/resume.pdf`
- [ ] **Social links** — GitHub, LinkedIn, Email in `Hero.jsx`, `Contact.jsx`, `Footer.jsx`
- [ ] **Bio text** — `About.jsx`
- [ ] **Projects** — update seed data in `api/management/commands/seed_projects.py` or via Admin
- [ ] **Experience / Education** — `Experience.jsx`
- [ ] **Certifications** — `Certifications.jsx`
- [ ] **Testimonials** — `Testimonials.jsx`
- [ ] **Email config** — `portfolio_backend/settings.py`

---

## 🛠 Tech Stack

**Frontend:** React 18, Vite, Tailwind CSS, Framer Motion, React Router DOM, React Type Animation, Lucide React, Axios

**Backend:** Django 4.2, Django REST Framework, django-cors-headers, SQLite (dev) / PostgreSQL (prod)

---

## 🚀 Deployment Tips

- **Frontend:** Deploy to Vercel or Netlify — set `VITE_API_BASE_URL` to your production API URL and update `vite.config.js`
- **Backend:** Deploy to Railway, Render, or a VPS — set `DEBUG=False`, configure `ALLOWED_HOSTS`, switch to PostgreSQL
- **CORS:** Add your production frontend URL to `CORS_ALLOWED_ORIGINS` in `settings.py`

---

## 📝 License

MIT — feel free to use and adapt for your own portfolio.
