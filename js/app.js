const storageKeys = {
  packages: 'mototour_packages',
  reservations: 'mototour_reservations',
  itineraries: 'mototour_itineraries',
  schedules: 'mototour_schedules',
  riders: 'mototour_riders',
  selectedTour: 'mototour_selected_tour'
};

const samplePackages = [
  {
    id: 'pkg-01',
    name: 'Apo Reef Coastal Cruise',
    price: 8500,
    duration: 'Full day',
    destinations: ['Apo Reef', 'Sablayan', 'White Island'],
    foodStops: ['Sablayan Seafood Grill', 'Pandan Picnic', 'Local Halo-Halo'],
    schedule: '06:00 - 18:00',
    availability: 'Available',
    image: 'https://images.unsplash.com/photo-1514049441712-6c3a8cc117f1?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'pkg-02',
    name: 'Mamburao Mountain Loop',
    price: 5900,
    duration: 'Full day',
    destinations: ['Mamburao', 'Pandan Island', 'White Island'],
    foodStops: ['Roadside Tapsilog', 'Farm Lunch', 'Beachside Snacks'],
    schedule: '08:00 - 17:00',
    availability: 'Limited',
    image: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'pkg-03',
    name: 'Sablayan Beach & Bites',
    price: 4200,
    duration: 'Half day',
    destinations: ['Sablayan', 'Mamburao'],
    foodStops: ['Seafood Market', 'Coconut Stand'],
    schedule: '10:00 - 15:00',
    availability: 'Available',
    image: 'https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'pkg-04',
    name: 'White Island Sunset Ride',
    price: 7200,
    duration: 'Full day',
    destinations: ['White Island', 'Pandan Island', 'Mamburao'],
    foodStops: ['Sunset BBQ', 'Local Deli'],
    schedule: '12:00 - 19:00',
    availability: 'Available',
    image: 'https://images.unsplash.com/photo-1528101486021-b5f9806b221b?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'pkg-05',
    name: 'Island Foodie Adventure',
    price: 9800,
    duration: 'Multi-day',
    destinations: ['Apo Reef', 'Pandan Island', 'Sablayan', 'Mamburao'],
    foodStops: ['Seafood Feast', 'Farm Lunch', 'Street Food Tour'],
    schedule: '2 days',
    availability: 'Available',
    image: 'https://images.unsplash.com/photo-1473625247510-8ceb1760943f?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'pkg-06',
    name: 'Mindoro Express Route',
    price: 5100,
    duration: 'Half day',
    destinations: ['Mamburao', 'Sablayan'],
    foodStops: ['Roadside Kakanin', 'Beach Café'],
    schedule: '09:00 - 14:00',
    availability: 'Closed',
    image: 'https://images.unsplash.com/photo-1473773508845-188df298d2d1?auto=format&fit=crop&w=900&q=80'
  }
];

const sampleRiders = [
  { id: 'rdr-01', name: 'Alex Santos', contact: '+63 917 555 0111', availability: 'Available', assignedTour: 'Apo Reef Coastal Cruise' },
  { id: 'rdr-02', name: 'Mika Reyes', contact: '+63 927 555 0222', availability: 'On Tour', assignedTour: 'White Island Sunset Ride' },
  { id: 'rdr-03', name: 'Danilo Cruz', contact: '+63 939 555 0333', availability: 'Available', assignedTour: 'None' },
  { id: 'rdr-04', name: 'Rica Morales', contact: '+63 945 555 0444', availability: 'Rest Day', assignedTour: 'None' },
  { id: 'rdr-05', name: 'Lito Ramirez', contact: '+63 928 555 0555', availability: 'Available', assignedTour: 'Island Foodie Adventure' },
  { id: 'rdr-06', name: 'Jessa Delos', contact: '+63 916 555 0666', availability: 'On Tour', assignedTour: 'Mamburao Mountain Loop' }
];

const sampleItineraries = [
  { id: 'itn-01', time: '07:00', destination: 'Mamburao Highway', foodStop: 'Roadside Coffee', duration: '30 min', activity: 'Warm-up ride with scenic views.' },
  { id: 'itn-02', time: '09:00', destination: 'Pandan Island Pier', foodStop: 'Island Snacks', duration: '45 min', activity: 'Short stop for coconut snacks and photos.' },
  { id: 'itn-03', time: '11:00', destination: 'Sablayan Beach', foodStop: 'Seafood Market', duration: '1 hr', activity: 'Beach walk with local seafood tasting.' },
  { id: 'itn-04', time: '13:00', destination: 'Farm Lunch', foodStop: 'Local Plate', duration: '1.5 hr', activity: 'Lunch with farm fresh ingredients.' },
  { id: 'itn-05', time: '15:00', destination: 'White Island', foodStop: 'Halo-Halo Stand', duration: '45 min', activity: 'White sand exploration and desserts.' },
  { id: 'itn-06', time: '17:00', destination: 'Sunset Overlook', foodStop: 'BBQ Snack', duration: '1 hr', activity: 'Sunset break with barbecue and chill.' },
  { id: 'itn-07', time: '19:00', destination: 'Return Ride', foodStop: 'Roadside Drinks', duration: '1 hr', activity: 'Night ride back to base with refreshments.' },
  { id: 'itn-08', time: '06:00', destination: 'Apo Reef Viewpoint', foodStop: 'Breakfast Pack', duration: '1 hr', activity: 'Early morning reef viewpoint and breakfast.' },
  { id: 'itn-09', time: '12:00', destination: 'Mangrove Trail', foodStop: 'Street Food', duration: '40 min', activity: 'Mangrove stop with local street food bites.' },
  { id: 'itn-10', time: '16:00', destination: 'Coastal Road', foodStop: 'Ice Cream', duration: '30 min', activity: 'Final coastal ride and sweet treat.' }
];

