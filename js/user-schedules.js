// User Schedules Module - Objective 3
// View tour dates, time slots, capacity, and reservations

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

  let currentScheduleId = null;

  function init() {
    populatePackageFilter();
    setupFilters();
    loadSchedules();
    renderCalendar();
  }

  function populatePackageFilter() {
    const select = document.getElementById('packageFilter');
    if (!select) return;

    const { packages } = getData();
    const options = packages.map(pkg => 
      `<option value="${pkg.id}">${pkg.name}</option>`
    ).join('');
    
    select.innerHTML = '<option value="">All Packages</option>' + options;
  }

  function setupFilters() {
    const packageFilter = document.getElementById('packageFilter');
    const dateFilter = document.getElementById('dateFilter');

    [packageFilter, dateFilter].forEach(el => {
      if (el) el.addEventListener('change', loadSchedules);
    });
  }

  function loadSchedules() {
    const { schedules } = getData();
    const packageId = document.getElementById('packageFilter')?.value || '';
    const dateRange = document.getElementById('dateFilter')?.value || 'upcoming';
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    let filtered = schedules.filter(s => {
      const schedDate = new Date(s.date);
      schedDate.setHours(0, 0, 0, 0);

      const matchPackage = !packageId || s.tourId === packageId;
      
      let matchDate = true;
      if (dateRange === 'upcoming') {
        matchDate = schedDate >= today;
      } else if (dateRange === 'week') {
        const weekFromNow = new Date(today);
        weekFromNow.setDate(weekFromNow.getDate() + 7);
        matchDate = schedDate >= today && schedDate <= weekFromNow;
      } else if (dateRange === 'month') {
        const monthFromNow = new Date(today);
        monthFromNow.setDate(monthFromNow.getDate() + 30);
        matchDate = schedDate >= today && schedDate <= monthFromNow;
      }

      return matchPackage && matchDate;
    });

    filtered.sort((a, b) => a.date.localeCompare(b.date));

    updateStats(filtered);
    renderScheduleCards(filtered);
  }

  function updateStats(schedules) {
    const total = schedules.length;
    const available = schedules.filter(s => getAvailableSlots(s) > 0).length;
    const totalCapacity = schedules.reduce((sum, s) => sum + s.capacity, 0);
    const totalReserved = schedules.reduce((sum, s) => sum + s.reserved, 0);

    document.getElementById('statTotal').textContent = total;
    document.getElementById('statAvailable').textContent = available;
    document.getElementById('statCapacity').textContent = totalCapacity;
    document.getElementById('statReserved').textContent = totalReserved;
  }

  function renderScheduleCards(schedules) {
    const container = document.getElementById('scheduleCards');
    const noSchedules = document.getElementById('noSchedules');

    if (schedules.length === 0) {
      container.style.display = 'none';
      if (noSchedules) noSchedules.style.display = 'block';
      return;
    }

    container.style.display = 'flex';
    if (noSchedules) noSchedules.style.display = 'none';

    const html = schedules.map(schedule => {
      const tour = findPackage(schedule.tourId);
      if (!tour) return '';

      const availableSlots = getAvailableSlots(schedule);
      const percentFull = schedule.capacity > 0 
        ? Math.round((schedule.reserved / schedule.capacity) * 100) 
        : 0;
      
      const statusClass = availableSlots === 0 ? 'status-full' : 
                         availableSlots <= 3 ? 'status-limited' : 'status-available';
      const statusText = availableSlots === 0 ? 'Full' : 
                        availableSlots <= 3 ? 'Limited' : 'Available';

      const isPast = new Date(schedule.date) < new Date();

      return `
        <div class="col-md-6 col-lg-4">
          <div class="card h-100 tour-card border-0 overflow-hidden shadow-sm ${isPast ? 'opacity-50' : ''}">
            <div class="card-img-wrap">
              <span class="badge ${statusClass === 'status-available' ? 'badge-secondary-accent' : 'badge-accent'} availability-pill">
                ${statusText}
              </span>
              <img src="${tour.image}" alt="${tour.name}" class="card-img-top" loading="lazy">
            </div>
            <div class="card-body">
              <h5 class="card-title text-white mb-2">${tour.name}</h5>
              
              <p class="text-white-75 mb-2">
                <i class="fa-solid fa-calendar me-1 text-accent"></i>
                ${formatDate(schedule.date)}
              </p>
              
              <p class="text-white-75 mb-2">
                <i class="fa-solid fa-clock me-1 text-accent"></i>
                ${schedule.timeSlot}
              </p>
              
              <p class="text-white-75 mb-3">
                <i class="fa-solid fa-users me-1 text-secondary-accent"></i>
                ${availableSlots} / ${schedule.capacity} slots available
              </p>

              <div class="capacity-bar mb-2" role="progressbar" aria-valuenow="${percentFull}" aria-valuemin="0" aria-valuemax="100">
                <div class="capacity-bar-fill" style="width: ${percentFull}%"></div>
              </div>
              
              <p class="text-white-75 small mb-0">
                ${schedule.reserved} reserved · ${formatPrice(tour.price)} per person
              </p>
            </div>
            <div class="card-footer">
              <button class="btn btn-sm btn-outline-accent w-100 mb-2" onclick="viewScheduleDetails('${schedule.id}')">
                <i class="fa-solid fa-eye me-2"></i>View Details
              </button>
              ${!isPast && availableSlots > 0 
                ? `<button class="btn btn-sm btn-accent w-100" onclick="bookSchedule('${schedule.id}')">
                    <i class="fa-solid fa-calendar-plus me-2"></i>Book Now
                   </button>`
                : `<button class="btn btn-sm btn-secondary w-100" disabled>
                    ${isPast ? 'Past Date' : 'Fully Booked'}
                   </button>`
              }
            </div>
          </div>
        </div>
      `;
    }).filter(Boolean).join('');

    container.innerHTML = html;
  }

  function renderCalendar() {
    const container = document.getElementById('calendarView');
    if (!container) return;

    const { schedules } = getData();
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Get next 30 days
    const days = [];
    for (let i = 0; i < 30; i++) {
      const date = new Date(today);
      date.setDate(date.getDate() + i);
      days.push(date);
    }

    const html = days.map(date => {
      const dateStr = date.toISOString().slice(0, 10);
      const daySchedules = schedules.filter(s => s.date === dateStr);
      const hasSchedules = daySchedules.length > 0;
      const totalSlots = daySchedules.reduce((sum, s) => sum + getAvailableSlots(s), 0);

      return `
        <div class="calendar-day ${hasSchedules ? 'has-schedule' : ''}" 
             ${hasSchedules ? `onclick="showDaySchedules('${dateStr}')"` : ''}>
          <div class="calendar-date">${date.getDate()}</div>
          <div class="calendar-month">${date.toLocaleDateString('en-US', { month: 'short' })}</div>
          ${hasSchedules ? `
            <div class="calendar-badge">
              <i class="fa-solid fa-circle-dot"></i>
              ${daySchedules.length}
            </div>
            <div class="calendar-slots small">${totalSlots} slots</div>
          ` : ''}
        </div>
      `;
    }).join('');

    container.innerHTML = html;
  }

  window.viewScheduleDetails = function(scheduleId) {
    const { schedules, reservations } = getData();
    const schedule = schedules.find(s => s.id === scheduleId);
    if (!schedule) return;

    const tour = findPackage(schedule.tourId);
    const scheduleReservations = getReservationsForSchedule(scheduleId);
    const availableSlots = getAvailableSlots(schedule);

    const details = `
      <div class="mb-3">
        <h6 class="text-white mb-2">Tour Package</h6>
        <p class="text-white-75 mb-0">${tour ? tour.name : 'N/A'}</p>
      </div>
      
      <div class="mb-3">
        <h6 class="text-white mb-2">Date & Time</h6>
        <p class="text-white-75 mb-0">
          <i class="fa-solid fa-calendar me-2"></i>${formatDate(schedule.date)}<br>
          <i class="fa-solid fa-clock me-2"></i>${schedule.timeSlot}
        </p>
      </div>
      
      <div class="mb-3">
        <h6 class="text-white mb-2">Capacity</h6>
        <p class="text-white-75 mb-2">
          Available: <strong>${availableSlots}</strong> / ${schedule.capacity} slots<br>
          Reserved: <strong>${schedule.reserved}</strong> bookings
        </p>
        <div class="capacity-bar">
          <div class="capacity-bar-fill" style="width: ${Math.round((schedule.reserved / schedule.capacity) * 100)}%"></div>
        </div>
      </div>
      
      <div class="mb-3">
        <h6 class="text-white mb-2">Bookings</h6>
        <p class="text-white-75 mb-0">
          Approved: ${scheduleReservations.filter(r => r.status === 'Approved').length}<br>
          Pending: ${scheduleReservations.filter(r => r.status === 'Pending').length}<br>
          Total Participants: ${scheduleReservations.reduce((sum, r) => sum + (r.status !== 'Rejected' ? r.participants : 0), 0)}
        </p>
      </div>
      
      ${tour ? `
        <div class="mb-3">
          <h6 class="text-white mb-2">Price</h6>
          <p class="text-accent mb-0 h5">${formatPrice(tour.price)} per person</p>
        </div>
      ` : ''}
    `;

    document.getElementById('scheduleDetails').innerHTML = details;
    currentScheduleId = scheduleId;
    
    const modal = new bootstrap.Modal(document.getElementById('scheduleModal'));
    modal.show();
  };

  window.bookSchedule = function(scheduleId) {
    localStorage.setItem('selected_schedule', scheduleId);
    window.location.href = 'user-reservations.html';
  };

  document.getElementById('bookFromSchedule')?.addEventListener('click', () => {
    if (currentScheduleId) {
      bookSchedule(currentScheduleId);
    }
  });

  window.showDaySchedules = function(dateStr) {
    const { schedules } = getData();
    const daySchedules = schedules.filter(s => s.date === dateStr);
    
    if (daySchedules.length > 0) {
      viewScheduleDetails(daySchedules[0].id);
    }
  };

  function formatDate(dateStr) {
    const date = new Date(dateStr + 'T00:00:00');
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
