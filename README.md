# 💄 Parlor Didii - Bridal Makeup & Beauty Salon

A full-stack beauty parlor management website with booking system, role-based access control, and elegant UI. Perfect for beauty salons offering services to brides-to-be and families.

![Status](https://img.shields.io/badge/Status-Active%20Development-blue)
![License](https://img.shields.io/badge/License-MIT-green)
![Version](https://img.shields.io/badge/Version-1.0.0-brightgreen)

---

## 🎯 Overview

**Parlor Didii** is a modern web application for beauty salon management featuring:
- 👰 Elegant bridal makeup & beauty services showcase
- 📅 Online booking system with appointment management
- 🔐 Multi-role authentication (Admin, Customer, Employee)
- 💅 Service gallery with before/after images
- ⭐ Testimonials and customer reviews
- 📱 Fully responsive design
- 🎨 Luxurious pink & gold aesthetic

---

## 🏗️ Project Architecture

### Stack Overview

```
Frontend (React + Vite)          Backend (Express.js + MongoDB)
├── React 18                     ├── Node.js
├── Vite                         ├── Express
├── Tailwind CSS                 ├── MongoDB (Mongoose)
├── Framer Motion                ├── JWT Authentication
├── React Router                 ├── bcryptjs (Password hashing)
└── Axios                        └── CORS enabled
```

### System Structure

```
beauty-parlor-website/
├── src/                         # Frontend React application
│   ├── components/              # Reusable React components
│   │   ├── Header.jsx
│   │   ├── Hero.jsx
│   │   ├── Services.jsx
│   │   ├── Gallery.jsx
│   │   ├── Testimonials.jsx
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   └── ProtectedRoute.jsx
│   ├── pages/                   # Page components
│   │   ├── LandingPage.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── admin/               # Admin dashboard pages
│   │   ├── customer/            # Customer portal pages
│   │   └── employee/            # Employee portal pages
│   ├── context/                 # React context (Auth)
│   ├── data/                    # Static data (services, testimonials)
│   └── App.jsx
├── backend/                     # Express backend
│   ├── server.js                # Main server file
│   ├── seed.js                  # Database seeding
│   ├── routes/                  # API routes
│   │   ├── authRoutes.js
│   │   ├── adminRoutes.js
│   │   ├── customerRoutes.js
│   │   ├── employeeRoutes.js
│   │   └── publicRoutes.js
│   ├── controllers/             # Route handlers
│   ├── models/                  # Mongoose schemas
│   ├── middleware/              # Auth middleware
│   └── config/                  # Database config
├── public/                      # Static assets
├── docs/                        # Documentation
└── index.html                   # HTML entry point
```

---

## 🚀 Getting Started

### Prerequisites

Before you begin, ensure you have installed:
- **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
- **npm** or **yarn** package manager
- **MongoDB** (local or cloud) - [Setup Guide](https://www.mongodb.com/docs/manual/installation/)
- **Git** - [Download](https://git-scm.com/)

### Installation

#### 1. Clone the Repository

```bash
git clone https://github.com/ajay-EY-1859/Parlor-Didii---Bridal-Makeup-Beauty-Salon.git
cd beauty-parlor-website
```

#### 2. Setup Backend

```bash
cd backend

# Install dependencies
npm install

# Create .env file
cat > .env << EOF
PORT=5000
MONGODB_URI=mongodb://localhost:27017/parlor-didii
JWT_SECRET=your_jwt_secret_key_here
NODE_ENV=development
EOF

# Seed database (optional)
npm run seed

# Start development server
npm run dev
```

Backend will run on `http://localhost:5000`

#### 3. Setup Frontend

```bash
cd ..

# Install dependencies
npm install

# Start development server
npm run dev
```

Frontend will run on `http://localhost:5173`

---

## 📖 Usage

### User Roles & Workflows

#### 👤 Customer
- Browse services and gallery
- Create account and log in
- Book appointments
- View and manage bookings
- Update profile
- Leave reviews/testimonials

#### 💼 Employee
- View assigned bookings
- Update availability/schedule
- Manage own profile
- Check customer details

#### 👨‍💼 Admin
- Manage customers
- Manage employees
- Manage bookings
- Edit site settings
- Upload gallery images
- Configure social links

### Authentication Flow

```
1. User registers with email & password
2. Password hashed with bcryptjs
3. JWT token issued on login
4. Token stored in HttpOnly cookie
5. Token validated for protected routes
6. Role-based access control enforced
```

---

## 🔧 Configuration

### Environment Variables (Backend)

Create `.env` file in `backend/` directory:

```env
# Server
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/parlor-didii

# JWT
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production

# CORS
CORS_ORIGIN=http://localhost:5173
```

### Development Commands

**Frontend:**
```bash
npm run dev      # Start Vite dev server
npm run build    # Build for production
npm run preview  # Preview production build
```

**Backend:**
```bash
npm run dev      # Start with watch mode
npm start        # Start server
npm run seed     # Populate database with sample data
```

---

## 📊 Database Models

### User Schema
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  phone: String,
  role: Enum ['customer', 'employee', 'admin'],
  profilePicture: String,
  createdAt: Date,
  updatedAt: Date
}
```

### Booking Schema
```javascript
{
  customerId: ObjectId (ref: User),
  employeeId: ObjectId (ref: User),
  service: String,
  appointmentDate: Date,
  appointmentTime: String,
  status: Enum ['pending', 'confirmed', 'completed', 'cancelled'],
  notes: String,
  amount: Number,
  createdAt: Date,
  updatedAt: Date
}
```

### SiteSettings Schema
```javascript
{
  galleryImages: [String],
  socialLinks: {
    whatsapp: String,
    instagram: String,
    facebook: String,
    phone: String
  },
  aboutText: String,
  updatedAt: Date
}
```

---

## 🎨 Design System

### Color Palette

| Color | Hex | Usage |
|-------|-----|-------|
| **Primary Pink** | #F8BBD9 | Backgrounds, accents |
| **Deep Pink** | #EC407A | Buttons, highlights |
| **Gold** | #D4AF37 | Icons, premium elements |
| **White** | #FFFFFF | Cards, text areas |
| **Dark Text** | #2D2D2D | Body text |
| **Light Gray** | #F5F5F5 | Section backgrounds |

### Typography

- **Font Family:** System fonts (fallback: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto)
- **Headings:** Bold, 1.2-2.5x base size
- **Body:** Regular, 1rem (16px)
- **Links:** Underlined on hover

---

## 📱 Responsive Design

- ✅ Mobile First Approach
- ✅ Tablet Optimized
- ✅ Desktop Enhanced
- ✅ Touch-Friendly Interactions
- ✅ Fast Loading with Code Splitting

---

## 🔒 Security Features

- ✅ **JWT Authentication** - Secure token-based auth
- ✅ **Password Hashing** - bcryptjs with salt rounds
- ✅ **CORS Protection** - Configured origin restrictions
- ✅ **Protected Routes** - Role-based access control
- ✅ **HTTP-Only Cookies** - Secure token storage
- ✅ **Input Validation** - Server-side validation on all endpoints

---

## 🚀 API Endpoints

### Authentication
```
POST   /api/auth/register      - Register new user
POST   /api/auth/login         - Login user
POST   /api/auth/logout        - Logout user
POST   /api/auth/verify        - Verify JWT token
```

### Customer
```
GET    /api/customer/profile   - Get customer profile
PUT    /api/customer/profile   - Update profile
POST   /api/customer/book      - Create booking
GET    /api/customer/bookings  - Get my bookings
PUT    /api/customer/booking/:id - Update booking
```

### Employee
```
GET    /api/employee/profile   - Get employee profile
PUT    /api/employee/profile   - Update profile
GET    /api/employee/bookings  - Get assigned bookings
GET    /api/employee/schedule  - Get availability
```

### Admin
```
GET    /api/admin/customers    - List customers
GET    /api/admin/employees    - List employees
GET    /api/admin/bookings     - List all bookings
GET    /api/admin/dashboard    - Dashboard stats
PUT    /api/admin/settings     - Update site settings
```

### Public
```
GET    /api/public/services    - Get services
GET    /api/public/gallery     - Get gallery
GET    /api/public/contact     - Contact info
```

---

## 📦 Dependencies

### Frontend
- **react** (18.2.0) - UI library
- **react-dom** (18.2.0) - React DOM rendering
- **react-router-dom** (6.22.0) - Client-side routing
- **axios** (1.6.0) - HTTP client
- **tailwindcss** (3.4.0) - CSS framework
- **framer-motion** (11.0.0) - Animation library
- **lucide-react** (0.300.0) - Icon library
- **react-hot-toast** (2.4.1) - Toast notifications
- **vite** (5.0.0) - Build tool

### Backend
- **express** (4.18.2) - Web framework
- **mongoose** (8.1.0) - MongoDB ODM
- **jsonwebtoken** (9.0.2) - JWT implementation
- **bcryptjs** (2.4.3) - Password hashing
- **cors** (2.8.5) - Cross-origin resource sharing
- **cookie-parser** (1.4.6) - Cookie parsing
- **dotenv** (16.4.0) - Environment variables

---

## 📋 Project Features (Current & Planned)

### ✅ Implemented
- [x] User authentication (Register, Login, Logout)
- [x] Role-based access (Customer, Employee, Admin)
- [x] Booking system
- [x] Customer profile management
- [x] Employee schedule
- [x] Admin dashboard
- [x] Responsive UI
- [x] Gallery showcase
- [x] Services listing

### 🔄 In Progress
- [ ] Email/SMS notifications
- [ ] Payment integration
- [ ] Review & rating system
- [ ] Offers & coupons system

### 📅 Future Roadmap
- [ ] Analytics & reports
- [ ] Inventory management
- [ ] Attendance & payroll
- [ ] PWA & push notifications
- [ ] Multi-language support
- [ ] WhatsApp bot integration
- [ ] Mobile app (React Native)

See [ROADMAP](./docs/future-features/00-ROADMAP.md) for detailed features.

---

## 🧪 Testing

```bash
# Frontend
npm run build    # Verify production build works

# Backend
npm run seed     # Test database connection & seeding
```

---

## 📚 Documentation

Comprehensive documentation available in `docs/` directory:

- **[PLAN.md](./docs/project%20docs/PLAN.md)** - Project planning & phases
- **[SRS.md](./docs/project%20docs/SRS.md)** - Software requirements
- **[PRD.md](./docs/project%20docs/PRD.md)** - Product requirements
- **[DETAILED_PLAN.md](./docs/project%20docs/DETAILED_PLAN.md)** - Detailed implementation plan

### Future Features Documentation
- [Online Payment Integration](./docs/future-features/01-ONLINE-PAYMENT.md)
- [Email/SMS Notifications](./docs/future-features/02-EMAIL-SMS-NOTIFICATIONS.md)
- [Analytics & Reports](./docs/future-features/03-ANALYTICS-REPORTS.md)
- [Review System](./docs/future-features/04-REVIEW-RATING-SYSTEM.md)
- [WhatsApp Bot](./docs/future-features/12-WHATSAPP-BOT.md)
- [Deployment Guide](./docs/future-features/13-DEPLOYMENT-GUIDE.md)

---

## 🐛 Troubleshooting

### Common Issues

**MongoDB Connection Failed**
```bash
# Check if MongoDB is running
mongod --version

# Start MongoDB locally
mongod

# Or use MongoDB Atlas (cloud): Update MONGODB_URI in .env
```

**Port Already in Use**
```bash
# Kill process on port 5000 (Backend)
lsof -i :5000
kill -9 <PID>

# Kill process on port 5173 (Frontend)
lsof -i :5173
kill -9 <PID>
```

**CORS Errors**
- Verify `CORS_ORIGIN` in `.env` matches frontend URL
- Check backend is running with correct CORS configuration

**JWT Errors**
- Clear browser cookies (Application > Storage > Cookies)
- Verify `JWT_SECRET` is set in `.env`
- Re-login to get new token

---

## 🤝 Contributing

Contributions are welcome! Follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Code Style Guidelines
- Use descriptive variable/function names
- Follow ESLint configuration
- Add comments for complex logic
- Test before submitting PR

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👤 Author

**Ajay Raj**
- 📧 Email: [raj183576@gmail.com](mailto:raj183576@gmail.com)
- 🔗 GitHub: [@ajay-EY-1859](https://github.com/ajay-EY-1859)
- 🎯 Project: [Parlor Didii Repository](https://github.com/ajay-EY-1859/Parlor-Didii---Bridal-Makeup-Beauty-Salon)

---

## 📞 Support & Contact

For issues, questions, or suggestions:
- 📧 Email: raj183576@gmail.com
- 🐛 Report bugs via [GitHub Issues](https://github.com/ajay-EY-1859/Parlor-Didii---Bridal-Makeup-Beauty-Salon/issues)
- 💬 Start discussions on [GitHub Discussions](https://github.com/ajay-EY-1859/Parlor-Didii---Bridal-Makeup-Beauty-Salon/discussions)

---

## 🙏 Acknowledgments

- **React Team** - For the amazing library
- **Tailwind CSS** - For the utility-first CSS framework
- **Express.js Community** - For the robust backend framework
- **MongoDB** - For the flexible database
- **All Contributors** - Thank you for your support!

---

**Made with 💖 for beautiful salons** | Last Updated: May 2026