const sampleSchedules = [
  { id: 'sch-01', date: getFutureDate(3), tourId: 'pkg-01', slots: 8, capacity: 12, reserved: 5 },
  { id: 'sch-02', date: getFutureDate(5), tourId: 'pkg-02', slots: 6, capacity: 10, reserved: 7 },
  { id: 'sch-03', date: getFutureDate(7), tourId: 'pkg-03', slots: 10, capacity: 14, reserved: 3 },
  { id: 'sch-04', date: getFutureDate(9), tourId: 'pkg-04', slots: 9, capacity: 12, reserved: 9 },
  { id: 'sch-05', date: getFutureDate(11), tourId: 'pkg-05', slots: 4, capacity: 8, reserved: 4 },
  { id: 'sch-06', date: getFutureDate(13), tourId: 'pkg-06', slots: 12, capacity: 12, reserved: 10 },
  { id: 'sch-07', date: getFutureDate(14), tourId: 'pkg-01', slots: 7, capacity: 10, reserved: 2 },
  { id: 'sch-08', date: getFutureDate(16), tourId: 'pkg-02', slots: 5, capacity: 8, reserved: 4 },
  { id: 'sch-09', date: getFutureDate(18), tourId: 'pkg-03', slots: 11, capacity: 15, reserved: 8 },
  { id: 'sch-10', date: getFutureDate(20), tourId: 'pkg-04', slots: 6, capacity: 8, reserved: 2 }
];

const sampleReservations = [
  { id: 'res-01', name: 'Marco L.', contact: '+63 917 000 1001', email: 'marco@example.com', tourId: 'pkg-01', schedule: sampleSchedules[0].date, participants: 2, notes: 'Prefer morning briefing.', status: 'Approved', bookingRef: 'MT-8231', riderId: 'rdr-01' },
  { id: 'res-02', name: 'Alyssa N.', contact: '+63 927 000 2002', email: 'alyssa@example.com', tourId: 'pkg-04', schedule: sampleSchedules[3].date, participants: 3, notes: 'Group of friends.', status: 'Pending', bookingRef: 'MT-5923', riderId: 'rdr-02' },
  { id: 'res-03', name: 'Jomar T.', contact: '+63 939 000 3003', email: 'jomar@example.com', tourId: 'pkg-02', schedule: sampleSchedules[1].date, participants: 1, notes: 'Needs helmet size L.', status: 'Approved', bookingRef: 'MT-4032', riderId: 'rdr-06' },
  { id: 'res-04', name: 'Nina R.', contact: '+63 945 000 4004', email: 'nina@example.com', tourId: 'pkg-03', schedule: sampleSchedules[2].date, participants: 2, notes: 'Vegetarian meal request.', status: 'Rejected', bookingRef: 'MT-1190', riderId: 'rdr-03' },
  { id: 'res-05', name: 'Dante C.', contact: '+63 928 000 5005', email: 'dante@example.com', tourId: 'pkg-05', schedule: sampleSchedules[4].date, participants: 4, notes: 'Need two extra helmets.', status: 'Pending', bookingRef: 'MT-7618', riderId: 'rdr-05' },
  { id: 'res-06', name: 'Yves P.', contact: '+63 916 000 6006', email: 'yves@example.com', tourId: 'pkg-06', schedule: sampleSchedules[5].date, participants: 1, notes: 'First time rider.', status: 'Approved', bookingRef: 'MT-2837', riderId: 'rdr-03' },
  { id: 'res-07', name: 'Carla S.', contact: '+63 930 000 7007', email: 'carla@example.com', tourId: 'pkg-01', schedule: sampleSchedules[6].date, participants: 2, notes: 'Would like sunrise photos.', status: 'Pending', bookingRef: 'MT-3156', riderId: 'rdr-01' },
  { id: 'res-08', name: 'Rico J.', contact: '+63 945 000 8008', email: 'rico@example.com', tourId: 'pkg-02', schedule: sampleSchedules[7].date, participants: 3, notes: 'Bring spare jackets.', status: 'Approved', bookingRef: 'MT-9024', riderId: 'rdr-06' },
  { id: 'res-09', name: 'Lina G.', contact: '+63 917 000 9009', email: 'lina@example.com', tourId: 'pkg-04', schedule: sampleSchedules[9].date, participants: 2, notes: 'Prefer quiet ride.', status: 'Pending', bookingRef: 'MT-4775', riderId: 'rdr-02' },
  { id: 'res-10', name: 'Kevin M.', contact: '+63 927 001 1010', email: 'kevin@example.com', tourId: 'pkg-05', schedule: sampleSchedules[8].date, participants: 5, notes: 'Corporate outing.', status: 'Approved', bookingRef: 'MT-6019', riderId: 'rdr-05' },
  { id: 'res-11', name: 'Joy V.', contact: '+63 939 001 1111', email: 'joy@example.com', tourId: 'pkg-03', schedule: sampleSchedules[2].date, participants: 1, notes: 'Needs a beginner-friendly route.', status: 'Pending', bookingRef: 'MT-1108', riderId: 'rdr-03' },
  { id: 'res-12', name: 'Lester A.', contact: '+63 945 001 1212', email: 'lester@example.com', tourId: 'pkg-06', schedule: sampleSchedules[5].date, participants: 2, notes: 'Need two helmets.', status: 'Approved', bookingRef: 'MT-2349', riderId: 'rdr-06' },
  { id: 'res-13', name: 'Paula F.', contact: '+63 928 001 1313', email: 'paula@example.com', tourId: 'pkg-05', schedule: sampleSchedules[4].date, participants: 3, notes: 'Vegetarian and seashell allergy.', status: 'Pending', bookingRef: 'MT-7778', riderId: 'rdr-05' },
  { id: 'res-14', name: 'Rey S.', contact: '+63 916 001 1414', email: 'rey@example.com', tourId: 'pkg-01', schedule: sampleSchedules[0].date, participants: 4, notes: 'Group of riders.', status: 'Approved', bookingRef: 'MT-8821', riderId: 'rdr-01' },
  { id: 'res-15', name: 'Maya O.', contact: '+63 930 001 1515', email: 'maya@example.com', tourId: 'pkg-02', schedule: sampleSchedules[7].date, participants: 2, notes: 'Prefer sunrise breakfast.', status: 'Pending', bookingRef: 'MT-3342', riderId: 'rdr-06' }
];

