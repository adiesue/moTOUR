// User Packages Module - Objective 5
// Explore detailed tour package information

(function() {
  'use strict';

  if (!auth.requireAuth('login.html')) return;

  const profile = auth.getUserProfile();
  if (!profile) {
    auth.logout();
    return;
  }

  const navName = document.getElementById('navUserName');
  if (navName) navName.textContent = profile.firstName;

  let currentPackageId = null;

  function init() {
    loadPackages();
    setupFilters();
  }

  function loadPackages() {
    const { packages } = getData();
    renderPackages(packages);
  }

  function renderPackages(packages) {
    const container = document.getElementById('packageGrid');
    if (!container) return;

    const html = packages.map(pkg => {
      const schedules = getSchedulesForTour(pkg.id);
      const upcomingCount = schedules.length;
      const itineraries = getItinerariesForPackage(pkg.id);
      const stopCount = itineraries.length;

      const availabilityClass = pkg.availability === 'Available' ? 'badge-secondary-accent' :
                               pkg.availability === 'Limited' ? 'badge-accent' : 'bg-secondary';

      return `
        <div class="col-lg-4 col-md-6">
          <div class="card h-100 tour-card border-0 overflow-hidden shadow-sm package-card">
            <div class="card-img-wrap">
              <span class="badge ${availabilityClass} availability-pill">${pkg.availability}</span>
              <img src="${pkg.image}" alt="${pkg.name}" class="card-img-top" loading="lazy">
            </div>
            <div class="card-body">
              <h5 class="card-title text-white mb-3">${pkg.name}</h5>
              
              <div class="package-info mb-3">
                <div class="info-row">
                  <i class="fa-solid fa-clock text-accent"></i>
                  <span class="text-white-75">${pkg.duration}</span>
                </div>
                <div class="info-row">
                  <i class="fa-solid fa-route text-accent"></i>
                  <span class="text-white-75">${stopCount} stops</span>
                </div>
                <div class="info-row">
                  <i class="fa-solid fa-calendar text-secondary-accent"></i>
                  <span class="text-white-75">${upcomingCount} upcoming dates</span>
                </div>
              </div>
              
              <div class="mb-3">
                <p class="text-white-75 small mb-2">
                  <strong><i class="fa-solid fa-map-marked-alt me-1"></i>Destinations:</strong><br>
                  ${pkg.destinations.slice(0, 3).join(', ')}${pkg.destinations.length > 3 ? '...' : ''}
                </p>
                <p class="text-white-75 small mb-0">
                  <strong><i class="fa-solid fa-utensils me-1"></i>Food Stops:</strong><br>
                  ${pkg.foodStops.slice(0, 3).join(', ')}${pkg.foodStops.length > 3 ? '...' : ''}
                </p>
              </div>
            </div>
            <div class="card-footer d-flex justify-content-between align-items-center">
              <span class="fw-bold text-accent h5 mb-0">${formatPrice(pkg.price)}</span>
              <button class="btn btn-sm btn-accent" onclick="viewPackageDetails('${pkg.id}')">
                <i class="fa-solid fa-eye me-2"></i>Details
              </button>
            </div>
          </div>
        </div>
      `;
    }).join('');

    container.innerHTML = html || '<div class="col-12 text-center py-5"><p class="text-white-75">No packages found.</p></div>';
  }

  function setupFilters() {
    const search = document.getElementById('packageSearch');
    const price = document.getElementById('priceFilter');
    const availability = document.getElementById('availabilityFilter');

    [search, price, availability].forEach(el => {
      if (el) el.addEventListener('input', filterPackages);
    });
  }

  function filterPackages() {
    const { packages } = getData();
    const searchVal = document.getElementById('packageSearch')?.value.toLowerCase() || '';
    const priceVal = document.getElementById('priceFilter')?.value || '';
    const availVal = document.getElementById('availabilityFilter')?.value || '';

    const filtered = packages.filter(pkg => {
      const matchSearch = `${pkg.name} ${pkg.destinations.join(' ')} ${pkg.foodStops.join(' ')}`.toLowerCase().includes(searchVal);
      
      const matchPrice = !priceVal ||
        (priceVal === 'low' && pkg.price < 5000) ||
        (priceVal === 'mid' && pkg.price >= 5000 && pkg.price <= 8000) ||
        (priceVal === 'high' && pkg.price > 8000);
      
      const matchAvail = !availVal || pkg.availability === availVal;

      return matchSearch && matchPrice && matchAvail;
    });

    renderPackages(filtered);
  }

  window.viewPackageDetails = function(packageId) {
    const pkg = findPackage(packageId);
    if (!pkg) return;

    currentPackageId = packageId;

    const schedules = getSchedulesForTour(packageId);
    const itineraries = getItinerariesForPackage(packageId);
    const { reservations } = getData();
    const packageReservations = reservations.filter(r => r.tourId === packageId);
    const totalBookings = packageReservations.length;
    const totalParticipants = packageReservations.reduce((sum, r) => sum + r.participants, 0);

    const details = `
      <div class="package-modal-header text-center mb-4">
        <img src="${pkg.image}" alt="${pkg.name}" class="img-fluid rounded mb-3" style="max-height: 300px; width: 100%; object-fit: cover;">
        <h4 class="text-white mb-2">${pkg.name}</h4>
        <span class="badge ${pkg.availability === 'Available' ? 'badge-secondary-accent' : 'badge-accent'} mb-2">
          ${pkg.availability}
        </span>
      </div>

      <div class="row g-3 mb-4">
        <div class="col-6">
          <div class="stat-box">
            <i class="fa-solid fa-money-bill text-accent"></i>
            <div>
              <div class="text-white-75 small">Price</div>
              <div class="text-white fw-bold">${formatPrice(pkg.price)}</div>
            </div>
          </div>
        </div>
        <div class="col-6">
          <div class="stat-box">
            <i class="fa-solid fa-clock text-accent"></i>
            <div>
              <div class="text-white-75 small">Duration</div>
              <div class="text-white fw-bold">${pkg.duration}</div>
            </div>
          </div>
        </div>
        <div class="col-6">
          <div class="stat-box">
            <i class="fa-solid fa-calendar text-secondary-accent"></i>
            <div>
              <div class="text-white-75 small">Schedules</div>
              <div class="text-white fw-bold">${schedules.length} dates</div>
            </div>
          </div>
        </div>
        <div class="col-6">
          <div class="stat-box">
            <i class="fa-solid fa-users text-secondary-accent"></i>
            <div>
              <div class="text-white-75 small">Bookings</div>
              <div class="text-white fw-bold">${totalBookings} total</div>
            </div>
          </div>
        </div>
      </div>

      <div class="mb-4">
        <h6 class="text-white mb-3">
          <i class="fa-solid fa-map-marked-alt me-2 text-accent"></i>Destinations
        </h6>
        <div class="destination-list">
          ${pkg.destinations.map((dest, i) => `
            <div class="destination-item">
              <span class="destination-number">${i + 1}</span>
              <span class="text-white">${dest}</span>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="mb-4">
        <h6 class="text-white mb-3">
          <i class="fa-solid fa-utensils me-2 text-secondary-accent"></i>Food Stops
        </h6>
        <div class="food-list">
          ${pkg.foodStops.map(food => `
            <span class="food-badge">
              <i class="fa-solid fa-bowl-food me-1"></i>${food}
            </span>
          `).join('')}
        </div>
      </div>

      ${itineraries.length > 0 ? `
        <div class="mb-4">
          <h6 class="text-white mb-3">
            <i class="fa-solid fa-route me-2 text-accent"></i>Tour Itinerary (${itineraries.length} stops)
          </h6>
          <div class="itinerary-compact">
            ${itineraries.slice(0, 5).map(item => `
              <div class="itinerary-item-compact">
                <span class="time-badge">${item.time}</span>
                <span class="text-white-75">${item.destination}</span>
              </div>
            `).join('')}
            ${itineraries.length > 5 ? `
              <div class="text-center mt-2">
                <a href="user-itineraries.html" class="text-accent small">
                  View full itinerary <i class="fa-solid fa-arrow-right"></i>
                </a>
              </div>
            ` : ''}
          </div>
        </div>
      ` : ''}

      <div class="mb-4">
        <h6 class="text-white mb-3">
          <i class="fa-solid fa-calendar-days me-2 text-accent"></i>Upcoming Schedules
        </h6>
        ${schedules.length > 0 ? `
          <div class="schedule-compact">
            ${schedules.slice(0, 3).map(sched => `
              <div class="schedule-item-compact">
                <div>
                  <i class="fa-solid fa-calendar me-2 text-accent"></i>
                  <span class="text-white">${sched.date}</span>
                </div>
                <div>
                  <span class="text-white-75 small">${sched.timeSlot}</span>
                  <span class="badge badge-secondary-accent ms-2">${getAvailableSlots(sched)} slots</span>
                </div>
              </div>
            `).join('')}
            ${schedules.length > 3 ? `
              <div class="text-center mt-2">
                <a href="user-schedules.html" class="text-accent small">
                  View all schedules <i class="fa-solid fa-arrow-right"></i>
                </a>
              </div>
            ` : ''}
          </div>
        ` : '<p class="text-white-75">No upcoming schedules available.</p>'}
      </div>

      <div class="mb-3">
        <h6 class="text-white mb-3">
          <i class="fa-solid fa-info-circle me-2 text-accent"></i>Package Information
        </h6>
        <p class="text-white-75 small mb-2">
          <strong>Schedule:</strong> ${pkg.schedule}
        </p>
        <p class="text-white-75 small mb-2">
          <strong>Total Bookings:</strong> ${totalBookings} reservations (${totalParticipants} participants)
        </p>
        <p class="text-white-75 small mb-0">
          <strong>Status:</strong> <span class="${pkg.availability === 'Available' ? 'text-secondary-accent' : 'text-accent'}">${pkg.availability}</span>
        </p>
      </div>

      ${pkg.availability !== 'Closed' && schedules.length > 0 ? `
        <div class="alert alert-success" style="background: rgba(106, 157, 73, 0.15); border: 1px solid rgba(106, 157, 73, 0.3); color: var(--text);">
          <i class="fa-solid fa-check-circle me-2"></i>
          <strong>Available!</strong> This package is ready for booking.
        </div>
      ` : ''}
    `;

    document.getElementById('packageDetails').innerHTML = details;
    
    const modal = new bootstrap.Modal(document.getElementById('packageModal'));
    modal.show();
  };

  document.getElementById('bookPackageBtn')?.addEventListener('click', () => {
    if (currentPackageId) {
      localStorage.setItem('selected_package', currentPackageId);
      window.location.href = 'user-reservations.html';
    }
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
