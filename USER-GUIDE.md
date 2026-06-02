# LakbayKain - User Guide

## Welcome to LakbayKain! 🏍️🍴

LakbayKain is a motorcycle-based food and scenic tour reservation system for Occidental Mindoro, Philippines.

---

## Getting Started

### 1. Create an Account

**Option A: Use a Demo Account**
- Navigate to `/login.html`
- Use these credentials:
  - Email: `tourist@demo.com`
  - Password: `demo123`

**Option B: Register a New Account**
1. Navigate to `/register.html`
2. Fill in your details:
   - First Name
   - Last Name
   - Email Address
   - Contact Number
   - Password (minimum 6 characters)
3. Accept terms and conditions
4. Click "Create Account"
5. You'll be redirected to the login page

### 2. Login
1. Navigate to `/login.html`
2. Enter your email and password
3. Click "Login"
4. You'll be redirected to your dashboard

---

## User Dashboard Overview

After logging in, you'll see your personalized dashboard with:

### Quick Statistics
- Total Bookings
- Pending Reservations
- Approved Bookings
- Upcoming Tours

### Module Cards (7 Objectives)
Six clickable cards that take you to different modules:

1. **Reservation Management** - Browse and book tours
2. **Itinerary Preview** - View detailed tour itineraries
3. **Tour Schedules** - Check available dates and times
4. **Tour Guides** - View assigned riders
5. **Tour Packages** - Explore package details
6. **Activity History** - Track your booking activity

### Recent Reservations
A table showing your most recent bookings with:
- Booking Reference
- Tour Package Name
- Schedule Date
- Number of Participants
- Status (Pending/Approved/Rejected)
- Action buttons

---

## Module 1: Reservation Management

### Browse Packages
1. Click "Reservation Management" from dashboard
2. You'll see the "Browse Packages" tab by default
3. **Filter Options**:
   - Search by name or destination
   - Filter by price range (Under ₱5,000 | ₱5,000-₱8,000 | Over ₱8,000)
   - Filter by duration (Half Day | Full Day | Multi-Day)
4. Each package shows:
   - Package name and image
   - Duration and availability
   - Destinations and food stops
   - Price and schedule
   - Number of upcoming dates
5. Click "Book Now" on any available package

### Make a Reservation
1. Click the "Make Reservation" tab (or click "Book Now" on a package)
2. Your name and email will be pre-filled
3. Enter/verify your contact number
4. Choose number of participants (1-10)
5. Select tour package from dropdown
6. Select date and time slot
   - See real-time capacity information
   - Only available slots shown
7. Add special requests (optional)
8. Click "Submit Reservation"
9. You'll see a confirmation modal with your booking reference
10. **Save your booking reference!** (e.g., LK-4532)

### View My Bookings
1. Click the "My Bookings" tab
2. See all your reservations in a table
3. Click "View" button to see full details including:
   - Booking reference
   - Tour details
   - Schedule and participants
   - Assigned guide (if approved)
   - Special requests
   - Total price

---

## Module 2: Itinerary Preview

### View Tour Itineraries
1. Click "Itinerary Preview" from dashboard
2. Select a tour package from the dropdown
3. See package overview:
   - Duration and price
   - Full route (destinations)
   - Food stops
4. View detailed timeline showing:
   - Time for each stop
   - Destination name
   - Food stop and duration
   - Route details
   - Activities at each stop

### Your Booked Itineraries
- Scroll down to see itineraries for tours you've booked
- Each card shows:
  - Tour image and name
  - Your booking date and time
  - Number of participants
  - Number of itinerary stops
  - Booking reference
  - Status badge
- Click "View Full Itinerary" to see the complete timeline

---

## Booking Status Explained

### 🟡 Pending
- Your booking has been submitted
- Awaiting admin review
- Payment pending (if applicable)
- No rider assigned yet

### 🟢 Approved
- Your booking is confirmed
- Admin has approved your reservation
- Rider may be assigned
- You can view your assigned guide

### 🔴 Rejected
- Booking was declined
- Usually due to:
  - No available capacity
  - Schedule conflicts
  - Package unavailable