function getFutureDate(days) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString().slice(0, 10);
}

function readStorage(key, fallback) {
  const raw = localStorage.getItem(key);
  return raw ? JSON.parse(raw) : fallback;
}

function writeStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function ensureSampleData() {
  if (!localStorage.getItem(storageKeys.packages)) writeStorage(storageKeys.packages, samplePackages);
  if (!localStorage.getItem(storageKeys.riders)) writeStorage(storageKeys.riders, sampleRiders);
  if (!localStorage.getItem(storageKeys.itineraries)) writeStorage(storageKeys.itineraries, sampleItineraries);
  if (!localStorage.getItem(storageKeys.schedules)) writeStorage(storageKeys.schedules, sampleSchedules);
  if (!localStorage.getItem(storageKeys.reservations)) writeStorage(storageKeys.reservations, sampleReservations);
}

function getData() {
  return {
    packages: readStorage(storageKeys.packages, samplePackages),
    riders: readStorage(storageKeys.riders, sampleRiders),
    itineraries: readStorage(storageKeys.itineraries, sampleItineraries),
    schedules: readStorage(storageKeys.schedules, sampleSchedules),
    reservations: readStorage(storageKeys.reservations, sampleReservations)
  };
}

function formatPrice(value) {
  return `₱${value.toLocaleString('en-PH')}`;
}

function findPackage(id) {
  return getData().packages.find((tour) => tour.id === id);
}

function findRider(id) {
  return getData().riders.find((rider) => rider.id === id);
}

function initApp() {
  ensureSampleData();
  const path = window.location.pathname;
  const page = path.substring(path.lastIndexOf('/') + 1);
  setupGlobalActions();

  if (document.getElementById('packageGrid')) initTourPage();
  if (document.getElementById('reservationForm')) initReservationPage();
  if (document.getElementById('reservationHistory')) initUserDashboard();
  if (document.getElementById('itineraryTimeline')) initItineraryPage();
  if (document.getElementById('adminLoginForm')) initAdminLogin();
  if (document.getElementById('adminStats')) initAdminDashboard();
  if (document.getElementById('adminReservations')) initAdminReservations();
  if (document.getElementById('adminItineraries')) initAdminItineraries();
  if (document.getElementById('adminSchedules')) initAdminSchedules();
  if (document.getElementById('riderCards')) initAdminRiders();
  if (document.getElementById('adminPackages')) initAdminPackages();
}

function setupGlobalActions() {
  const select = document.querySelector('#resTour');
  if (select) {
    const { packages } = getData();
    select.innerHTML = packages.map((tour) => `<option value="${tour.id}">${tour.name}</option>`).join('');
    const selected = localStorage.getItem(storageKeys.selectedTour);
    if (selected) {
      select.value = selected;
      localStorage.removeItem(storageKeys.selectedTour);
    }
  }
}

function initTourPage() {
  renderPackages();
  const searchInput = document.getElementById('tourSearch');
  const priceFilter = document.getElementById('priceFilter');
  const durationFilter = document.getElementById('durationFilter');

  searchInput.addEventListener('input', renderPackages);
  priceFilter.addEventListener('change', renderPackages);
  durationFilter.addEventListener('change', renderPackages);
}

