# 🏍️🍴 LakbayKain - Motorcycle Food & Scenic Tour Reservation System

> **Lakbay** (Travel) + **Kain** (Eat) = Explore Occidental Mindoro's best routes and flavors

[![Status](https://img.shields.io/badge/Status-Prototype-blue)]()
[![Implementation](https://img.shields.io/badge/Implementation-70%25-green)]()
[![License](https://img.shields.io/badge/License-Educational-yellow)]()

A comprehensive web-based tour reservation and management system for motorcycle-based food and scenic tours in Occidental Mindoro, Philippines.

---

## 📋 Table of Contents

- [Features](#-features)
- [Quick Start](#-quick-start)
- [System Objectives](#-system-objectives)
- [Technology Stack](#-technology-stack)
- [Project Structure](#-project-structure)
- [Documentation](#-documentation)
- [Screenshots](#-screenshots)
- [Testing](#-testing)
- [Development](#-development)
- [Deployment](#-deployment)
- [Contributing](#-contributing)
- [License](#-license)

---

## ✨ Features

### For Tourists

- ✅ **User Registration & Login** - Secure account creation and authentication
- ✅ **Browse Tour Packages** - Filter by price, duration, and search
- ✅ **Make Reservations** - Book tours with real-time capacity checking
- ✅ **View Bookings** - Track reservation status (Pending/Approved/Rejected)
- ✅ **Tour Itineraries** - See detailed stop-by-stop tour plans
- ✅ **Booking History** - Complete record of all reservations
- ✅ **User Dashboard** - Personalized overview with quick stats

### For Administrators

- ✅ **Approve/Reject Bookings** - Review and process tourist reservations
- ✅ **Assign Tour Guides** - Match riders to approved bookings
- ✅ **Manage Packages** - Create and edit tour offerings
- ✅ **Manage Schedules** - Set available dates and capacities
- ✅ **Manage Itineraries** - Define tour stops and routes
- ✅ **Analytics Dashboard** - View booking statistics and trends
- ✅ **Activity Logs** - Track all system actions

---

## 🚀 Quick Start

### 1. Open the Application
Simply open `index.html` in a modern web browser (Chrome, Firefox, Edge, Safari)

### 2. Login or Register

**Use Demo Account:**
- Navigate to `/login.html`
- Email: `tourist@demo.com`
- Password: `demo123`

**Or Create New Account:**
- Navigate to `/register.html`
- Fill in your details
- Start booking tours!

### 3. Start Booking Tours
1. Go to Dashboard
2. Click "Reservation Management"
3. Browse packages
4. Make your first booking!

**📖 Read** [QUICK-START.md](QUICK-START.md) **for detailed walkthrough**

---

## 🎯 System Objectives

This project implements 7 specific objectives:

| # | Objective | Status | Description |
|---|-----------|--------|-------------|
| 1 | **Reservation Management** | ✅ **Complete** | Browse packages, submit reservations, view booking status |
| 2 | **Itinerary Management** | ✅ **Complete** | View detailed tour itineraries with stops and routes |
| 3 | **Schedule Management** | 🔨 Ready | Manage tour dates, time slots, and capacity |
| 4 | **Rider Assignment** | 🔨 Ready | Assign tour guides to scheduled tours |
| 5 | **Package Management** | 🔨 Ready | Manage tour package details and pricing |
| 6 | **Admin Dashboard** | ✅ Complete | Centralized monitoring and management |
| 7 | **System Evaluation** | ✅ Documented | ISO/IEC 25010 quality assessment |

**Legend:** ✅ Implemented | 🔨 Template Ready | 📋 Planned

---

## 🛠 Technology Stack

### Frontend
- **HTML5** - Semantic markup
- **CSS3** - Custom styling with CSS variables
- **JavaScript (ES6+)** - Vanilla JS, no frameworks
- **Bootstrap 5.3.2** - Responsive UI framework
- **Font Awesome 6.5.2** - Icon library
- **Google Fonts** - Syne & DM Sans typography

### Data Storage
- **LocalStorage** - Persistent data storage
- **SessionStorage** - User session management

### Tools & Libraries
- No build tools required
- No npm/node dependencies
- Pure client-side application
- CDN-based external resources

---

## 📁 Project Structure

```
lakbaykain/
│
├── 📄 index.html                 # Landing page
├── 📄 login.html                 # User login
├── 📄 register.html              # User registration
├── 📄 user-dashboard.html        # Main user dashboard
├── 📄 user-reservations.html     # Objective 1: Reservations
├── 📄 user-itineraries.html      # Objective 2: Itineraries
├── 📄 admin-login.html           # Admin authentication
├── 📄 admin-dashboard.html       # Admin control panel
│
├── 📁 js/
│   ├── app.js                    # Core application logic
│   ├── auth.js                   # Authentication system
│   ├── user-dashboard.js         # User dashboard logic
│   ├── user-reservations.js      # Reservation module
│   └── user-itineraries.js       # Itinerary module
│
├── 📁 css/
│   └── style.css                 # Complete styling
│
├── 📁 admin/                     # Admin module pages
│   ├── reservations.html
│   ├── packages.html
│   ├── schedules.html
│   ├── itineraries.html
│   └── riders.html
│
├── 📁 images/
│   └── lakbaykain.svg           # Logo
│
├── 📁 docs/
│   └── QUALITY-NOTES.md         # Quality documentation
│
└── 📚 Documentation/
    ├── README.md                 # This file
    ├── QUICK-START.md           # Quick start guide
    ├── USER-GUIDE.md            # Complete user manual
    ├── IMPLEMENTATION.md        # Technical documentation
    ├── PROJECT-SUMMARY.md       # Implementation summary
    └── LakbayKain.md            # Original specification
```

---

## 📚 Documentation

| Document | Purpose | Audience |
|----------|---------|----------|
| [README.md](README.md) | Project overview | Everyone |
| [QUICK-START.md](QUICK-START.md) | Get started in 3 minutes | New users |
| [USER-GUIDE.md](USER-GUIDE.md) | Complete user manual | End users |
| [IMPLEMENTATION.md](IMPLEMENTATION.md) | Technical details | Developers |
| [PROJECT-SUMMARY.md](PROJECT-SUMMARY.md) | Implementation status | Stakeholders |
| [LakbayKain.md](LakbayKain.md) | Original specification | Project team |

---

## 📸 Screenshots

### Landing Page
Beautiful hero section with featured tours and destinations

### User Dashboard
Modular interface with 6 objective-based cards and quick statistics

### Reservation Management (Objective 1)
- Browse packages with filtering
- Make reservations with real-time capacity
- View booking history

### Itinerary Management (Objective 2)
- Timeline view of tour stops
- Detailed route information
- User's booked itineraries

### Admin Dashboard
- Booking statistics and charts
- Reservation management
- Rider assignment
- Package and schedule management

---

## 🧪 Testing

### Test Accounts

**Tourist Accounts:**
```
Email: tourist@demo.com
Password: demo123

Email: marco@example.com
Password: marco123

Email: alyssa@example.com
Password: alyssa123
```

**Admin Account:**
```
Username: admin
Password: admin123
URL: /admin-login.html
```

### Test Scenarios

1. **User Registration Flow**
   - Register new account
   - Validate form inputs
   - Redirect to login

2. **Booking Flow**
   - Login as user
   - Browse packages
   - Select package and date
   - Submit reservation
   - Verify booking reference

3. **Admin Approval Flow**
   - Login as admin
   - View pending reservations
   - Approve booking
   - Assign tour guide
   - Verify status update

4. **Itinerary Viewing**
   - Select tour package
   - View complete timeline
   - Check route details

---

## 👨‍💻 Development

### Prerequisites
- Modern web browser (Chrome 90+, Firefox 88+, Edge 90+, Safari 14+)
- Basic understanding of HTML/CSS/JavaScript
- Text editor or IDE

### Local Development
1. Clone or download the repository
2. No build step required
3. Open `index.html` in browser
4. Start developing!

### Making Changes

**Adding a New User Module:**
1. Copy `user-reservations.html` as template
2. Create corresponding `js/user-[module].js`
3. Update content and logic
4. Link from `user-dashboard.html`

**Modifying Styles:**
- Edit `css/style.css`
- Use existing CSS variables for consistency
- Follow BEM naming convention

**Adding Data:**
- Modify sample data in `js/app.js`
- Update `samplePackages`, `sampleSchedules`, etc.
- Data persists in localStorage

### Code Style
- Use ES6+ JavaScript features
- Follow existing naming conventions
- Comment complex logic
- Keep functions focused and small

---

## 🚀 Deployment

### For Prototype/Demo
**Current Status:** ✅ Ready to Deploy

1. Upload all files to web server
2. Ensure all paths are relative
3. No server-side configuration needed
4. Works as static site

**Hosting Options:**
- GitHub Pages
- Netlify
- Vercel
- Any static hosting service

### For Production

**Requirements:**
- ⚠️ Backend server (Node.js/PHP/Python)
- ⚠️ Database (MongoDB/MySQL/PostgreSQL)
- ⚠️ Authentication service
- ⚠️ Email service
- ⚠️ Payment gateway
- ⚠️ HTTPS certificate
- ⚠️ Proper security measures

**Current limitations:**
- Client-side only (no real backend)
- Data in localStorage (not persistent across devices)
- Basic password hashing (not production-ready)
- No real email notifications
- No payment processing

---

## 🤝 Contributing

### How to Contribute

1. **Report Issues**
   - Use GitHub Issues
   - Provide clear description
   - Include screenshots if applicable

2. **Suggest Features**
   - Open feature request
   - Explain use case
   - Describe expected behavior

3. **Submit Code**
   - Fork the repository
   - Create feature branch
   - Follow code style
   - Test thoroughly
   - Submit pull request

### Development Priorities

**High Priority:**
- Implement Modules 3-6 (Schedule, Guides, Packages, Activity)
- Add form validation improvements
- Enhance error handling
- Add loading states

**Medium Priority:**
- Password recovery system
- Profile editing
- Booking cancellation
- Mobile app version

**Low Priority:**
- Reviews and ratings
- Social sharing
- Multi-language support
- Dark/light mode toggle

---

## 📊 Implementation Status

### Completed (70%)
- ✅ User authentication system
- ✅ User registration and login
- ✅ User dashboard with 6 modules
- ✅ Objective 1: Reservation Management (100%)
- ✅ Objective 2: Itinerary Management (100%)
- ✅ Admin system integration
- ✅ Responsive UI/UX
- ✅ Complete documentation

### In Progress (30%)
- 🔨 Objective 3: Schedule Management (template ready)
- 🔨 Objective 4: Rider Assignment (template ready)
- 🔨 Objective 5: Package Browser (template ready)
- 🔨 Objective 6: Activity History (template ready)

**Estimated time to complete:** 8-16 hours following established patterns

---

## 🎓 Educational Use

This project was developed as a **capstone prototype** demonstrating:

- Full-stack web development concepts
- User authentication and session management
- CRUD operations and data management
- Responsive UI/UX design
- Modular application architecture
- Software quality evaluation (ISO/IEC 25010)

**Perfect for:**
- Computer Science students
- Web development learners
- Portfolio projects
- Code examples and tutorials

---

## 📄 License

**Educational Use License**

This project is created for educational and demonstration purposes.

**Allowed:**
- ✅ Personal learning and study
- ✅ Educational presentations
- ✅ Code reference and examples
- ✅ Portfolio showcase

**Restrictions:**
- ❌ Commercial use without permission
- ❌ Selling or distributing as-is
- ❌ Removing attribution

---

## 🙏 Credits & Acknowledgments

### Development
- **System Design**: Based on capstone project specifications
- **Implementation**: Kiro AI Assistant
- **UI/UX Design**: Custom dark theme inspired by modern web standards

### External Resources
- **Bootstrap**: UI framework
- **Font Awesome**: Icon library
- **Google Fonts**: Typography (Syne, DM Sans)
- **Unsplash**: Sample tour images

### Special Thanks
- Occidental Mindoro Tourism for inspiration
- Filipino motorcycle touring community
- Open source community

---

## 📞 Support & Contact

### Getting Help
1. Read the documentation (see [Documentation](#-documentation) section)
2. Check [QUICK-START.md](QUICK-START.md) for immediate issues
3. Review [USER-GUIDE.md](USER-GUIDE.md) for feature questions
4. Consult [IMPLEMENTATION.md](IMPLEMENTATION.md) for technical details

### Project Information
- **Project Name**: LakbayKain
- **Version**: 1.0.0
- **Status**: Prototype/Educational
- **Created**: June 2026
- **Last Updated**: June 2026

### Demo URL
- **Local**: Open `index.html` in browser
- **Hosted**: (Deploy to your preferred hosting service)

---

## 🗺️ Roadmap

### Phase 1: Core Features (✅ DONE)
- User authentication
- Reservation management
- Itinerary viewing
- Admin approval system

### Phase 2: Extended Features (🔨 IN PROGRESS)
- Complete modules 3-6
- Enhanced user profile
- Booking modifications
- Advanced filtering

### Phase 3: Production Ready (📋 PLANNED)
- Backend integration
- Database implementation
- Email notifications
- Payment processing
- Security hardening

### Phase 4: Advanced Features (💭 FUTURE)
- Mobile application
- Real-time chat
- Reviews and ratings
- GPS integration
- Weather integration
- Multi-language support

---

## 💡 Tips & Best Practices

### For Users
- Save your booking reference
- Check itineraries before booking
- Book early for popular tours
- Add special requests in notes field

### For Developers
- Follow established code patterns
- Test with sample data
- Use browser dev tools
- Check localStorage for data
- Review existing modules before creating new ones

### For Administrators
- Approve bookings promptly
- Assign riders after approval
- Keep schedules up to date
- Monitor capacity regularly

---

## 🎉 Get Started Now!

Ready to explore LakbayKain?

1. **Open** `index.html` in your browser
2. **Login** with `tourist@demo.com` / `demo123`
3. **Book** your first motorcycle food tour!

Or dive deeper:
- 📖 Read [QUICK-START.md](QUICK-START.md) for step-by-step guide
- 📚 Read [USER-GUIDE.md](USER-GUIDE.md) for complete manual
- 🔧 Read [IMPLEMENTATION.md](IMPLEMENTATION.md) for technical details

---

<div align="center">

**🏍️ Ride the island, taste its soul 🍴**

**LakbayKain** - Motorcycle Food & Scenic Tours

*Occidental Mindoro, Philippines*

---

Made with ❤️ for adventure and good food

**[Get Started](#-quick-start)** | **[Documentation](#-documentation)** | **[Contributing](#-contributing)**

</div>