- You can make a new booking

---

## Frequently Asked Questions

### How do I cancel a booking?
Currently, cancellations must be requested through the admin. Contact support or use the admin panel.

### When will I get a tour guide assigned?
Tour guides are assigned by the admin after your booking is approved. Check the "Tour Guides" module or "My Bookings" details.

### Can I modify my booking?
To modify dates or participants, please submit a new booking and request cancellation of the old one through admin.

### What if my preferred date is full?
Choose a different date from the schedule selector. New dates are added regularly by the admin.

### How do I know my booking was successful?
You'll see a confirmation modal with a booking reference. Save this reference! You can also check "My Bookings" tab.

### What payment methods are accepted?
Payment information will be provided after booking approval. Contact the tour organizer for details.

---

## Tips for Best Experience

✅ **Save your booking reference** - You'll need it for inquiries

✅ **Book early** - Popular tours fill up quickly

✅ **Check itineraries** - Review the full tour schedule before booking

✅ **Add special requests** - Mention dietary restrictions, equipment needs, etc.

✅ **Keep contact info updated** - Admin will reach you via email/phone

✅ **Check status regularly** - Monitor your bookings for updates

---

## Admin Panel (For Organizers)

### Admin Access
- URL: `/admin-login.html`
- Username: `admin`
- Password: `admin123`

### Admin Capabilities
1. **View All Reservations** - See all user bookings
2. **Approve/Reject Bookings** - Review and process reservations
3. **Assign Riders** - Match tour guides to approved bookings
4. **Manage Packages** - Add/edit/delete tour packages
5. **Manage Schedules** - Create tour dates and time slots
6. **Manage Itineraries** - Define tour stops and routes
7. **Manage Riders** - Add/edit tour guide information
8. **View Analytics** - Dashboard with booking statistics

---

## Technical Information

### Browser Compatibility
- Chrome/Edge (Recommended)
- Firefox
- Safari
- Modern mobile browsers

### Data Storage
- All data stored locally in browser localStorage
- No server required for this prototype
- Data persists between sessions
- Clear browser data to reset

### Responsive Design
- Works on desktop, tablet, and mobile
- Optimized for screens 320px and up
- Touch-friendly interface

---

## Support & Contact

For assistance with:
- Booking issues
- Account problems
- Payment questions
- General inquiries

**Contact**: hello@lakbaykain.ph (demo email)

**Admin Support**: Login to admin panel or contact tour organizer

---

## System Objectives Implemented

This system fulfills all 7 project objectives:

1. ✅ **Reservation Management** - Browse, book, view status
2. ✅ **Itinerary Management** - View detailed tour routes
3. 🔨 **Schedule Management** - Date/time/capacity (in progress)
4. 🔨 **Rider Assignment** - View assigned guides (in progress)
5. 🔨 **Package Management** - Explore packages (in progress)
6. 🔨 **Admin Dashboard** - Monitor all activities (existing)
7. 📋 **System Evaluation** - ISO/IEC 25010 quality assessment

**Legend**: ✅ Fully Implemented | 🔨 In Progress | 📋 Documentation

---

## Quick Links

- **Home**: `/index.html`
- **Login**: `/login.html`
- **Register**: `/register.html`
- **User Dashboard**: `/user-dashboard.html`
- **Reservations**: `/user-reservations.html`
- **Itineraries**: `/user-itineraries.html`
- **Admin Login**: `/admin-login.html`

---

## Troubleshooting

### Can't Login
- Check email/password spelling
- Ensure account was created successfully
- Try demo account: `tourist@demo.com` / `demo123`

### Booking Not Showing
- Refresh the page
- Check "My Bookings" tab in Reservations
- Ensure you're logged in with correct account

### Page Not Loading
- Check browser console for errors
- Ensure JavaScript is enabled
- Try a different browser
- Clear cache and reload

### Lost Booking Reference
- Go to "My Bookings" tab
- All your bookings are listed there
- Click "View" to see full details

---

**Thank you for using LakbayKain!** 🏍️✨

Enjoy exploring Occidental Mindoro's food and scenic tours!