function renderPackages() {
  const { packages } = getData();
  const query = document.getElementById('tourSearch')?.value.toLowerCase() || '';
  const priceType = document.getElementById('priceFilter')?.value || 'all';
  const durationType = document.getElementById('durationFilter')?.value || 'all';

  const filtered = packages.filter((tour) => {
    const matchQuery = `${tour.name} ${tour.destinations.join(' ')} ${tour.foodStops.join(' ')}`.toLowerCase().includes(query);
    const matchPrice = priceType === 'all' ||
      (priceType === 'low' && tour.price < 5000) ||
      (priceType === 'mid' && tour.price >= 5000 && tour.price <= 8000) ||
      (priceType === 'high' && tour.price > 8000);
    const matchDuration = durationType === 'all' ||
      (durationType === 'half' && tour.duration.toLowerCase().includes('half')) ||
      (durationType === 'full' && tour.duration.toLowerCase().includes('full')) ||
      (durationType === 'multi' && tour.duration.toLowerCase().includes('multi'));
    return matchQuery && matchPrice && matchDuration;
  });

  const grid = document.getElementById('packageGrid');
  grid.innerHTML = filtered.map((tour) => `
    <div class="col-lg-4">
      <div class="card h-100 bg-black bg-opacity-50 border-0 overflow-hidden shadow-sm">
        <img src="${tour.image}" alt="${tour.name}" class="card-img-top" loading="lazy">
        <div class="card-body">
          <span class="badge bg-warning text-dark mb-3">${tour.availability}</span>
          <h5 class="card-title text-white">${tour.name}</h5>
          <p class="text-muted mb-2">${tour.duration} · ${formatPrice(tour.price)}</p>
          <p class="text-white-75 small mb-2"><strong>Destinations:</strong> ${tour.destinations.join(', ')}</p>
          <p class="text-white-75 small mb-2"><strong>Food stops:</strong> ${tour.foodStops.join(', ')}</p>
          <p class="text-white-75 small"><strong>Schedule:</strong> ${tour.schedule}</p>
        </div>
        <div class="card-footer bg-black bg-opacity-70 border-0 d-flex justify-content-between align-items-center">
          <span class="fw-bold text-warning">${formatPrice(tour.price)}</span>
          <button class="btn btn-sm btn-outline-warning" onclick="selectTour('${tour.id}')">Reserve</button>
        </div>
      </div>
    </div>`).join('');
}

function selectTour(tourId) {
  localStorage.setItem(storageKeys.selectedTour, tourId);
  window.location.href = 'reservation.html';
}

function initReservationPage() {
  const form = document.getElementById('reservationForm');
  form.addEventListener('submit', handleReservationSubmit);
}

function handleReservationSubmit(event) {
  event.preventDefault();
  const form = event.target;
  if (!form.checkValidity()) {
    form.classList.add('was-validated');
    return;
  }

  const name = document.getElementById('resName').value.trim();
  const contact = document.getElementById('resContact').value.trim();
  const email = document.getElementById('resEmail').value.trim();
  const tourId = document.getElementById('resTour').value;
  const schedule = document.getElementById('resSchedule').value;
  const participants = parseInt(document.getElementById('resParticipants').value, 10);
  const notes = document.getElementById('resNotes').value.trim();

  const reservations = getData().reservations;
  const newReservation = {
    id: `res-${Date.now()}`,
    name,
    contact,
    email,
    tourId,
    schedule,
    participants,
    notes,
    status: 'Pending',
    bookingRef: `MT-${Math.floor(1000 + Math.random() * 9000)}`,
    riderId: 'rdr-03'
  };

  reservations.unshift(newReservation);
  writeStorage(storageKeys.reservations, reservations);

  const receipt = document.getElementById('receiptCard');
  const tour = findPackage(tourId);
  receipt.innerHTML = `
    <h6 class="text-warning mb-3">Booking Reference: ${newReservation.bookingRef}</h6>
    <p><strong>Name:</strong> ${name}</p>
    <p><strong>Tour:</strong> ${tour.name}</p>
    <p><strong>Date:</strong> ${schedule}</p>
    <p><strong>Participants:</strong> ${participants}</p>
    <p><strong>Status:</strong> Pending</p>
    <p class="mt-3"><strong>Note:</strong> ${notes || 'No additional notes'}</p>`;

  const modal = new bootstrap.Modal(document.getElementById('successModal'));
  modal.show();
  form.reset();
  form.classList.remove('was-validated');
}

