// User Activities Module - Objective 6
// Track booking activity and tour activity records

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
    loadActivityStats();
    loadActivityTimeline();
    loadReservationTimeline();
    setupFilters();
  }

  function loadActivityStats() {
    const { activity, reservations } = getData();
    
    // Filter activities related to current user
    const userActivities = activity.filter(act => 
      act.detail.toLowerCase().includes(profile.fullName.toLowerCase()) ||
      act.detail.toLowerCase().includes(profile.email.toLowerCase())
    );

    const userReservations = reservations.filter(r => 
      r.email.toLowerCase() === profile.email.toLowerCase()
    );

    const bookingActivities = userActivities.filter(act => 
      act.action.toLowerCase().includes('reservation') ||
      act.action.toLowerCase().includes('booked')
    );

    const approvalActivities = userActivities.filter(act => 
      act.action.toLowerCase().includes('approved')
    );

    document.getElementById('statTotal').textContent = userActivities.length;
    document.getElementById('statBookings').textContent = userReservations.length;
    document.getElementById('statApprovals').textContent = approvalActivities.length;
    
    if (userActivities.length > 0) {
      const lastActivity = new Date(userActivities[0].timestamp);
      const timeAgo = getTimeAgo(lastActivity);
      document.getElementById('statLast').textContent = timeAgo;
    }
  }

  function loadActivityTimeline() {
    const { activity, reservations } = getData();
    
    // Get all activities related to user
    const userActivities = activity.filter(act => 
      act.detail.toLowerCase().includes(profile.fullName.toLowerCase()) ||
      act.detail.toLowerCase().includes(profile.email.toLowerCase()) ||
      reservations.some(r => 
        r.email.toLowerCase() === profile.email.toLowerCase() &&
        act.detail.includes(r.bookingRef)
      )
    );

    renderActivityTimeline(userActivities);
  }

  function renderActivityTimeline(activities) {
    const container = document.getElementById('activityTimeline');
    const noActivity = document.getElementById('noActivity');

    if (activities.length === 0) {
      container.style.display = 'none';
      if (noActivity) noActivity.style.display = 'block';
      return;
    }

    container.style.display = 'block';
    if (noActivity) noActivity.style.display = 'none';

    const html = activities.map(activity => {
      const icon = getActivityIcon(activity.action);
      const color = getActivityColor(activity.action);
      const date = new Date(activity.timestamp);

      return `
        <div class="activity-item">
          <div class="activity-icon" style="background: ${color};">
            <i class="fa-solid ${icon}"></i>
          </div>
          <div class="activity-content">
            <div class="activity-header">
              <strong class="text-white">${activity.action}</strong>
              <span class="activity-time text-white-75">${getTimeAgo(date)}</span>
            </div>
            <p class="activity-detail text-white-75 mb-1">${activity.detail}</p>
            <p class="activity-timestamp text-muted small mb-0">
              ${date.toLocaleDateString()} at ${date.toLocaleTimeString()}
            </p>
          </div>
        </div>
      `;
    }).join('');

    container.innerHTML = html;
  }

  function loadReservationTimeline() {
    const { reservations } = getData();
    const userReservations = reservations
      .filter(r => r.email.toLowerCase() === profile.email.toLowerCase())
      .sort((a, b) => new Date(b.schedule) - new Date(a.schedule));

    const container = document.getElementById('reservationTimeline');
    const noReservations = document.getElementById('noReservations');

    if (userReservations.length === 0) {
      container.style.display = 'none';
      if (noReservations) noReservations.style.display = 'block';
      return;
    }

    container.style.display = 'flex';
    if (noReservations) noReservations.style.display = 'none';

    const html = userReservations.map(reservation => {
      const tour = findPackage(reservation.tourId);
      const schedule = findSchedule(reservation.scheduleId);
      const rider = findRider(reservation.riderId);
      const isPast = new Date(reservation.schedule) < new Date();

      return `
        <div class="col-md-6 col-lg-4">
          <div class="card h-100 border-0 shadow-sm" style="background: var(--surface-elevated); border-left: 4px solid ${getStatusColor(reservation.status)} !important;">
            <div class="card-body">
              <div class="d-flex justify-content-between align-items-start mb-3">
                <span class="badge ${statusBadgeClass(reservation.status)}">${reservation.status}</span>
                ${isPast ? '<span class="badge bg-secondary">Past</span>' : ''}
              </div>
              
              <h6 class="card-title text-white mb-2">${tour ? tour.name : 'Unknown Tour'}</h6>
              
              <div class="mb-3">
                <p class="text-white-75 small mb-1">
                  <i class="fa-solid fa-calendar me-2 text-accent"></i>
                  ${reservation.schedule}
                </p>
                ${schedule ? `
                  <p class="text-white-75 small mb-1">
                    <i class="fa-solid fa-clock me-2 text-accent"></i>
                    ${schedule.timeSlot}
                  </p>
                ` : ''}
                <p class="text-white-75 small mb-1">
                  <i class="fa-solid fa-users me-2 text-secondary-accent"></i>
                    ${reservation.participants} participant${reservation.participants !== 1 ? 's' : ''}
                </p>
                ${rider ? `
                  <p class="text-white-75 small mb-0">
                    <i class="fa-solid fa-motorcycle me-2 text-secondary-accent"></i>
                    ${rider.name}
                  </p>
                ` : ''}
              </div>
              
              <p class="text-white-75 small mb-0">
                <strong>Ref:</strong> ${reservation.bookingRef}
              </p>
            </div>
          </div>
        </div>
      `;
    }).join('');

    container.innerHTML = html;
  }

  function setupFilters() {
    const activityFilter = document.getElementById('activityFilter');
    const dateRangeFilter = document.getElementById('dateRangeFilter');

    [activityFilter, dateRangeFilter].forEach(el => {
      if (el) el.addEventListener('change', filterActivities);
    });
  }

  function filterActivities() {
    const { activity, reservations } = getData();
    const activityType = document.getElementById('activityFilter')?.value || 'all';
    const dateRange = document.getElementById('dateRangeFilter')?.value || 'all';

    // Get user activities
    let userActivities = activity.filter(act => 
      act.detail.toLowerCase().includes(profile.fullName.toLowerCase()) ||
      act.detail.toLowerCase().includes(profile.email.toLowerCase()) ||
      reservations.some(r => 
        r.email.toLowerCase() === profile.email.toLowerCase() &&
        act.detail.includes(r.bookingRef)
      )
    );

    // Filter by type
    if (activityType === 'bookings') {
      userActivities = userActivities.filter(act => 
        act.action.toLowerCase().includes('reservation') ||
        act.action.toLowerCase().includes('booked')
      );
    } else if (activityType === 'approvals') {
      userActivities = userActivities.filter(act => 
        act.action.toLowerCase().includes('approved')
      );
    } else if (activityType === 'assignments') {
      userActivities = userActivities.filter(act => 
        act.action.toLowerCase().includes('rider') ||
        act.action.toLowerCase().includes('assigned')
      );
    }

    // Filter by date range
    const now = new Date();
    if (dateRange !== 'all') {
      userActivities = userActivities.filter(act => {
        const actDate = new Date(act.timestamp);
        if (dateRange === 'today') {
          return actDate.toDateString() === now.toDateString();
        } else if (dateRange === 'week') {
          const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
          return actDate >= weekAgo;
        } else if (dateRange === 'month') {
          const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
          return actDate >= monthAgo;
        }
        return true;
      });
    }

    renderActivityTimeline(userActivities);
  }

  function getActivityIcon(action) {
    const actionLower = action.toLowerCase();
    if (actionLower.includes('reservation') || actionLower.includes('booked')) {
      return 'fa-calendar-plus';
    } else if (actionLower.includes('approved')) {
      return 'fa-check-circle';
    } else if (actionLower.includes('rejected')) {
      return 'fa-times-circle';
    } else if (actionLower.includes('rider') || actionLower.includes('assigned')) {
      return 'fa-motorcycle';
    } else if (actionLower.includes('login')) {
      return 'fa-right-to-bracket';
    } else if (actionLower.includes('registration')) {
      return 'fa-user-plus';
    }
    return 'fa-circle-dot';
  }

  function getActivityColor(action) {
    const actionLower = action.toLowerCase();
    if (actionLower.includes('approved')) {
      return 'linear-gradient(135deg, #6a9d49 0%, #558a3a 100%)';
    } else if (actionLower.includes('rejected')) {
      return 'linear-gradient(135deg, #e74c3c 0%, #c0392b 100%)';
    } else if (actionLower.includes('rider') || actionLower.includes('assigned')) {
      return 'linear-gradient(135deg, #e67e22 0%, #d35400 100%)';
    } else if (actionLower.includes('reservation') || actionLower.includes('booked')) {
      return 'linear-gradient(135deg, #237a93 0%, #1a5f73 100%)';
    }
    return 'linear-gradient(135deg, #95a5a6 0%, #7f8c8d 100%)';
  }

  function getStatusColor(status) {
    if (status === 'Approved') return '#6a9d49';
    if (status === 'Rejected') return '#e74c3c';
    return '#237a93';
  }

  function getTimeAgo(date) {
    const seconds = Math.floor((new Date() - date) / 1000);
    const intervals = {
      year: 31536000,
      month: 2592000,
      week: 604800,
      day: 86400,
      hour: 3600,
      minute: 60
    };

    for (const [unit, secondsInUnit] of Object.entries(intervals)) {
      const interval = Math.floor(seconds / secondsInUnit);
      if (interval >= 1) {
        return `${interval} ${unit}${interval > 1 ? 's' : ''} ago`;
      }
    }
    return 'Just now';
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
