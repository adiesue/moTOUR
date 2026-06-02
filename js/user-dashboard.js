// User Dashboard Module
// Handles user-specific dashboard functionality

(function() {
  'use strict';

  // Require authentication
  if (!auth.requireAuth('login.html')) {
    return;
  }

  // Initialize dashboard on page load
  function initUserDashboard() {
    const profile = auth.getUserProfile();
    if (!profile) {
      auth.logout();
      return;
    }

    // Update user name in UI
    const welcomeName = document.getElementById('userWelcomeName');
    const navName = document.getElementById('navUserName');
    
    if (welcomeName) welcomeName.textContent = profile.firstName;
    if (navName) navName.textContent = profile.firstName;

    // Load user data
    loadQuickStats(profile);
    loadRecentReservations(profile);
  }

  // Load quick statistics
  function loadQuickStats(profile) {
    const container = document.getElementById('userQuickStats');
    if (!container) return;

    const { reservations } = getData();
    const userReservations = reservations.filter(r => r.email.toLowerCase() === profile.email.toLowerCase());

    const stats = {
      total: userReservations.length,
      pending: userReservations.filter(r => r.status === 'Pending').length,
      approved: userReservations.filter(r => r.status === 'Approved').length,
      upcoming: userReservations.filter(r => {
        const tourDate = new Date(r.schedule);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        return tourDate >= today && r.status !== 'Rejected';
      }).length
    };

    const statCards = [
      { title: 'Total Bookings', value: stats.total, icon: 'fa-book-open', color: 'accent' },
      { title: 'Pending', value: stats.pending, icon: 'fa-clock', color: 'warning' },
      { title: 'Approved', value: stats.approved, icon: 'fa-check-circle', color: 'success' },
      { title: 'Upcoming Tours', value: stats.upcoming, icon: 'fa-calendar-days', color: 'secondary-accent' }
    ];

    container.innerHTML = statCards.map(stat => `
      <div class="col-6 col-md-3">
        <div class="stat-card h-100">
          <div class="d-flex align-items-start justify-content-between gap-2">
            <div class="stat-icon-wrap"><i class="fa-solid ${stat.icon}" aria-hidden="true"></i></div>
            <span class="stat-label">${stat.title}</span>
          </div>
          <p class="stat-value mb-0">${stat.value}</p>
        </div>
      </div>
    `).join('');
  }

  // Load recent reservations
  function loadRecentReservations(profile) {
    const tbody = document.getElementById('userRecentReservations');
    if (!tbody) return;

    const { reservations } = getData();
    const userReservations = reservations
      .filter(r => r.email.toLowerCase() === profile.email.toLowerCase())
      .sort((a, b) => new Date(b.schedule) - new Date(a.schedule))
      .slice(0, 5);

    if (userReservations.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="6" class="text-center py-5">
            <i class="fa-solid fa-inbox fa-3x text-white-75 mb-3 d-block"></i>
            <p class="text-white-75 mb-3">You haven't made any reservations yet.</p>
            <a href="user-reservations.html" class="btn btn-accent btn-sm">Browse Packages</a>
          </td>
        </tr>
      `;
      return;
    }

    tbody.innerHTML = userReservations.map(reservation => {
      const tour = findPackage(reservation.tourId);
      const tourName = tour ? tour.name : 'Unknown Tour';
      
      return `
        <tr>
          <td><strong>${reservation.bookingRef}</strong></td>
          <td>${tourName}</td>
          <td>${reservation.schedule}</td>
          <td>${reservation.participants}</td>
          <td><span class="${statusBadgeClass(reservation.status)}">${reservation.status}</span></td>
          <td>
            <button class="btn btn-sm btn-outline-accent" onclick="viewReservationDetails('${reservation.id}')">
              <i class="fa-solid fa-eye"></i>
            </button>
          </td>
        </tr>
      `;
    }).join('');
  }

  // View reservation details
  window.viewReservationDetails = function(reservationId) {
    const { reservations } = getData();
    const reservation = reservations.find(r => r.id === reservationId);
    
    if (!reservation) {
      alert('Reservation not found.');
      return;
    }

    const tour = findPackage(reservation.tourId);
    const schedule = findSchedule(reservation.scheduleId);
    const rider = findRider(reservation.riderId);

    const details = `
Booking Reference: ${reservation.bookingRef}
Tour Package: ${tour ? tour.name : 'N/A'}
Date: ${reservation.schedule}
Time: ${schedule ? schedule.timeSlot : 'N/A'}
Participants: ${reservation.participants}
Status: ${reservation.status}
Assigned Guide: ${rider ? rider.name : 'Not assigned yet'}
Contact: ${reservation.contact}
Notes: ${reservation.notes || 'None'}
    `.trim();

    alert(details);
  };

  // Show profile modal
  window.showProfileModal = function() {
    const profile = auth.getUserProfile();
    if (!profile) return;

    const profileInfo = document.getElementById('profileInfo');
    if (profileInfo) {
      profileInfo.innerHTML = `
        <div class="mb-3">
          <label class="form-label text-white-75 small">Full Name</label>
          <p class="text-white mb-0">${profile.fullName}</p>
        </div>
        <div class="mb-3">
          <label class="form-label text-white-75 small">Email</label>
          <p class="text-white mb-0">${profile.email}</p>
        </div>
        <div class="mb-3">
          <label class="form-label text-white-75 small">Contact</label>
          <p class="text-white mb-0">${profile.contact}</p>
        </div>
        <div class="mb-3">
          <label class="form-label text-white-75 small">Member Since</label>
          <p class="text-white mb-0">${new Date(profile.createdAt).toLocaleDateString()}</p>
        </div>
      `;
    }

    const modal = new bootstrap.Modal(document.getElementById('profileModal'));
    modal.show();
  };

  // Initialize when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initUserDashboard);
  } else {
    initUserDashboard();
  }
})();