function initUserDashboard() {
  const { reservations, riders, packages } = getData();
  const total = reservations.length;
  const pending = reservations.filter((item) => item.status === 'Pending').length;
  const approved = reservations.filter((item) => item.status === 'Approved').length;
  const upcoming = reservations.filter((item) => new Date(item.schedule) >= new Date()).length;

  const stats = [
    { title: 'Total Reservations', value: total, icon: 'fa-book-open' },
    { title: 'Pending', value: pending, icon: 'fa-clock' },
    { title: 'Approved', value: approved, icon: 'fa-check-circle' },
    { title: 'Upcoming', value: upcoming, icon: 'fa-calendar-days' }
  ];

  const statsContainer = document.getElementById('userStats');
  statsContainer.innerHTML = stats.map((stat) => `
    <div class="col-md-3">
      <div class="card bg-black bg-opacity-50 border-0 p-4 h-100">
        <div class="d-flex align-items-center justify-content-between mb-3">
          <span class="text-warning"><i class="fa-solid ${stat.icon} fa-lg"></i></span>
          <span class="text-muted small">${stat.title}</span>
        </div>
        <h3 class="fw-bold">${stat.value}</h3>
      </div>
    </div>`).join('');

  const upcomingReservation = reservations.find((item) => new Date(item.schedule) >= new Date()) || reservations[0];
  const assignedRider = upcomingReservation ? riders.find((rider) => rider.id === upcomingReservation.riderId) : null;
  const riderHtml = assignedRider ? `
    <p><strong>${assignedRider.name}</strong></p>
    <p>${assignedRider.contact}</p>
    <p>${assignedRider.availability}</p>
    <p><small>Assigned to ${upcomingReservation ? findPackage(upcomingReservation.tourId).name : 'N/A'}</small></p>` : '<p>No rider assigned yet.</p>';

  document.getElementById('upcomingSchedule').innerHTML = upcomingReservation ? `
    <p><strong>${findPackage(upcomingReservation.tourId).name}</strong></p>
    <p>${upcomingReservation.schedule}</p>
    <p>${upcomingReservation.participants} participants</p>
    <p><span class="badge bg-warning text-dark">${upcomingReservation.status}</span></p>` : '<p>No upcoming bookings.</p>';

  document.getElementById('assignedRider').innerHTML = riderHtml;

  const rows = reservations.map((item) => `
      <tr>
        <td>${item.name}</td>
        <td>${findPackage(item.tourId)?.name || item.tourId}</td>
        <td>${item.schedule}</td>
        <td>${item.participants}</td>
        <td><span class="badge bg-${item.status === 'Approved' ? 'success' : item.status === 'Rejected' ? 'danger' : 'warning'} text-dark">${item.status}</span></td>
      </tr>
    `).join('');
  document.getElementById('reservationHistory').innerHTML = rows;
}

function initItineraryPage() {
  const { itineraries } = getData();
  const timeline = document.getElementById('itineraryTimeline');
  timeline.innerHTML = itineraries.map((item) => `
    <div class="timeline-item">
      <h5>${item.time} · ${item.destination}</h5>
      <span>${item.duration} · ${item.foodStop}</span>
      <p class="mb-0 text-white-75">${item.activity}</p>
    </div>`).join('');
}

function initAdminLogin() {
  const form = document.getElementById('adminLoginForm');
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const username = document.getElementById('adminUser').value.trim();
    const password = document.getElementById('adminPass').value.trim();
    if (username === 'admin' && password === 'admin123') {
      window.location.href = 'admin-dashboard.html';
    } else {
      const error = document.getElementById('loginError');
      error.style.display = 'block';
    }
  });
}

function initAdminDashboard() {
  const data = getData();
  const totalReservations = data.reservations.length;
  const pendingBookings = data.reservations.filter((res) => res.status === 'Pending').length;
  const approvedBookings = data.reservations.filter((res) => res.status === 'Approved').length;
  const availableRiders = data.riders.filter((rider) => rider.availability === 'Available').length;
  const activeTours = data.schedules.filter((schedule) => new Date(schedule.date) >= new Date()).length;

  const stats = [
    { title: 'Total Reservations', value: totalReservations, icon: 'fa-book' },
    { title: 'Pending Bookings', value: pendingBookings, icon: 'fa-clock' },
    { title: 'Approved Bookings', value: approvedBookings, icon: 'fa-check' },
    { title: 'Available Riders', value: availableRiders, icon: 'fa-user-check' },
    { title: 'Active Tours', value: activeTours, icon: 'fa-route' }
  ];

  document.getElementById('adminStats').innerHTML = stats.map((stat) => `
    <div class="col-md-4 col-xl-2">
      <div class="card bg-black bg-opacity-50 border-0 p-4 h-100">
        <div class="d-flex align-items-center justify-content-between mb-3">
          <span class="text-warning"><i class="fa-solid ${stat.icon} fa-lg"></i></span>
          <span class="text-muted small">${stat.title}</span>
        </div>
        <h3 class="fw-bold">${stat.value}</h3>
      </div>
    </div>`).join('');

  const statusData = ['Pending', 'Approved', 'Rejected'].map((status) => data.reservations.filter((res) => res.status === status).length);
  const packageCounts = data.packages.map((pkg) => ({ name: pkg.name, count: data.reservations.filter((res) => res.tourId === pkg.id).length }));

  const statusCtx = document.getElementById('statusChart');
  if (statusCtx && window.Chart) {
    new Chart(statusCtx, {
      type: 'doughnut',
      data: {
        labels: ['Pending', 'Approved', 'Rejected'],
        datasets: [{ data: statusData, backgroundColor: ['#ffb703', '#16a34a', '#d02323'] }]
      },
      options: { plugins: { legend: { labels: { color: '#fff' } } } }
    });
  }

  const packageCtx = document.getElementById('packageChart');
  if (packageCtx && window.Chart) {
    new Chart(packageCtx, {
      type: 'bar',
      data: {
        labels: packageCounts.map((item) => item.name),
        datasets: [{ label: 'Bookings', data: packageCounts.map((item) => item.count), backgroundColor: '#ffb703' }]
      },
      options: { scales: { x: { ticks: { color: '#fff' } }, y: { ticks: { color: '#fff' } } }, plugins: { legend: { display: false } } }
    });
  }

  const recentRows = data.reservations.slice(0, 5).map((reservation) => `
    <tr>
      <td>${reservation.name}</td>
      <td>${findPackage(reservation.tourId)?.name || reservation.tourId}</td>
      <td>${reservation.schedule}</td>
      <td><span class="badge bg-${reservation.status === 'Approved' ? 'success' : reservation.status === 'Rejected' ? 'danger' : 'warning'} text-dark">${reservation.status}</span></td>
    </tr>`).join('');
  document.getElementById('recentActivity').innerHTML = recentRows;
}

