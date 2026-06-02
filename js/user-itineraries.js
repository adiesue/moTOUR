// User Itineraries Module - Objective 2
// View tour itineraries with stops, routes, and schedules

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
    populatePackageSelector();
    renderItineraryTimeline();
    loadUserBookedItineraries();
  }

  // Populate package selector
  function populatePackageSelector() {
    const select = document.getElementById('itineraryPackage');
    if (!select) return;

    const { packages } = getData();
    const availablePackages = packages.filter(p => p.availability !== 'Closed');

    select.innerHTML = availablePackages.map(pkg => 
      `<option value="${pkg.id}">${pkg.name}</option>`
    ).join('');

    // Listen for changes
    select.addEventListener('change', renderItineraryTimeline);
  }

  // Render itinerary timeline for selected package
  function renderItineraryTimeline() {
    const packageId = document.getElementById('itineraryPackage')?.value;
    if (!packageId) return;

    const tour = findPackage(packageId);
    const itineraries = getItinerariesForPackage(packageId);
    
    // Update overview
    const overview = document.getElementById('itineraryOverview');
    if (overview && tour) {
      overview.innerHTML = `
        <h5 class="text-white mb-3">${tour.name}</h5>
        <div class="row g-3 text-white-75 small">
          <div class="col-md-4">
            <i class="fa-solid fa-clock me-2 text-accent"></i>
            <strong>Duration:</strong> ${tour.duration}
          </div>
          <div class="col-md-4">
            <i class="fa-solid fa-money-bill me-2 text-accent"></i>
            <strong>Price:</strong> ${formatPrice(tour.price)}
          </div>
          <div class="col-md-4">
            <i class="fa-solid fa-signal me-2 text-accent"></i>
            <strong>Status:</strong> ${tour.availability}
          </div>
          <div class="col-12">
            <i class="fa-solid fa-map-marked-alt me-2 text-secondary-accent"></i>
            <strong>Route:</strong> ${tour.destinations.join(' → ')}
          </div>
          <div class="col-12">
            <i class="fa-solid fa-utensils me-2 text-secondary-accent"></i>
            <strong>Food Stops:</strong> ${tour.foodStops.join(', ')}
          </div>
        </div>
      `;
    }

    // Render timeline
    const timeline = document.getElementById('itineraryTimeline');
    const noItinerary = document.getElementById('noItinerary');
    
    if (itineraries.length === 0) {
      if (timeline) timeline.style.display = 'none';
      if (noItinerary) noItinerary.style.display = 'block';
      return;
    }

    if (timeline) timeline.style.display = 'block';
    if (noItinerary) noItinerary.style.display = 'none';

    const html = itineraries.map((item, index) => `
      <div class="timeline-item" data-time="${item.time}" style="animation-delay: ${index * 0.1}s;">
        <div class="timeline-marker">
          <i class="fa-solid fa-location-dot"></i>
        </div>
        <div class="timeline-content">
          <span class="timeline-time">${item.time}</span>
          <h5 class="text-white mb-2">${item.destination}</h5>
          
          <div class="mb-2">
            <i class="fa-solid fa-utensils me-2 text-secondary-accent"></i>
            <span class="text-white">${item.foodStop}</span>
            <span class="text-white-75 ms-2">· ${item.duration}</span>
          </div>
          
          ${item.routeDetails ? `
            <div class="mb-2">
              <i class="fa-solid fa-route me-2 text-accent"></i>
              <span class="text-white-75 small">${item.routeDetails}</span>
            </div>
          ` : ''}
          
          <p class="text-white-75 mb-0">${item.activity}</p>
        </div>
      </div>
    `).join('');

    if (timeline) timeline.innerHTML = html;
  }

  // Load user's booked itineraries
  function loadUserBookedItineraries() {
    const container = document.getElementById('myItineraries');
    const noBooked = document.getElementById('noBookedItineraries');
    if (!container) return;

    const { reservations } = getData();
    const userReservations = reservations.filter(r => 
      r.email.toLowerCase() === profile.email.toLowerCase() && 
      r.status !== 'Rejected'
    );

    if (userReservations.length === 0) {
      container.style.display = 'none';
      if (noBooked) noBooked.style.display = 'block';
      return;
    }

    container.style.display = 'flex';
    if (noBooked) noBooked.style.display = 'none';

    const html = userReservations.map(reservation => {
      const tour = findPackage(reservation.tourId);
      const schedule = findSchedule(reservation.scheduleId);
      const itineraries = getItinerariesForPackage(reservation.tourId);
      
      if (!tour) return '';

      const stopCount = itineraries.length;
      const isPast = new Date(reservation.schedule) < new Date();

      return `
        <div class="col-md-6 col-lg-4">
          <div class="card h-100 tour-card border-0 overflow-hidden shadow-sm">
            <div class="card-img-wrap">
              <span class="badge ${statusBadgeClass(reservation.status).includes('approved') ? 'badge-secondary-accent' : 'badge-accent'} availability-pill">
                ${reservation.status}
              </span>
              <img src="${tour.image}" alt="${tour.name}" class="card-img-top" loading="lazy">
            </div>
            <div class="card-body">
              <h5 class="card-title text-white mb-2">${tour.name}</h5>
              
              <p class="text-white-75 mb-2">
                <i class="fa-solid fa-calendar me-1 text-accent"></i>
                ${reservation.schedule}${schedule ? ` · ${schedule.timeSlot}` : ''}
              </p>
              
              <p class="text-white-75 mb-2">
                <i class="fa-solid fa-users me-1 text-accent"></i>
                ${reservation.participants} participant${reservation.participants !== 1 ? 's' : ''}
              </p>
              
              <p class="text-white-75 mb-2">
                <i class="fa-solid fa-route me-1 text-secondary-accent"></i>
                ${stopCount} itinerary stop${stopCount !== 1 ? 's' : ''}
              </p>
              
              <p class="text-white-75 small mb-0">
                <strong>Ref:</strong> ${reservation.bookingRef}
              </p>
            </div>
            <div class="card-footer">
              <button class="btn btn-sm btn-accent w-100" onclick="viewBookingItinerary('${reservation.tourId}', '${tour.name}')">
                <i class="fa-solid fa-map me-2"></i>View Full Itinerary
              </button>
            </div>
          </div>
        </div>
      `;
    }).filter(Boolean).join('');

    container.innerHTML = html;
  }

  // View booking itinerary in detail
  window.viewBookingItinerary = function(tourId, tourName) {
    // Set the package selector and render
    const select = document.getElementById('itineraryPackage');
    if (select) {
      select.value = tourId;
      renderItineraryTimeline();
    }

    // Scroll to timeline
    const timeline = document.getElementById('itineraryTimeline');
    if (timeline) {
      timeline.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Initialize on load
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
