// User Guides Module - Objective 4
// View assigned tour guides and rider information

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

  function init() {
    loadMyAssignedGuides();
    loadAllGuides();
    setupFilters();
  }

  function loadMyAssignedGuides() {
    const container = document.getElementById('myGuides');
    const noGuides = document.getElementById('noAssignedGuides');
    if (!container) return;

    const { reservations } = getData();
    const myReservations = reservations.filter(r => 
      r.email.toLowerCase() === profile.email.toLowerCase() &&
      r.status === 'Approved' &&
      r.riderId
    );

    if (myReservations.length === 0) {
      container.style.display = 'none';
      if (noGuides) noGuides.style.display = 'block';
      return;
    }

    container.style.display = 'flex';
    if (noGuides) noGuides.style.display = 'none';

    const html = myReservations.map(reservation => {
      const tour = findPackage(reservation.tourId);
      const rider = findRider(reservation.riderId);
      const schedule = findSchedule(reservation.scheduleId);

      if (!rider) return '';

      const avatarColor = getAvatarColor(rider.name);

      return `
        <div class="col-md-6 col-lg-4">
          <div class="card h-100 guide-card border-0 overflow-hidden shadow-sm">
            <div class="card-body text-center">
              <div class="guide-avatar mx-auto mb-3" style="background: ${avatarColor};">
                <i class="fa-solid fa-user"></i>
              </div>
              
              <h5 class="card-title text-white mb-2">${rider.name}</h5>
              
              <span class="badge ${getAvailabilityBadgeClass(rider.availability)} mb-3">
                ${rider.availability}
              </span>
              
              <div class="text-start mb-3">
                <p class="text-white-75 mb-2">
                  <i class="fa-solid fa-phone me-2 text-accent"></i>
                  <a href="tel:${rider.contact}" class="text-white-75">${rider.contact}</a>
                </p>
                
                <p class="text-white-75 mb-2">
                  <i class="fa-solid fa-map-location-dot me-2 text-accent"></i>
                  ${tour ? tour.name : 'N/A'}
                </p>
                
                <p class="text-white-75 mb-2">
                  <i class="fa-solid fa-calendar me-2 text-secondary-accent"></i>
                  ${reservation.schedule}
                </p>
                
                ${schedule ? `
                  <p class="text-white-75 mb-0">
                    <i class="fa-solid fa-clock me-2 text-secondary-accent"></i>
                    ${schedule.timeSlot}
                  </p>
                ` : ''}
              </div>
              
              <p class="text-white-75 small mb-3">
                <strong>Booking Ref:</strong> ${reservation.bookingRef}
              </p>
              
              <button class="btn btn-sm btn-outline-accent w-100" onclick="viewGuideDetails('${rider.id}', '${reservation.id}')">
                <i class="fa-solid fa-eye me-2"></i>View Full Details
              </button>
            </div>
          </div>
        </div>
      `;
    }).filter(Boolean).join('');

    container.innerHTML = html;
  }

  function loadAllGuides() {
    const { riders } = getData();
    renderGuides(riders);
  }

  function renderGuides(riders) {
    const container = document.getElementById('allGuides');
    if (!container) return;

    const html = riders.map(rider => {
      const avatarColor = getAvatarColor(rider.name);
      const isAssignedToMe = isRiderAssignedToUser(rider.id);

      return `
        <div class="col-md-6 col-lg-3">
          <div class="card h-100 guide-card-compact border-0 shadow-sm">
            <div class="card-body text-center">
              <div class="guide-avatar-small mx-auto mb-2" style="background: ${avatarColor};">
                <i class="fa-solid fa-user"></i>
              </div>
              
              <h6 class="card-title text-white mb-2">${rider.name}</h6>
              
              <span class="badge ${getAvailabilityBadgeClass(rider.availability)} mb-2">
                ${rider.availability}
              </span>
              
              ${isAssignedToMe ? '<span class="badge badge-accent mb-2 d-block">Your Guide</span>' : ''}
              
              <p class="text-white-75 small mb-2">
                <i class="fa-solid fa-route me-1"></i>
                ${rider.assignedTour}
              </p>
              
              <button class="btn btn-sm btn-outline-accent btn-sm w-100" onclick="viewGuideInfo('${rider.id}')">
                <i class="fa-solid fa-info-circle me-1"></i>Info
              </button>
            </div>
          </div>
        </div>
      `;
    }).join('');

    container.innerHTML = html;
  }

  function setupFilters() {
    const availabilityFilter = document.getElementById('availabilityFilter');
    const searchInput = document.getElementById('guideSearch');

    availabilityFilter?.addEventListener('change', filterGuides);
    searchInput?.addEventListener('input', filterGuides);
  }

  function filterGuides() {
    const { riders } = getData();
    const availability = document.getElementById('availabilityFilter')?.value || '';
    const search = document.getElementById('guideSearch')?.value.toLowerCase() || '';

    const filtered = riders.filter(rider => {
      const matchAvailability = !availability || rider.availability === availability;
      const matchSearch = !search || rider.name.toLowerCase().includes(search);
      return matchAvailability && matchSearch;
    });

    renderGuides(filtered);
  }

  function isRiderAssignedToUser(riderId) {
    const { reservations } = getData();
    return reservations.some(r => 
      r.email.toLowerCase() === profile.email.toLowerCase() &&
      r.riderId === riderId &&
      r.status === 'Approved'
    );
  }

  window.viewGuideDetails = function(riderId, reservationId) {
    const rider = findRider(riderId);
    const { reservations } = getData();
    const reservation = reservations.find(r => r.id === reservationId);
    
    if (!rider) return;

    const tour = reservation ? findPackage(reservation.tourId) : null;
    const schedule = reservation ? findSchedule(reservation.scheduleId) : null;

    const details = `
      <div class="text-center mb-4">
        <div class="guide-avatar-large mx-auto mb-3" style="background: ${getAvatarColor(rider.name)};">
          <i class="fa-solid fa-user"></i>
        </div>
        <h5 class="text-white">${rider.name}</h5>
        <span class="badge ${getAvailabilityBadgeClass(rider.availability)}">${rider.availability}</span>
      </div>
      
      <div class="mb-3">
        <h6 class="text-white mb-2">Contact Information</h6>
        <p class="text-white-75 mb-0">
          <i class="fa-solid fa-phone me-2"></i>
          <a href="tel:${rider.contact}" class="text-accent">${rider.contact}</a>
        </p>
      </div>
      
      ${reservation ? `
        <div class="mb-3">
          <h6 class="text-white mb-2">Your Tour Details</h6>
          <p class="text-white-75 mb-1">
            <i class="fa-solid fa-map-location-dot me-2"></i>
            ${tour ? tour.name : 'N/A'}
          </p>
          <p class="text-white-75 mb-1">
            <i class="fa-solid fa-calendar me-2"></i>
            ${reservation.schedule}
          </p>
          ${schedule ? `
            <p class="text-white-75 mb-1">
              <i class="fa-solid fa-clock me-2"></i>
              ${schedule.timeSlot}
            </p>
          ` : ''}
          <p class="text-white-75 mb-1">
            <i class="fa-solid fa-users me-2"></i>
            ${reservation.participants} participant${reservation.participants !== 1 ? 's' : ''}
          </p>
          <p class="text-white-75 mb-0">
            <i class="fa-solid fa-ticket me-2"></i>
            ${reservation.bookingRef}
          </p>
        </div>
      ` : ''}
      
      <div class="mb-3">
        <h6 class="text-white mb-2">Current Assignment</h6>
        <p class="text-white-75 mb-0">
          <i class="fa-solid fa-route me-2"></i>
          ${rider.assignedTour}
        </p>
      </div>
      
      ${reservation && reservation.notes ? `
        <div class="mb-3">
          <h6 class="text-white mb-2">Your Special Requests</h6>
          <p class="text-white-75 mb-0 small">${reservation.notes}</p>
        </div>
      ` : ''}
      
      <div class="alert alert-info" style="background: rgba(35, 122, 147, 0.15); border: 1px solid rgba(35, 122, 147, 0.3); color: var(--text);">
        <i class="fa-solid fa-info-circle me-2"></i>
        <strong>Tip:</strong> Contact your guide 1-2 days before the tour to confirm meeting details.
      </div>
    `;

    document.getElementById('guideDetails').innerHTML = details;
    const modal = new bootstrap.Modal(document.getElementById('guideModal'));
    modal.show();
  };

  window.viewGuideInfo = function(riderId) {
    const rider = findRider(riderId);
    if (!rider) return;

    const isMyGuide = isRiderAssignedToUser(riderId);
    const { reservations } = getData();
    const myReservation = isMyGuide 
      ? reservations.find(r => r.email.toLowerCase() === profile.email.toLowerCase() && r.riderId === riderId)
      : null;

    const details = `
      <div class="text-center mb-4">
        <div class="guide-avatar-large mx-auto mb-3" style="background: ${getAvatarColor(rider.name)};">
          <i class="fa-solid fa-user"></i>
        </div>
        <h5 class="text-white">${rider.name}</h5>
        <span class="badge ${getAvailabilityBadgeClass(rider.availability)}">${rider.availability}</span>
        ${isMyGuide ? '<span class="badge badge-accent ms-2">Your Guide</span>' : ''}
      </div>
      
      <div class="mb-3">
        <h6 class="text-white mb-2">Contact Information</h6>
        <p class="text-white-75 mb-0">
          <i class="fa-solid fa-phone me-2"></i>
          ${isMyGuide 
            ? `<a href="tel:${rider.contact}" class="text-accent">${rider.contact}</a>`
            : '<span class="text-muted">Available after booking</span>'
          }
        </p>
      </div>
      
      <div class="mb-3">
        <h6 class="text-white mb-2">Current Assignment</h6>
        <p class="text-white-75 mb-0">
          <i class="fa-solid fa-route me-2"></i>
          ${rider.assignedTour}
        </p>
      </div>
      
      ${!isMyGuide && rider.availability === 'Available' ? `
        <div class="alert alert-success" style="background: rgba(106, 157, 73, 0.15); border: 1px solid rgba(106, 157, 73, 0.3); color: var(--text);">
          <i class="fa-solid fa-check-circle me-2"></i>
          This guide is available! Book a tour to get ${rider.name.split(' ')[0]} as your guide.
        </div>
      ` : ''}
    `;

    document.getElementById('guideDetails').innerHTML = details;
    const modal = new bootstrap.Modal(document.getElementById('guideModal'));
    modal.show();
  };

  function getAvatarColor(name) {
    const colors = [
      'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
      'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
      'linear-gradient(135deg, #30cfd0 0%, #330867 100%)'
    ];
    const index = name.length % colors.length;
    return colors[index];
  }

  function getAvailabilityBadgeClass(availability) {
    if (availability === 'Available') return 'badge-secondary-accent';
    if (availability === 'On Tour') return 'badge-accent';
    return 'bg-secondary';
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