function initAdminReservations() {
  renderAdminReservations();
  document.getElementById('adminReservations').addEventListener('click', handleReservationAction);
}

function renderAdminReservations() {
  const reservations = getData().reservations;
  document.getElementById('adminReservations').innerHTML = reservations.map((reservation) => `
    <tr>
      <td>${reservation.name}</td>
      <td>${findPackage(reservation.tourId)?.name || reservation.tourId}</td>
      <td>${reservation.schedule}</td>
      <td>${reservation.participants}</td>
      <td><span class="badge bg-${reservation.status === 'Approved' ? 'success' : reservation.status === 'Rejected' ? 'danger' : 'warning'} text-dark">${reservation.status}</span></td>
      <td>
        <button class="btn btn-sm btn-success me-1" data-action="approve" data-id="${reservation.id}">Approve</button>
        <button class="btn btn-sm btn-danger me-1" data-action="reject" data-id="${reservation.id}">Reject</button>
        <button class="btn btn-sm btn-outline-warning" data-action="view" data-id="${reservation.id}">View</button>
      </td>
    </tr>`).join('');
}

function handleReservationAction(event) {
  const button = event.target.closest('button');
  if (!button) return;
  const action = button.dataset.action;
  const id = button.dataset.id;
  const reservations = getData().reservations;
  const index = reservations.findIndex((item) => item.id === id);
  if (index === -1) return;
  if (action === 'approve') {
    reservations[index].status = 'Approved';
  } else if (action === 'reject') {
    reservations[index].status = 'Rejected';
  } else if (action === 'view') {
    const reservation = reservations[index];
    alert(`Reservation:\nName: ${reservation.name}\nTour: ${findPackage(reservation.tourId)?.name}\nSchedule: ${reservation.schedule}\nParticipants: ${reservation.participants}\nStatus: ${reservation.status}\nNotes: ${reservation.notes}`);
    return;
  }
  writeStorage(storageKeys.reservations, reservations);
  renderAdminReservations();
}

function initAdminItineraries() {
  renderAdminItineraries();
  document.getElementById('saveItineraryBtn').addEventListener('click', saveItinerary);
  const itineraryModal = document.getElementById('itineraryModal');
  itineraryModal.addEventListener('show.bs.modal', () => {
    document.getElementById('itineraryForm').reset();
    document.getElementById('itineraryId').value = '';
  });
}

function renderAdminItineraries() {
  const itineraries = getData().itineraries;
  document.getElementById('adminItineraries').innerHTML = itineraries.map((item) => `
    <tr>
      <td>${item.time}</td>
      <td>${item.destination}</td>
      <td>${item.foodStop}</td>
      <td>${item.duration}</td>
      <td>
        <button class="btn btn-sm btn-warning me-1" data-action="edit" data-id="${item.id}">Edit</button>
        <button class="btn btn-sm btn-danger" data-action="delete" data-id="${item.id}">Delete</button>
      </td>
    </tr>`).join('');
  document.getElementById('adminItineraries').addEventListener('click', handleItineraryAction);
}

function handleItineraryAction(event) {
  const button = event.target.closest('button');
  if (!button) return;
  const action = button.dataset.action;
  const id = button.dataset.id;
  const itineraries = getData().itineraries;
  if (action === 'edit') {
    const item = itineraries.find((row) => row.id === id);
    if (!item) return;
    document.getElementById('itineraryId').value = item.id;
    document.getElementById('itineraryTime').value = item.time;
    document.getElementById('itineraryDestination').value = item.destination;
    document.getElementById('itineraryFood').value = item.foodStop;
    document.getElementById('itineraryDuration').value = item.duration;
    document.getElementById('itineraryActivity').value = item.activity;
    const modal = new bootstrap.Modal(document.getElementById('itineraryModal'));
    modal.show();
  } else if (action === 'delete') {
    const updated = itineraries.filter((item) => item.id !== id);
    writeStorage(storageKeys.itineraries, updated);
    renderAdminItineraries();
  }
}

function saveItinerary() {
  const id = document.getElementById('itineraryId').value;
  const time = document.getElementById('itineraryTime').value.trim();
  const destination = document.getElementById('itineraryDestination').value.trim();
  const foodStop = document.getElementById('itineraryFood').value.trim();
  const duration = document.getElementById('itineraryDuration').value.trim();
  const activity = document.getElementById('itineraryActivity').value.trim();
  const itineraries = getData().itineraries;
  if (!time || !destination || !foodStop || !duration || !activity) return;
  if (id) {
    const index = itineraries.findIndex((item) => item.id === id);
    if (index > -1) {
      itineraries[index] = { id, time, destination, foodStop, duration, activity };
    }
  } else {
    itineraries.unshift({ id: `itn-${Date.now()}`, time, destination, foodStop, duration, activity });
  }
  writeStorage(storageKeys.itineraries, itineraries);
  renderAdminItineraries();
  bootstrap.Modal.getInstance(document.getElementById('itineraryModal')).hide();
}

