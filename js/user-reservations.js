// User Reservations Module - Objective 1
// Browse packages, submit reservations, view booking status

(function() {
  'use strict';

  // Require authentication
  if (!auth.requireAuth('login.html')) return;

  const profile = auth.getUserProfile();
  if (!profile) {
    auth.logout();
    return;
  }

  // Update user name
  const navName = document.getElementById('navUserName');
  if (navName) navName.textContent = profile.firstName;

  // Initialize
  function init() {
    loadPackages();
    setupFilters();
    setupReservationForm();
    loadMyBookings();
  }

  // Load and display packages
  function loadPackages() {
    const { packages } = getData();
    const grid = document.getElementById('packagesGrid');
    if (!grid) return;

    renderPackages(packages);
  }

  // Render packages to grid
  function renderPackages(packages) {
    const grid = document.getElementById('packagesGrid');
    
    const html = packages.map(pkg => {
      const isAvailable = pkg.availability !== 'Closed';
      const schedules = getSchedulesForTour(pkg.id);
      const upcomingCount = schedules.length;

      return `
        <div class="col-lg-4 col-md-6">
          <div class="card h-100 tour-card border-0 overflow-hidden shadow-sm">
            <div class="card-img-wrap">
              <span class="badge ${pkg.availability === 'Available' ? 'badge-secondary-accent' : 'badge-accent'} availability-pill">${pkg.availability}</span>
              <img src="${pkg.image}" alt="${pkg.name}" class="card-img-top" loading="lazy">
            </div>
            <div class="card-body">
              <h5 class="card-title text-white">${pkg.name}</h5>
              <p class="text-white-75 mb-2"><i class="fa-solid fa-clock me-1 text-accent"></i>${pkg.duration}</p>
              <p class="text-white-75 small mb-2"><strong>Destinations:</strong> ${pkg.destinations.join(', ')}</p>
              <p class="text-white-75 small mb-2"><strong>Food stops:</strong> ${pkg.foodStops.slice(0, 2).join(', ')}${pkg.foodStops.length > 2 ? '...' : ''}</p>
              ${upcomingCount ? `<p class="text-white-75 small"><i class="fa-solid fa-calendar me-1 text-secondary-accent"></i>${upcomingCount} upcoming date${upcomingCount !== 1 ? 's' : ''}</p>` : '<p class="text-white-75 small text-muted">No upcoming schedules</p>'}
            </div>
            <div class="card-footer d-flex justify-content-between align-items-center">
              <span class="fw-bold text-accent">${formatPrice(pkg.price)}</span>
              ${isAvailable && upcomingCount > 0 
                ? `<button class="btn btn-sm btn-accent" onclick="selectPackageForBooking('${pkg.id}')">Book Now</button>`
                : `<span class="small text-muted">${pkg.availability === 'Closed' ? 'Closed' : 'No dates'}</span>`
              }
            </div>
          </div>
        </div>
      `;
    }).join('');

    grid.innerHTML = html || '<div class="col-12"><p class="text-white-75 text-center">No packages available.</p></div>';
  }

  // Setup filter handlers
  function setupFilters() {
    const search = document.getElementById('packageSearch');
    const price = document.getElementById('packagePrice');
    const duration = document.getElementById('packageDuration');

    [search, price, duration].forEach(el => {
      if (el) el.addEventListener('input', filterPackages);
    });
  }

  // Filter packages
  function filterPackages() {
    const { packages } = getData();
    const searchVal = document.getElementById('packageSearch')?.value.toLowerCase() || '';
    const priceVal = document.getElementById('packagePrice')?.value || 'all';
    const durationVal = document.getElementById('packageDuration')?.value || 'all';

    const filtered = packages.filter(pkg => {
      const matchSearch = `${pkg.name} ${pkg.destinations.join(' ')} ${pkg.foodStops.join(' ')}`.toLowerCase().includes(searchVal);
      
      const matchPrice = priceVal === 'all' ||
        (priceVal === 'low' && pkg.price < 5000) ||
        (priceVal === 'mid' && pkg.price >= 5000 && pkg.price <= 8000) ||
        (priceVal === 'high' && pkg.price > 8000);
      
      const matchDuration = durationVal === 'all' ||
        (durationVal === 'half' && pkg.duration.toLowerCase().includes('half')) ||
        (durationVal === 'full' && pkg.duration.toLowerCase().includes('full')) ||
        (durationVal === 'multi' && pkg.duration.toLowerCase().includes('multi'));
      
      return matchSearch && matchPrice && matchDuration;
    });

    renderPackages(filtered);
  }

  // Select package for booking
  window.selectPackageForBooking = function(packageId) {
    // Switch to reserve tab
    const reserveTab = document.getElementById('reserve-tab');
    if (reserveTab) {
      const tab = new bootstrap.Tab(reserveTab);
      tab.show();
    }

    // Pre-select the package
    const tourSelect = document.getElementById('resTour');
    if (tourSelect) {
      tourSelect.value = packageId;
      populateScheduleOptions();
    }
  };

  // Setup reservation form
  function setupReservationForm() {
    const form = document.getElementById('userReservationForm');
    if (!form) return;

    // Pre-fill user info
    document.getElementById('resName').value = profile.fullName;
    document.getElementById('resEmail').value = profile.email;
    document.getElementById('resContact').value = profile.contact;

    // Populate tour packages
    const tourSelect = document.getElementById('resTour');
    const { packages } = getData();
    const available = packages.filter(p => p.availability !== 'Closed');
    
    tourSelect.innerHTML = available.map(pkg => 
      `<option value="${pkg.id}">${pkg.name} - ${formatPrice(pkg.price)}</option>`
    ).join('');

    // Setup change handlers
    tourSelect.addEventListener('change', populateScheduleOptions);
    populateScheduleOptions();

    // Form submission
    form.addEventListener('submit', handleReservationSubmit);
  }

  // Handle reservation form submit
  function handleReservationSubmit(event) {
    event.preventDefault();
    
    const form = event.target;
    if (!form.checkValidity()) {
      form.classList.add('was-validated');
      return;
    }

    const tourId = document.getElementById('resTour').value;
    const scheduleId = document.getElementById('resSchedule').value;
    const participants = parseInt(document.getElementById('resParticipants').value, 10);
    const contact = document.getElementById('resContact').value.trim();
    const notes = document.getElementById('resNotes').value.trim();

    const tour = findPackage(tourId);
    const schedule = findSchedule(scheduleId);

    if (!tour || !schedule) {
      alert('Invalid tour or schedule selection.');
      return;
    }

    if (getAvailableSlots(schedule) < participants) {
      alert(`Not enough capacity. Only ${getAvailableSlots(schedule)} slot(s) available.`);
      return;
    }

    // Create reservation
    const reservations = getData().reservations;
    const bookingRef = `LK-${Math.floor(1000 + Math.random() * 9000)}`;
    
    const newReservation = {
      id: `res-${Date.now()}`,
      name: profile.fullName,
      contact,
      email: profile.email,
      tourId,
      scheduleId,
      schedule: schedule.date,
      participants,
      notes,
      status: 'Pending',
      bookingRef,
      riderId: null
    };

    reservations.unshift(newReservation);
    writeStorage(storageKeys.reservations, reservations);
    syncScheduleReserved(scheduleId);
    logActivity('New reservation', `${profile.fullName} booked ${tour.name} (${bookingRef})`);

    // Show success modal
    showSuccessModal(newReservation, tour, schedule);
    
    // Reset form
    form.reset();
    form.classList.remove('was-validated');
    setupReservationForm();
    loadMyBookings();
  }

  // Show success modal
  function showSuccessModal(reservation, tour, schedule) {
    const receiptCard = document.getElementById('receiptCard');
    if (receiptCard) {
      receiptCard.innerHTML = `
        <p class="receipt-ref mb-0">Booking Reference · ${reservation.bookingRef}</p>
        <div class="receipt-row"><span>Name</span><strong>${reservation.name}</strong></div>
        <div class="receipt-row"><span>Tour</span><strong>${tour.name}</strong></div>
        <div class="receipt-row"><span>Date</span><strong>${schedule.date}</strong></div>
        <div class="receipt-row"><span>Time</span><strong>${schedule.timeSlot}</strong></div>
        <div class="receipt-row"><span>Participants</span><strong>${reservation.participants}</strong></div>
        <div class="receipt-row"><span>Price</span><strong>${formatPrice(tour.price * reservation.participants)}</strong></div>
        <div class="receipt-row"><span>Status</span><strong><span class="${statusBadgeClass('Pending')}">Pending Review</span></strong></div>
      `;
    }

    const modal = new bootstrap.Modal(document.getElementById('successModal'));
    modal.show();
  }

  // Load my bookings
  function loadMyBookings() {
    const tbody = document.getElementById('myBookingsTable');
    if (!tbody) return;

    const { reservations } = getData();
    const myReservations = reservations
      .filter(r => r.email.toLowerCase() === profile.email.toLowerCase())
      .sort((a, b) => new Date(b.schedule) - new Date(a.schedule));

    if (myReservations.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="6" class="text-center py-5">
            <i class="fa-solid fa-inbox fa-3x text-white-75 mb-3 d-block"></i>
            <p class="text-white-75 mb-3">You haven't made any reservations yet.</p>
            <button class="btn btn-accent btn-sm" onclick="document.getElementById('reserve-tab').click()">Make Your First Booking</button>
          </td>
        </tr>
      `;
      return;
    }

    tbody.innerHTML = myReservations.map(reservation => {
      const tour = findPackage(reservation.tourId);
      return `
        <tr>
          <td><strong>${reservation.bookingRef}</strong></td>
          <td>${tour ? tour.name : 'N/A'}</td>
          <td>${reservation.schedule}</td>
          <td>${reservation.participants}</td>
          <td><span class="${statusBadgeClass(reservation.status)}">${reservation.status}</span></td>
          <td>
            <button class="btn btn-sm btn-outline-accent" onclick="viewBookingDetails('${reservation.id}')">
              <i class="fa-solid fa-eye"></i> View
            </button>
          </td>
        </tr>
      `;
    }).join('');
  }

  // View booking details
  window.viewBookingDetails = function(reservationId) {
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
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   BOOKING DETAILS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Reference: ${reservation.bookingRef}
Status: ${reservation.status}

Tour: ${tour ? tour.name : 'N/A'}
Date: ${reservation.schedule}
Time: ${schedule ? schedule.timeSlot : 'N/A'}

Participants: ${reservation.participants}
Total Price: ${tour ? formatPrice(tour.price * reservation.participants) : 'N/A'}

Contact: ${reservation.contact}
Email: ${reservation.email}

Guide: ${rider ? rider.name + ' (' + rider.contact + ')' : 'Not assigned yet'}

Special Requests:
${reservation.notes || 'None'}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    `.trim();

    alert(details);
  };

  // Initialize on load
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