function initAdminSchedules() {
  renderScheduleTourOptions();
  renderAdminSchedules();
  document.getElementById('saveScheduleBtn').addEventListener('click', saveSchedule);
  const scheduleModal = document.getElementById('scheduleModal');
  scheduleModal.addEventListener('show.bs.modal', () => {
    document.getElementById('scheduleForm').reset();
    document.getElementById('scheduleId').value = '';
  });
}

function renderScheduleTourOptions() {
  const { packages } = getData();
  const select = document.getElementById('scheduleTour');
  if (!select) return;
  select.innerHTML = packages.map((tour) => `<option value="${tour.id}">${tour.name}</option>`).join('');
}

function renderAdminSchedules() {
  const schedules = getData().schedules;
  document.getElementById('adminSchedules').innerHTML = schedules.map((schedule) => `
    <tr>
      <td>${schedule.date}</td>
      <td>${findPackage(schedule.tourId)?.name || schedule.tourId}</td>
      <td>${schedule.slots}</td>
      <td>${schedule.capacity}</td>
      <td>${schedule.reserved}</td>
      <td>
        <button class="btn btn-sm btn-warning me-1" data-action="edit" data-id="${schedule.id}">Edit</button>
        <button class="btn btn-sm btn-danger" data-action="delete" data-id="${schedule.id}">Delete</button>
      </td>
    </tr>`).join('');
  document.getElementById('adminSchedules').addEventListener('click', handleScheduleAction);
}

function handleScheduleAction(event) {
  const button = event.target.closest('button');
  if (!button) return;
  const action = button.dataset.action;
  const id = button.dataset.id;
  const schedules = getData().schedules;
  if (action === 'edit') {
    const item = schedules.find((row) => row.id === id);
    if (!item) return;
    document.getElementById('scheduleId').value = item.id;
    document.getElementById('scheduleDate').value = item.date;
    document.getElementById('scheduleTour').value = item.tourId;
    document.getElementById('scheduleSlots').value = item.slots;
    document.getElementById('scheduleCapacity').value = item.capacity;
    document.getElementById('scheduleReserved').value = item.reserved;
    const modal = new bootstrap.Modal(document.getElementById('scheduleModal'));
    modal.show();
  } else if (action === 'delete') {
    const updated = schedules.filter((item) => item.id !== id);
    writeStorage(storageKeys.schedules, updated);
    renderAdminSchedules();
  }
}

function saveSchedule() {
  const id = document.getElementById('scheduleId').value;
  const date = document.getElementById('scheduleDate').value;
  const tourId = document.getElementById('scheduleTour').value;
  const slots = parseInt(document.getElementById('scheduleSlots').value, 10);
  const capacity = parseInt(document.getElementById('scheduleCapacity').value, 10);
  const reserved = parseInt(document.getElementById('scheduleReserved').value, 10);
  if (!date || !tourId || !slots || !capacity || reserved < 0) return;
  const schedules = getData().schedules;
  if (id) {
    const index = schedules.findIndex((item) => item.id === id);
    if (index > -1) schedules[index] = { id, date, tourId, slots, capacity, reserved };
  } else {
    schedules.unshift({ id: `sch-${Date.now()}`, date, tourId, slots, capacity, reserved });
  }
  writeStorage(storageKeys.schedules, schedules);
  renderAdminSchedules();
  bootstrap.Modal.getInstance(document.getElementById('scheduleModal')).hide();
}

function initAdminRiders() {
  renderAdminRiders();
  document.getElementById('saveRiderBtn').addEventListener('click', saveRider);
  const riderModal = document.getElementById('riderModal');
  riderModal.addEventListener('show.bs.modal', () => {
    document.getElementById('riderForm').reset();
    document.getElementById('riderId').value = '';
  });
}

function renderAdminRiders() {
  const riders = getData().riders;
  const container = document.getElementById('riderCards');
  container.innerHTML = riders.map((rider) => `
    <div class="col-md-6 col-xl-4">
      <div class="card bg-black bg-opacity-50 border-0 p-4 h-100">
        <h5 class="text-white mb-2">${rider.name}</h5>
        <p class="text-muted mb-1"><i class="fa-solid fa-phone me-2"></i>${rider.contact}</p>
        <p class="mb-1"><span class="badge bg-${rider.availability === 'Available' ? 'success' : rider.availability === 'On Tour' ? 'warning' : 'secondary'} text-dark">${rider.availability}</span></p>
        <p class="text-white-75 mb-3"><strong>Assigned Tour:</strong> ${rider.assignedTour}</p>
        <div class="d-flex gap-2 flex-wrap">
          <button class="btn btn-sm btn-warning edit-rider" data-id="${rider.id}">Edit</button>
          <button class="btn btn-sm btn-danger delete-rider" data-id="${rider.id}">Delete</button>
        </div>
      </div>
    </div>`).join('');

  container.querySelectorAll('.edit-rider').forEach((button) => button.addEventListener('click', editRider));
  container.querySelectorAll('.delete-rider').forEach((button) => button.addEventListener('click', deleteRider));
}

function editRider(event) {
  const id = event.target.dataset.id;
  const riders = getData().riders;
  const rider = riders.find((item) => item.id === id);
  if (!rider) return;
  document.getElementById('riderId').value = rider.id;
  document.getElementById('riderName').value = rider.name;
  document.getElementById('riderContact').value = rider.contact;
  document.getElementById('riderAvailability').value = rider.availability;
  document.getElementById('riderAssigned').value = rider.assignedTour;
  const modal = new bootstrap.Modal(document.getElementById('riderModal'));
  modal.show();
}

function deleteRider(event) {
  const id = event.target.dataset.id;
  const riders = getData().riders.filter((item) => item.id !== id);
  writeStorage(storageKeys.riders, riders);
  renderAdminRiders();
}

function saveRider() {
  const id = document.getElementById('riderId').value;
  const name = document.getElementById('riderName').value.trim();
  const contact = document.getElementById('riderContact').value.trim();
  const availability = document.getElementById('riderAvailability').value;
  const assignedTour = document.getElementById('riderAssigned').value.trim() || 'None';
  if (!name || !contact) return;
  const riders = getData().riders;
  if (id) {
    const index = riders.findIndex((item) => item.id === id);
    if (index > -1) riders[index] = { id, name, contact, availability, assignedTour };
  } else {
    riders.push({ id: `rdr-${Date.now()}`, name, contact, availability, assignedTour });
  }
  writeStorage(storageKeys.riders, riders);
  renderAdminRiders();
  bootstrap.Modal.getInstance(document.getElementById('riderModal')).hide();
}

function initAdminPackages() {
  renderAdminPackages();
  document.getElementById('savePackageBtn').addEventListener('click', savePackage);
  const packageModal = document.getElementById('packageModal');
  packageModal.addEventListener('show.bs.modal', () => {
    document.getElementById('packageForm').reset();
    document.getElementById('packageId').value = '';
  });
}

function renderAdminPackages() {
  const packages = getData().packages;
  document.getElementById('adminPackages').innerHTML = packages.map((tour) => `
    <tr>
      <td>${tour.name}</td>
      <td>${formatPrice(tour.price)}</td>
      <td>${tour.duration}</td>
      <td>${tour.destinations.join(', ')}</td>
      <td>${tour.availability}</td>
      <td>
        <button class="btn btn-sm btn-warning me-1" data-action="edit" data-id="${tour.id}">Edit</button>
        <button class="btn btn-sm btn-danger" data-action="delete" data-id="${tour.id}">Delete</button>
      </td>
    </tr>`).join('');
  document.getElementById('adminPackages').addEventListener('click', handlePackageAction);
}

function handlePackageAction(event) {
  const button = event.target.closest('button');
  if (!button) return;
  const action = button.dataset.action;
  const id = button.dataset.id;
  const packages = getData().packages;
  if (action === 'edit') {
    const tour = packages.find((item) => item.id === id);
    if (!tour) return;
    document.getElementById('packageId').value = tour.id;
    document.getElementById('packageName').value = tour.name;
    document.getElementById('packagePrice').value = tour.price;
    document.getElementById('packageDuration').value = tour.duration;
    document.getElementById('packageAvailability').value = tour.availability;
    document.getElementById('packageDestinations').value = tour.destinations.join(', ');
    document.getElementById('packageFoodStops').value = tour.foodStops.join(', ');
    document.getElementById('packageSchedule').value = tour.schedule;
    const modal = new bootstrap.Modal(document.getElementById('packageModal'));
    modal.show();
  } else if (action === 'delete') {
    const updated = packages.filter((item) => item.id !== id);
    writeStorage(storageKeys.packages, updated);
    renderAdminPackages();
    renderScheduleTourOptions();
  }
}

function savePackage() {
  const id = document.getElementById('packageId').value;
  const name = document.getElementById('packageName').value.trim();
  const price = parseInt(document.getElementById('packagePrice').value, 10);
  const duration = document.getElementById('packageDuration').value.trim();
  const availability = document.getElementById('packageAvailability').value;
  const destinations = document.getElementById('packageDestinations').value.split(',').map((item) => item.trim()).filter(Boolean);
  const foodStops = document.getElementById('packageFoodStops').value.split(',').map((item) => item.trim()).filter(Boolean);
  const schedule = document.getElementById('packageSchedule').value.trim();
  if (!name || !price || !duration || destinations.length === 0 || foodStops.length === 0 || !schedule) return;
  const packages = getData().packages;
  if (id) {
    const index = packages.findIndex((item) => item.id === id);
    if (index > -1) packages[index] = { id, name, price, duration, destinations, foodStops, schedule, availability, image: packages[index].image };
  } else {
    packages.push({ id: `pkg-${Date.now()}`, name, price, duration, destinations, foodStops, schedule, availability, image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80' });
  }
  writeStorage(storageKeys.packages, packages);
  renderAdminPackages();
  renderScheduleTourOptions();
  bootstrap.Modal.getInstance(document.getElementById('packageModal')).hide();
}

window.initApp = initApp;
window.selectTour = selectTour;
window.addEventListener('DOMContentLoaded', initApp);
