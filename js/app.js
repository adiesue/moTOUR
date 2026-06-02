const storageKeys = {
  packages: 'mototour_packages',
  reservations: 'mototour_reservations',
  itineraries: 'mototour_itineraries',
  schedules: 'mototour_schedules',
  riders: 'mototour_riders',
  activity: 'mototour_activity',
  selectedTour: 'mototour_selected_tour',
  userEmail: 'mototour_user_email',
  dataVersion: 'mototour_data_version'
};

const DATA_VERSION = 2;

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
  { id: 'itn-01', packageId: 'pkg-01', time: '07:00', destination: 'Mamburao Highway', foodStop: 'Roadside Coffee', duration: '30 min', activity: 'Warm-up ride with scenic views.', routeDetails: 'Coastal highway northbound' },
  { id: 'itn-02', packageId: 'pkg-01', time: '09:00', destination: 'Pandan Island Pier', foodStop: 'Island Snacks', duration: '45 min', activity: 'Short stop for coconut snacks and photos.', routeDetails: 'Pier access road' },
  { id: 'itn-03', packageId: 'pkg-03', time: '11:00', destination: 'Sablayan Beach', foodStop: 'Seafood Market', duration: '1 hr', activity: 'Beach walk with local seafood tasting.', routeDetails: 'Sablayan bay loop' },
  { id: 'itn-04', packageId: 'pkg-02', time: '13:00', destination: 'Farm Lunch', foodStop: 'Local Plate', duration: '1.5 hr', activity: 'Lunch with farm fresh ingredients.', routeDetails: 'Mountain farm trail' },
  { id: 'itn-05', packageId: 'pkg-04', time: '15:00', destination: 'White Island', foodStop: 'Halo-Halo Stand', duration: '45 min', activity: 'White sand exploration and desserts.', routeDetails: 'White Island access' },
  { id: 'itn-06', packageId: 'pkg-04', time: '17:00', destination: 'Sunset Overlook', foodStop: 'BBQ Snack', duration: '1 hr', activity: 'Sunset break with barbecue and chill.', routeDetails: 'Coastal overlook point' },
  { id: 'itn-07', packageId: 'pkg-02', time: '19:00', destination: 'Return Ride', foodStop: 'Roadside Drinks', duration: '1 hr', activity: 'Night ride back to base with refreshments.', routeDetails: 'Return via Mamburao' },
  { id: 'itn-08', packageId: 'pkg-01', time: '06:00', destination: 'Apo Reef Viewpoint', foodStop: 'Breakfast Pack', duration: '1 hr', activity: 'Early morning reef viewpoint and breakfast.', routeDetails: 'Apo Reef coastal route' },
  { id: 'itn-09', packageId: 'pkg-03', time: '12:00', destination: 'Mangrove Trail', foodStop: 'Street Food', duration: '40 min', activity: 'Mangrove stop with local street food bites.', routeDetails: 'Mangrove boardwalk' },
  { id: 'itn-10', packageId: 'pkg-05', time: '16:00', destination: 'Coastal Road', foodStop: 'Ice Cream', duration: '30 min', activity: 'Final coastal ride and sweet treat.', routeDetails: 'Island coastal circuit' }
];

function getFutureDate(days) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString().slice(0, 10);
}

const sampleSchedules = [
  { id: 'sch-01', date: getFutureDate(3), tourId: 'pkg-01', timeSlot: '06:00 - 18:00', slots: 8, capacity: 12, reserved: 5 },
  { id: 'sch-02', date: getFutureDate(5), tourId: 'pkg-02', timeSlot: '08:00 - 17:00', slots: 6, capacity: 10, reserved: 7 },
  { id: 'sch-03', date: getFutureDate(7), tourId: 'pkg-03', timeSlot: '10:00 - 15:00', slots: 10, capacity: 14, reserved: 3 },
  { id: 'sch-04', date: getFutureDate(9), tourId: 'pkg-04', timeSlot: '12:00 - 19:00', slots: 9, capacity: 12, reserved: 9 },
  { id: 'sch-05', date: getFutureDate(11), tourId: 'pkg-05', timeSlot: '2 days', slots: 4, capacity: 8, reserved: 4 },
  { id: 'sch-06', date: getFutureDate(13), tourId: 'pkg-06', timeSlot: '09:00 - 14:00', slots: 12, capacity: 12, reserved: 10 },
  { id: 'sch-07', date: getFutureDate(14), tourId: 'pkg-01', timeSlot: '06:00 - 18:00', slots: 7, capacity: 10, reserved: 2 },
  { id: 'sch-08', date: getFutureDate(16), tourId: 'pkg-02', timeSlot: '08:00 - 17:00', slots: 5, capacity: 8, reserved: 4 },
  { id: 'sch-09', date: getFutureDate(18), tourId: 'pkg-03', timeSlot: '10:00 - 15:00', slots: 11, capacity: 15, reserved: 8 },
  { id: 'sch-10', date: getFutureDate(20), tourId: 'pkg-04', timeSlot: '12:00 - 19:00', slots: 6, capacity: 8, reserved: 2 }
];

const sampleReservations = [
  { id: 'res-01', name: 'Marco L.', contact: '+63 917 000 1001', email: 'marco@example.com', tourId: 'pkg-01', scheduleId: 'sch-01', schedule: sampleSchedules[0].date, participants: 2, notes: 'Prefer morning briefing.', status: 'Approved', bookingRef: 'LK-8231', riderId: 'rdr-01' },
  { id: 'res-02', name: 'Alyssa N.', contact: '+63 927 000 2002', email: 'alyssa@example.com', tourId: 'pkg-04', scheduleId: 'sch-04', schedule: sampleSchedules[3].date, participants: 3, notes: 'Group of friends.', status: 'Pending', bookingRef: 'LK-5923', riderId: null },
  { id: 'res-03', name: 'Jomar T.', contact: '+63 939 000 3003', email: 'jomar@example.com', tourId: 'pkg-02', scheduleId: 'sch-02', schedule: sampleSchedules[1].date, participants: 1, notes: 'Needs helmet size L.', status: 'Approved', bookingRef: 'LK-4032', riderId: 'rdr-06' },
  { id: 'res-04', name: 'Nina R.', contact: '+63 945 000 4004', email: 'nina@example.com', tourId: 'pkg-03', scheduleId: 'sch-03', schedule: sampleSchedules[2].date, participants: 2, notes: 'Vegetarian meal request.', status: 'Rejected', bookingRef: 'LK-1190', riderId: null },
  { id: 'res-05', name: 'Dante C.', contact: '+63 928 000 5005', email: 'dante@example.com', tourId: 'pkg-05', scheduleId: 'sch-05', schedule: sampleSchedules[4].date, participants: 4, notes: 'Need two extra helmets.', status: 'Pending', bookingRef: 'LK-7618', riderId: null },
  { id: 'res-06', name: 'Yves P.', contact: '+63 916 000 6006', email: 'yves@example.com', tourId: 'pkg-06', scheduleId: 'sch-06', schedule: sampleSchedules[5].date, participants: 1, notes: 'First time rider.', status: 'Approved', bookingRef: 'LK-2837', riderId: 'rdr-03' },
  { id: 'res-07', name: 'Carla S.', contact: '+63 930 000 7007', email: 'carla@example.com', tourId: 'pkg-01', scheduleId: 'sch-07', schedule: sampleSchedules[6].date, participants: 2, notes: 'Would like sunrise photos.', status: 'Pending', bookingRef: 'LK-3156', riderId: null },
  { id: 'res-08', name: 'Rico J.', contact: '+63 945 000 8008', email: 'rico@example.com', tourId: 'pkg-02', scheduleId: 'sch-08', schedule: sampleSchedules[7].date, participants: 3, notes: 'Bring spare jackets.', status: 'Approved', bookingRef: 'LK-9024', riderId: 'rdr-06' },
  { id: 'res-09', name: 'Lina G.', contact: '+63 917 000 9009', email: 'lina@example.com', tourId: 'pkg-04', scheduleId: 'sch-10', schedule: sampleSchedules[9].date, participants: 2, notes: 'Prefer quiet ride.', status: 'Pending', bookingRef: 'LK-4775', riderId: null },
  { id: 'res-10', name: 'Kevin M.', contact: '+63 927 001 1010', email: 'kevin@example.com', tourId: 'pkg-05', scheduleId: 'sch-09', schedule: sampleSchedules[8].date, participants: 5, notes: 'Corporate outing.', status: 'Approved', bookingRef: 'LK-6019', riderId: 'rdr-05' },
  { id: 'res-11', name: 'Joy V.', contact: '+63 939 001 1111', email: 'joy@example.com', tourId: 'pkg-03', scheduleId: 'sch-03', schedule: sampleSchedules[2].date, participants: 1, notes: 'Needs a beginner-friendly route.', status: 'Pending', bookingRef: 'LK-1108', riderId: null },
  { id: 'res-12', name: 'Lester A.', contact: '+63 945 001 1212', email: 'lester@example.com', tourId: 'pkg-06', scheduleId: 'sch-06', schedule: sampleSchedules[5].date, participants: 2, notes: 'Need two helmets.', status: 'Approved', bookingRef: 'LK-2349', riderId: 'rdr-06' },
  { id: 'res-13', name: 'Paula F.', contact: '+63 928 001 1313', email: 'paula@example.com', tourId: 'pkg-05', scheduleId: 'sch-05', schedule: sampleSchedules[4].date, participants: 3, notes: 'Vegetarian and seashell allergy.', status: 'Pending', bookingRef: 'LK-7778', riderId: null },
  { id: 'res-14', name: 'Rey S.', contact: '+63 916 001 1414', email: 'rey@example.com', tourId: 'pkg-01', scheduleId: 'sch-01', schedule: sampleSchedules[0].date, participants: 4, notes: 'Group of riders.', status: 'Approved', bookingRef: 'LK-8821', riderId: 'rdr-01' },
  { id: 'res-15', name: 'Maya O.', contact: '+63 930 001 1515', email: 'maya@example.com', tourId: 'pkg-02', scheduleId: 'sch-08', schedule: sampleSchedules[7].date, participants: 2, notes: 'Prefer sunrise breakfast.', status: 'Pending', bookingRef: 'LK-3342', riderId: null }
];

function readStorage(key, fallback) {
  const raw = localStorage.getItem(key);
  return raw ? JSON.parse(raw) : fallback;
}

function writeStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function logActivity(action, detail) {
  const log = readStorage(storageKeys.activity, []);
  log.unshift({
    id: `act-${Date.now()}`,
    action,
    detail,
    timestamp: new Date().toISOString()
  });
  writeStorage(storageKeys.activity, log.slice(0, 50));
}

function ensureSampleData() {
  if (!localStorage.getItem(storageKeys.packages)) writeStorage(storageKeys.packages, samplePackages);
  if (!localStorage.getItem(storageKeys.riders)) writeStorage(storageKeys.riders, sampleRiders);
  if (!localStorage.getItem(storageKeys.itineraries)) writeStorage(storageKeys.itineraries, sampleItineraries);
  if (!localStorage.getItem(storageKeys.schedules)) writeStorage(storageKeys.schedules, sampleSchedules);
  if (!localStorage.getItem(storageKeys.reservations)) writeStorage(storageKeys.reservations, sampleReservations);
  migrateData();
}

function migrateData() {
  const currentVersion = parseInt(localStorage.getItem(storageKeys.dataVersion) || '0', 10);
  if (currentVersion >= DATA_VERSION) return;

  const itineraries = readStorage(storageKeys.itineraries, sampleItineraries);
  const migratedItineraries = itineraries.map((item, index) => ({
    ...item,
    packageId: item.packageId || sampleItineraries[index % sampleItineraries.length]?.packageId || 'pkg-01',
    routeDetails: item.routeDetails || ''
  }));
  writeStorage(storageKeys.itineraries, migratedItineraries);

  const schedules = readStorage(storageKeys.schedules, sampleSchedules);
  const migratedSchedules = schedules.map((item, index) => {
    const pkg = samplePackages.find((p) => p.id === item.tourId);
    return {
      ...item,
      timeSlot: item.timeSlot || pkg?.schedule || '09:00 - 17:00'
    };
  });
  writeStorage(storageKeys.schedules, migratedSchedules);

  const reservations = readStorage(storageKeys.reservations, sampleReservations);
  const migratedReservations = reservations.map((item) => {
    let scheduleId = item.scheduleId;
    if (!scheduleId && item.schedule && item.tourId) {
      const match = migratedSchedules.find((s) => s.tourId === item.tourId && s.date === item.schedule);
      scheduleId = match?.id || null;
    }
    return {
      ...item,
      scheduleId,
      riderId: item.riderId === 'rdr-03' && item.status === 'Pending' ? null : item.riderId
    };
  });
  writeStorage(storageKeys.reservations, migratedReservations);

  syncAllScheduleReserved();
  localStorage.setItem(storageKeys.dataVersion, String(DATA_VERSION));
}

function getData() {
  return {
    packages: readStorage(storageKeys.packages, samplePackages),
    riders: readStorage(storageKeys.riders, sampleRiders),
    itineraries: readStorage(storageKeys.itineraries, sampleItineraries),
    schedules: readStorage(storageKeys.schedules, sampleSchedules),
    reservations: readStorage(storageKeys.reservations, sampleReservations),
    activity: readStorage(storageKeys.activity, [])
  };
}

function formatPrice(value) {
  return `₱${value.toLocaleString('en-PH')}`;
}

function findPackage(id) {
  return getData().packages.find((tour) => tour.id === id);
}

function findRider(id) {
  if (!id) return null;
  return getData().riders.find((rider) => rider.id === id);
}

function findSchedule(id) {
  if (!id) return null;
  return getData().schedules.find((schedule) => schedule.id === id);
}

function getSchedulesForTour(tourId) {
  const today = new Date().toISOString().slice(0, 10);
  return getData().schedules
    .filter((s) => s.tourId === tourId && s.date >= today)
    .sort((a, b) => a.date.localeCompare(b.date));
}

function getAvailableSlots(schedule) {
  return Math.max(0, schedule.capacity - schedule.reserved);
}

function syncScheduleReserved(scheduleId) {
  const schedules = getData().schedules;
  const reservations = getData().reservations;
  const index = schedules.findIndex((s) => s.id === scheduleId);
  if (index === -1) return;

  const total = reservations
    .filter((r) => r.scheduleId === scheduleId && (r.status === 'Approved' || r.status === 'Pending'))
    .reduce((sum, r) => sum + r.participants, 0);

  schedules[index].reserved = total;
  schedules[index].slots = Math.max(0, schedules[index].capacity - total);
  writeStorage(storageKeys.schedules, schedules);
}

function syncAllScheduleReserved() {
  getData().schedules.forEach((s) => syncScheduleReserved(s.id));
}

function getItinerariesForPackage(packageId) {
  return getData().itineraries
    .filter((item) => item.packageId === packageId)
    .sort((a, b) => a.time.localeCompare(b.time));
}

function getReservationsForSchedule(scheduleId) {
  return getData().reservations.filter((r) => r.scheduleId === scheduleId);
}

function initScrollReveal() {
  const targets = document.querySelectorAll('.reveal, .reveal-stagger');
  if (!targets.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  targets.forEach((el) => observer.observe(el));
}

function initNavbarScroll() {
  const nav = document.querySelector('.navbar.fixed-top');
  if (!nav) return;

  const onScroll = () => {
    nav.classList.toggle('scrolled', window.scrollY > 24);
  };

  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

function statusBadgeClass(status) {
  if (status === 'Approved') return 'status-badge status-badge--approved';
  if (status === 'Rejected') return 'status-badge status-badge--rejected';
  return 'status-badge status-badge--pending';
}

function initApp() {
  ensureSampleData();
  initScrollReveal();
  initNavbarScroll();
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
    const bookable = packages.filter((t) => t.availability !== 'Closed');
    select.innerHTML = bookable.map((tour) => `<option value="${tour.id}">${tour.name}</option>`).join('');
    const selected = localStorage.getItem(storageKeys.selectedTour);
    if (selected && bookable.some((t) => t.id === selected)) {
      select.value = selected;
      localStorage.removeItem(storageKeys.selectedTour);
    }
    select.addEventListener('change', populateScheduleOptions);
    populateScheduleOptions();
  }
}

function populateScheduleOptions() {
  const tourSelect = document.getElementById('resTour');
  const scheduleSelect = document.getElementById('resSchedule');
  const scheduleInfo = document.getElementById('scheduleInfo');
  if (!tourSelect || !scheduleSelect) return;

  const tourId = tourSelect.value;
  const schedules = getSchedulesForTour(tourId);

  if (!schedules.length) {
    scheduleSelect.innerHTML = '<option value="">No available dates — contact admin</option>';
    if (scheduleInfo) scheduleInfo.innerHTML = '';
    return;
  }

  scheduleSelect.innerHTML = schedules.map((s) => {
    const available = getAvailableSlots(s);
    const label = `${s.date} · ${s.timeSlot} · ${available} slot${available !== 1 ? 's' : ''} left`;
    const disabled = available <= 0 ? 'disabled' : '';
    return `<option value="${s.id}" ${disabled}>${label}</option>`;
  }).join('');

  const firstAvailable = schedules.find((s) => getAvailableSlots(s) > 0);
  if (firstAvailable) scheduleSelect.value = firstAvailable.id;

  updateScheduleInfo();
  scheduleSelect.removeEventListener('change', updateScheduleInfo);
  scheduleSelect.addEventListener('change', updateScheduleInfo);
}

function updateScheduleInfo() {
  const scheduleSelect = document.getElementById('resSchedule');
  const scheduleInfo = document.getElementById('scheduleInfo');
  if (!scheduleSelect || !scheduleInfo) return;

  const schedule = findSchedule(scheduleSelect.value);
  if (!schedule) {
    scheduleInfo.innerHTML = '';
    return;
  }
  const available = getAvailableSlots(schedule);
  const pct = schedule.capacity ? Math.min(100, Math.round((schedule.reserved / schedule.capacity) * 100)) : 0;
  scheduleInfo.innerHTML = `
    <div><i class="fa-solid fa-users me-2 text-accent" aria-hidden="true"></i>
      <strong>${available}</strong> slot${available !== 1 ? 's' : ''} available · ${schedule.timeSlot}</div>
    <div class="small text-white-75 mt-1">${schedule.reserved} of ${schedule.capacity} reserved</div>
    <div class="capacity-bar" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100" aria-label="Schedule capacity">
      <div class="capacity-bar-fill" style="width: ${pct}%"></div>
    </div>`;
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
  const hint = document.getElementById('filterResultsHint');
  if (hint) {
    hint.textContent = filtered.length
      ? `Showing ${filtered.length} of ${packages.length} LakbayKain packages`
      : 'No packages match your current filters';
  }

  if (!filtered.length) {
    grid.innerHTML = `
      <div class="col-12">
        <div class="empty-state">
          <i class="fa-solid fa-motorcycle" aria-hidden="true"></i>
          <h3 class="h5 text-white">No matching tours</h3>
          <p class="text-white-75 mb-3">Try adjusting your search or filters to find Mindoro routes.</p>
          <button type="button" class="btn btn-outline-accent btn-sm" onclick="document.getElementById('tourSearch').value='';document.getElementById('priceFilter').value='all';document.getElementById('durationFilter').value='all';renderPackages();">Clear filters</button>
        </div>
      </div>`;
    return;
  }

  grid.innerHTML = filtered.map((tour) => {
    const upcoming = getSchedulesForTour(tour.id).length;
    const canBook = tour.availability !== 'Closed' && upcoming > 0;
    const availClass = tour.availability === 'Available' ? 'badge-secondary-accent' : tour.availability === 'Limited' ? 'badge-accent' : 'badge-secondary-accent';
    return `
    <div class="col-lg-4">
      <article class="card h-100 tour-card border-0 overflow-hidden shadow-sm">
        <div class="card-img-wrap">
          <span class="badge ${availClass} availability-pill">${tour.availability}</span>
          <img src="${tour.image}" alt="${tour.name} — LakbayKain motorcycle tour in Occidental Mindoro" class="card-img-top" loading="lazy">
        </div>
        <div class="card-body">
          <h5 class="card-title text-white">${tour.name}</h5>
          <p class="text-white-75 mb-2"><i class="fa-solid fa-clock me-1 text-accent" aria-hidden="true"></i>${tour.duration}</p>
          <p class="text-white-75 small mb-2"><strong>Destinations:</strong> ${tour.destinations.join(', ')}</p>
          <p class="text-white-75 small mb-2"><strong>Food stops:</strong> ${tour.foodStops.join(', ')}</p>
          <p class="text-white-75 small"><strong>Schedule:</strong> ${tour.schedule}</p>
          ${upcoming ? `<p class="text-white-75 small mt-2"><i class="fa-solid fa-calendar me-1 text-secondary-accent" aria-hidden="true"></i>${upcoming} upcoming date${upcoming !== 1 ? 's' : ''}</p>` : ''}
        </div>
        <div class="card-footer d-flex justify-content-between align-items-center">
          <span class="fw-bold text-accent">${formatPrice(tour.price)}</span>
          ${canBook
            ? `<button class="btn btn-sm btn-accent" onclick="selectTour('${tour.id}')">Reserve</button>`
            : `<span class="small text-white-75">${tour.availability === 'Closed' ? 'Closed' : 'No dates'}</span>`}
        </div>
      </article>
    </div>`;
  }).join('');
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
  const scheduleId = document.getElementById('resSchedule').value;
  const participants = parseInt(document.getElementById('resParticipants').value, 10);
  const notes = document.getElementById('resNotes').value.trim();

  const tour = findPackage(tourId);
  if (!tour || tour.availability === 'Closed') {
    alert('This tour is not available for booking.');
    return;
  }

  const schedule = findSchedule(scheduleId);
  if (!schedule) {
    alert('Please select a valid schedule date.');
    return;
  }

  if (getAvailableSlots(schedule) < participants) {
    alert(`Not enough capacity. Only ${getAvailableSlots(schedule)} slot(s) available.`);
    return;
  }

  const reservations = getData().reservations;
  const bookingRef = `LK-${Math.floor(1000 + Math.random() * 9000)}`;
  const newReservation = {
    id: `res-${Date.now()}`,
    name,
    contact,
    email,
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
  sessionStorage.setItem(storageKeys.userEmail, email);
  logActivity('New reservation', `${name} booked ${tour.name} (${bookingRef})`);

  const receipt = document.getElementById('receiptCard');
  receipt.innerHTML = `
    <p class="receipt-ref mb-0">Booking reference · ${bookingRef}</p>
    <div class="receipt-row"><span>Name</span><strong>${name}</strong></div>
    <div class="receipt-row"><span>Tour</span><strong>${tour.name}</strong></div>
    <div class="receipt-row"><span>Date</span><strong>${schedule.date}</strong></div>
    <div class="receipt-row"><span>Time</span><strong>${schedule.timeSlot}</strong></div>
    <div class="receipt-row"><span>Participants</span><strong>${participants}</strong></div>
    <div class="receipt-row"><span>Status</span><strong><span class="${statusBadgeClass('Pending')}">Pending</span></strong></div>
    <p class="small text-white-75 mt-3 mb-0"><strong>Notes:</strong> ${notes || 'None'}</p>`;

  const modal = new bootstrap.Modal(document.getElementById('successModal'));
  modal.show();
  form.reset();
  form.classList.remove('was-validated');
  populateScheduleOptions();
}

function initUserDashboard() {
  const emailInput = document.getElementById('userEmailFilter');
  const savedEmail = sessionStorage.getItem(storageKeys.userEmail) || '';
  if (emailInput) {
    emailInput.value = savedEmail;
    emailInput.addEventListener('input', () => {
      sessionStorage.setItem(storageKeys.userEmail, emailInput.value.trim());
      renderUserDashboard();
    });
  }
  renderUserDashboard();
}

function renderUserDashboard() {
  const emailFilter = document.getElementById('userEmailFilter')?.value.trim().toLowerCase() || '';
  const { reservations, riders } = getData();

  const filtered = emailFilter
    ? reservations.filter((r) => r.email.toLowerCase() === emailFilter)
    : reservations;

  const total = filtered.length;
  const pending = filtered.filter((item) => item.status === 'Pending').length;
  const approved = filtered.filter((item) => item.status === 'Approved').length;
  const upcoming = filtered.filter((item) => new Date(item.schedule) >= new Date()).length;

  const stats = [
    { title: 'Total Reservations', value: total, icon: 'fa-book-open' },
    { title: 'Pending', value: pending, icon: 'fa-clock' },
    { title: 'Approved', value: approved, icon: 'fa-check-circle' },
    { title: 'Upcoming', value: upcoming, icon: 'fa-calendar-days' }
  ];

  document.getElementById('userStats').innerHTML = stats.map((stat) => `
    <div class="col-6 col-md-3">
      <div class="stat-card h-100">
        <div class="d-flex align-items-start justify-content-between gap-2">
          <div class="stat-icon-wrap"><i class="fa-solid ${stat.icon}" aria-hidden="true"></i></div>
          <span class="stat-label">${stat.title}</span>
        </div>
        <p class="stat-value mb-0">${stat.value}</p>
      </div>
    </div>`).join('');

  const upcomingReservation = filtered
    .filter((item) => new Date(item.schedule) >= new Date() && item.status !== 'Rejected')
    .sort((a, b) => a.schedule.localeCompare(b.schedule))[0];

  const assignedRider = upcomingReservation ? findRider(upcomingReservation.riderId) : null;
  const riderHtml = assignedRider ? `
    <p><strong>${assignedRider.name}</strong></p>
    <p>${assignedRider.contact}</p>
    <p><span class="badge bg-${assignedRider.availability === 'Available' ? 'success' : 'warning'} text-dark">${assignedRider.availability}</span></p>
    <p><small>Assigned to ${findPackage(upcomingReservation.tourId)?.name || 'N/A'}</small></p>` : '<p>No rider assigned yet. Assignment happens after approval.</p>';

  document.getElementById('upcomingSchedule').innerHTML = upcomingReservation ? `
    <p><strong>${findPackage(upcomingReservation.tourId)?.name || upcomingReservation.tourId}</strong></p>
    <p>${upcomingReservation.schedule}${findSchedule(upcomingReservation.scheduleId) ? ` · ${findSchedule(upcomingReservation.scheduleId).timeSlot}` : ''}</p>
    <p>${upcomingReservation.participants} participant${upcomingReservation.participants !== 1 ? 's' : ''}</p>
    <p><span class="${statusBadgeClass(upcomingReservation.status)}">${upcomingReservation.status}</span></p>
    <p class="small text-muted">Ref: ${upcomingReservation.bookingRef}</p>
    <a href="itinerary.html" class="btn btn-sm btn-outline-accent mt-2" onclick="localStorage.setItem('${storageKeys.selectedTour}','${upcomingReservation.tourId}')">View Itinerary</a>` : '<p>No upcoming bookings.</p>';

  document.getElementById('assignedRider').innerHTML = riderHtml;

  const rows = filtered.length ? filtered.map((item) => `
      <tr>
        <td>${item.bookingRef}</td>
        <td>${item.name}</td>
        <td>${findPackage(item.tourId)?.name || item.tourId}</td>
        <td>${item.schedule}</td>
        <td>${item.participants}</td>
        <td><span class="${statusBadgeClass(item.status)}">${item.status}</span></td>
        <td>${findRider(item.riderId)?.name || '—'}</td>
      </tr>
    `).join('') : '<tr><td colspan="7" class="text-center">No reservations found. Enter your email above or <a href="reservation.html" class="text-accent">book a tour</a>.</td></tr>';

  document.getElementById('reservationHistory').innerHTML = rows;
}

function initItineraryPage() {
  const select = document.getElementById('itineraryPackage');
  const { packages } = getData();

  if (select) {
    select.innerHTML = packages
      .filter((p) => p.availability !== 'Closed')
      .map((p) => `<option value="${p.id}">${p.name}</option>`)
      .join('');
    select.addEventListener('change', renderItineraryTimeline);
    const savedTour = localStorage.getItem(storageKeys.selectedTour);
    if (savedTour && packages.some((p) => p.id === savedTour)) select.value = savedTour;
  }

  renderItineraryTimeline();
}

function renderItineraryTimeline() {
  const packageId = document.getElementById('itineraryPackage')?.value || getData().packages[0]?.id;
  const items = getItinerariesForPackage(packageId);
  const tour = findPackage(packageId);
  const timeline = document.getElementById('itineraryTimeline');
  const overview = document.getElementById('itineraryOverview');

  if (overview && tour) {
    overview.innerHTML = `
      <p class="text-white-75 mb-2"><strong>${tour.name}</strong> · ${tour.duration}</p>
      <p class="text-white-75 small mb-2"><strong>Route:</strong> ${tour.destinations.join(' → ')}</p>
      <p class="text-white-75 small mb-0"><strong>Food stops:</strong> ${tour.foodStops.join(', ')}</p>`;
  }

  if (!items.length) {
    timeline.innerHTML = '<p class="text-white-75">No itinerary stops defined for this package yet.</p>';
    return;
  }

  timeline.innerHTML = items.map((item) => `
    <div class="timeline-item" data-time="${item.time}">
      <h5>${item.destination}</h5>
      <span><i class="fa-solid fa-utensils me-1 text-secondary-accent" aria-hidden="true"></i>${item.foodStop} · ${item.duration}</span>
      ${item.routeDetails ? `<p class="small text-accent mb-1"><i class="fa-solid fa-route me-1" aria-hidden="true"></i>${item.routeDetails}</p>` : ''}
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
      sessionStorage.setItem('mototour_admin', 'true');
      window.location.href = 'admin-dashboard.html';
    } else {
      document.getElementById('loginError').style.display = 'block';
    }
  });
}

function initAdminDashboard() {
  const data = getData();
  const totalReservations = data.reservations.length;
  const pendingBookings = data.reservations.filter((res) => res.status === 'Pending').length;
  const approvedBookings = data.reservations.filter((res) => res.status === 'Approved').length;
  const availableRiders = data.riders.filter((rider) => rider.availability === 'Available').length;
  const activeTours = data.schedules.filter((schedule) => schedule.date >= new Date().toISOString().slice(0, 10)).length;
  const unassigned = data.reservations.filter((r) => r.status === 'Approved' && !r.riderId).length;

  const stats = [
    { title: 'Total Reservations', value: totalReservations, icon: 'fa-book' },
    { title: 'Pending Bookings', value: pendingBookings, icon: 'fa-clock' },
    { title: 'Approved Bookings', value: approvedBookings, icon: 'fa-check' },
    { title: 'Available Riders', value: availableRiders, icon: 'fa-user-check' },
    { title: 'Active Schedules', value: activeTours, icon: 'fa-route' },
    { title: 'Needs Rider', value: unassigned, icon: 'fa-user-plus' }
  ];

  document.getElementById('adminStats').innerHTML = stats.map((stat) => `
    <div class="col-md-4 col-xl-2">
      <div class="card bg-black bg-opacity-50 border-0 p-4 h-100">
        <div class="d-flex align-items-center justify-content-between mb-3">
          <span class="text-accent"><i class="fa-solid ${stat.icon} fa-lg"></i></span>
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
        datasets: [{ data: statusData, backgroundColor: ['#237a93', '#6a9d49', '#c0392b'] }]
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
        datasets: [{ label: 'Bookings', data: packageCounts.map((item) => item.count), backgroundColor: '#237a93' }]
      },
      options: {
        scales: { x: { ticks: { color: '#fff', maxRotation: 45 } }, y: { ticks: { color: '#fff' } } },
        plugins: { legend: { display: false } }
      }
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

  const activityLog = document.getElementById('activityLog');
  if (activityLog) {
    const logs = data.activity.slice(0, 8);
    activityLog.innerHTML = logs.length
      ? logs.map((entry) => `
        <li class="mb-2">
          <span class="text-accent">${entry.action}</span> — ${entry.detail}
          <br><small class="text-muted">${new Date(entry.timestamp).toLocaleString()}</small>
        </li>`).join('')
      : '<li class="text-white-75">No activity recorded yet.</li>';
  }
}

function initAdminReservations() {
  renderAdminReservations();
  document.getElementById('adminReservations').addEventListener('click', handleReservationAction);
  const assignBtn = document.getElementById('confirmAssignRider');
  if (assignBtn) assignBtn.addEventListener('click', confirmAssignRider);

  const pendingAssign = sessionStorage.getItem('assign_res');
  if (pendingAssign) {
    sessionStorage.removeItem('assign_res');
    openAssignRiderModal(pendingAssign);
  }
}

function renderAdminReservations() {
  const reservations = getData().reservations;
  document.getElementById('adminReservations').innerHTML = reservations.map((reservation) => {
    const rider = findRider(reservation.riderId);
    return `
    <tr>
      <td>${reservation.bookingRef}</td>
      <td>${reservation.name}</td>
      <td>${findPackage(reservation.tourId)?.name || reservation.tourId}</td>
      <td>${reservation.schedule}</td>
      <td>${reservation.participants}</td>
      <td><span class="badge bg-${reservation.status === 'Approved' ? 'success' : reservation.status === 'Rejected' ? 'danger' : 'warning'} text-dark">${reservation.status}</span></td>
      <td>${rider ? rider.name : '<span class="text-muted">Unassigned</span>'}</td>
      <td class="text-nowrap">
        <button class="btn btn-sm btn-success me-1" data-action="approve" data-id="${reservation.id}" ${reservation.status === 'Approved' ? 'disabled' : ''}>Approve</button>
        <button class="btn btn-sm btn-danger me-1" data-action="reject" data-id="${reservation.id}" ${reservation.status === 'Rejected' ? 'disabled' : ''}>Reject</button>
        <button class="btn btn-sm btn-accent me-1" data-action="assign" data-id="${reservation.id}" ${reservation.status !== 'Approved' ? 'disabled' : ''}>Assign</button>
        <button class="btn btn-sm btn-outline-accent" data-action="view" data-id="${reservation.id}">View</button>
      </td>
    </tr>`;
  }).join('');
}

function handleReservationAction(event) {
  const button = event.target.closest('button');
  if (!button || button.disabled) return;
  const action = button.dataset.action;
  const id = button.dataset.id;
  const reservations = getData().reservations;
  const index = reservations.findIndex((item) => item.id === id);
  if (index === -1) return;

  const reservation = reservations[index];
  const tourName = findPackage(reservation.tourId)?.name || reservation.tourId;

  if (action === 'approve') {
    reservations[index].status = 'Approved';
    writeStorage(storageKeys.reservations, reservations);
    if (reservation.scheduleId) syncScheduleReserved(reservation.scheduleId);
    logActivity('Approved reservation', `${reservation.bookingRef} — ${reservation.name}`);
    renderAdminReservations();
  } else if (action === 'reject') {
    reservations[index].status = 'Rejected';
    if (reservations[index].riderId) {
      releaseRider(reservations[index].riderId);
      reservations[index].riderId = null;
    }
    writeStorage(storageKeys.reservations, reservations);
    if (reservation.scheduleId) syncScheduleReserved(reservation.scheduleId);
    logActivity('Rejected reservation', `${reservation.bookingRef} — ${reservation.name}`);
    renderAdminReservations();
  } else if (action === 'assign') {
    openAssignRiderModal(id);
  } else if (action === 'view') {
    const schedule = findSchedule(reservation.scheduleId);
    const rider = findRider(reservation.riderId);
    alert(`Reservation ${reservation.bookingRef}\nName: ${reservation.name}\nEmail: ${reservation.email}\nTour: ${tourName}\nSchedule: ${reservation.schedule}${schedule ? ` (${schedule.timeSlot})` : ''}\nParticipants: ${reservation.participants}\nStatus: ${reservation.status}\nRider: ${rider ? rider.name : 'Unassigned'}\nNotes: ${reservation.notes || 'None'}`);
  }
}

function openAssignRiderModal(reservationId) {
  const reservation = getData().reservations.find((r) => r.id === reservationId);
  if (!reservation) return;

  document.getElementById('assignReservationId').value = reservationId;
  const tourName = findPackage(reservation.tourId)?.name || reservation.tourId;
  document.getElementById('assignReservationInfo').textContent =
    `${reservation.bookingRef} — ${reservation.name} · ${tourName} · ${reservation.schedule}`;

  const riders = getData().riders.filter((r) => r.availability === 'Available' || r.id === reservation.riderId);
  const select = document.getElementById('assignRiderSelect');
  select.innerHTML = '<option value="">— Select rider —</option>' +
    riders.map((r) => `<option value="${r.id}" ${r.id === reservation.riderId ? 'selected' : ''}>${r.name} (${r.availability})</option>`).join('');

  const modal = new bootstrap.Modal(document.getElementById('assignRiderModal'));
  modal.show();
}

function confirmAssignRider() {
  const reservationId = document.getElementById('assignReservationId').value;
  const riderId = document.getElementById('assignRiderSelect').value;
  if (!reservationId || !riderId) return;

  const reservations = getData().reservations;
  const index = reservations.findIndex((r) => r.id === reservationId);
  if (index === -1) return;

  const reservation = reservations[index];
  const tourName = findPackage(reservation.tourId)?.name || reservation.tourId;

  if (reservation.riderId && reservation.riderId !== riderId) {
    releaseRider(reservation.riderId);
  }

  reservations[index].riderId = riderId;
  writeStorage(storageKeys.reservations, reservations);

  const riders = getData().riders;
  const riderIndex = riders.findIndex((r) => r.id === riderId);
  if (riderIndex > -1) {
    riders[riderIndex].availability = 'On Tour';
    riders[riderIndex].assignedTour = tourName;
    writeStorage(storageKeys.riders, riders);
  }

  logActivity('Rider assigned', `${findRider(riderId)?.name} → ${tourName} (${reservation.bookingRef})`);
  bootstrap.Modal.getInstance(document.getElementById('assignRiderModal')).hide();
  renderAdminReservations();
}

function releaseRider(riderId) {
  const riders = getData().riders;
  const index = riders.findIndex((r) => r.id === riderId);
  if (index > -1) {
    riders[index].availability = 'Available';
    riders[index].assignedTour = 'None';
    writeStorage(storageKeys.riders, riders);
  }
}

function initAdminItineraries() {
  renderItineraryPackageOptions();
  renderAdminItineraries();
  document.getElementById('saveItineraryBtn').addEventListener('click', saveItinerary);
  document.getElementById('adminItineraries').addEventListener('click', handleItineraryAction);
  const itineraryModal = document.getElementById('itineraryModal');
  itineraryModal.addEventListener('show.bs.modal', () => {
    if (!document.getElementById('itineraryId').value) {
      document.getElementById('itineraryForm').reset();
      renderItineraryPackageOptions();
    }
  });
}

function renderItineraryPackageOptions() {
  const select = document.getElementById('itineraryPackageSelect');
  if (!select) return;
  const { packages } = getData();
  select.innerHTML = packages.map((p) => `<option value="${p.id}">${p.name}</option>`).join('');
}

function renderAdminItineraries() {
  const itineraries = getData().itineraries;
  document.getElementById('adminItineraries').innerHTML = itineraries.map((item) => `
    <tr>
      <td>${findPackage(item.packageId)?.name || item.packageId || '—'}</td>
      <td>${item.time}</td>
      <td>${item.destination}</td>
      <td>${item.foodStop}</td>
      <td>${item.duration}</td>
      <td>
        <button class="btn btn-sm btn-accent me-1" data-action="edit" data-id="${item.id}">Edit</button>
        <button class="btn btn-sm btn-danger" data-action="delete" data-id="${item.id}">Delete</button>
      </td>
    </tr>`).join('');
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
    renderItineraryPackageOptions();
    document.getElementById('itineraryId').value = item.id;
    document.getElementById('itineraryPackageSelect').value = item.packageId || '';
    document.getElementById('itineraryTime').value = item.time;
    document.getElementById('itineraryDestination').value = item.destination;
    document.getElementById('itineraryFood').value = item.foodStop;
    document.getElementById('itineraryDuration').value = item.duration;
    document.getElementById('itineraryActivity').value = item.activity;
    document.getElementById('itineraryRoute').value = item.routeDetails || '';
    const modal = new bootstrap.Modal(document.getElementById('itineraryModal'));
    modal.show();
  } else if (action === 'delete') {
    const updated = itineraries.filter((item) => item.id !== id);
    writeStorage(storageKeys.itineraries, updated);
    logActivity('Deleted itinerary stop', id);
    renderAdminItineraries();
  }
}

function saveItinerary() {
  const id = document.getElementById('itineraryId').value;
  const packageId = document.getElementById('itineraryPackageSelect').value;
  const time = document.getElementById('itineraryTime').value.trim();
  const destination = document.getElementById('itineraryDestination').value.trim();
  const foodStop = document.getElementById('itineraryFood').value.trim();
  const duration = document.getElementById('itineraryDuration').value.trim();
  const activity = document.getElementById('itineraryActivity').value.trim();
  const routeDetails = document.getElementById('itineraryRoute').value.trim();
  const itineraries = getData().itineraries;
  if (!packageId || !time || !destination || !foodStop || !duration || !activity) return;
  if (id) {
    const index = itineraries.findIndex((item) => item.id === id);
    if (index > -1) {
      itineraries[index] = { id, packageId, time, destination, foodStop, duration, activity, routeDetails };
    }
  } else {
    itineraries.unshift({ id: `itn-${Date.now()}`, packageId, time, destination, foodStop, duration, activity, routeDetails });
  }
  writeStorage(storageKeys.itineraries, itineraries);
  logActivity(id ? 'Updated itinerary' : 'Added itinerary', `${destination} (${findPackage(packageId)?.name})`);
  renderAdminItineraries();
  bootstrap.Modal.getInstance(document.getElementById('itineraryModal')).hide();
}

function initAdminSchedules() {
  renderScheduleTourOptions();
  renderAdminSchedules();
  document.getElementById('saveScheduleBtn').addEventListener('click', saveSchedule);
  document.getElementById('adminSchedules').addEventListener('click', handleScheduleAction);
  const scheduleModal = document.getElementById('scheduleModal');
  scheduleModal.addEventListener('show.bs.modal', () => {
    if (!document.getElementById('scheduleId').value) {
      document.getElementById('scheduleForm').reset();
      renderScheduleTourOptions();
    }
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
  document.getElementById('adminSchedules').innerHTML = schedules.map((schedule) => {
    const approved = getReservationsForSchedule(schedule.id).filter((r) => r.status === 'Approved').length;
    const pending = getReservationsForSchedule(schedule.id).filter((r) => r.status === 'Pending').length;
    return `
    <tr>
      <td>${schedule.date}</td>
      <td>${findPackage(schedule.tourId)?.name || schedule.tourId}</td>
      <td>${schedule.timeSlot || '—'}</td>
      <td>${schedule.slots}</td>
      <td>${schedule.capacity}</td>
      <td>${schedule.reserved} <small class="text-muted">(${approved} approved, ${pending} pending)</small></td>
      <td>
        <button class="btn btn-sm btn-accent me-1" data-action="edit" data-id="${schedule.id}">Edit</button>
        <button class="btn btn-sm btn-outline-accent me-1" data-action="view-res" data-id="${schedule.id}">Bookings</button>
        <button class="btn btn-sm btn-danger" data-action="delete" data-id="${schedule.id}">Delete</button>
      </td>
    </tr>`;
  }).join('');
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
    renderScheduleTourOptions();
    document.getElementById('scheduleId').value = item.id;
    document.getElementById('scheduleDate').value = item.date;
    document.getElementById('scheduleTour').value = item.tourId;
    document.getElementById('scheduleTimeSlot').value = item.timeSlot || '';
    document.getElementById('scheduleCapacity').value = item.capacity;
    const modal = new bootstrap.Modal(document.getElementById('scheduleModal'));
    modal.show();
  } else if (action === 'view-res') {
    const bookings = getReservationsForSchedule(id);
    const schedule = findSchedule(id);
    const tourName = findPackage(schedule?.tourId)?.name || '';
    if (!bookings.length) {
      alert(`No bookings for ${tourName} on ${schedule?.date}.`);
      return;
    }
    const list = bookings.map((r) => `${r.bookingRef}: ${r.name} (${r.participants} pax) — ${r.status}`).join('\n');
    alert(`Bookings for ${tourName} · ${schedule?.date}:\n\n${list}`);
  } else if (action === 'delete') {
    const hasBookings = getReservationsForSchedule(id).some((r) => r.status !== 'Rejected');
    if (hasBookings) {
      alert('Cannot delete schedule with active bookings.');
      return;
    }
    const updated = schedules.filter((item) => item.id !== id);
    writeStorage(storageKeys.schedules, updated);
    logActivity('Deleted schedule', id);
    renderAdminSchedules();
  }
}

function saveSchedule() {
  const id = document.getElementById('scheduleId').value;
  const date = document.getElementById('scheduleDate').value;
  const tourId = document.getElementById('scheduleTour').value;
  const timeSlot = document.getElementById('scheduleTimeSlot').value.trim();
  const capacity = parseInt(document.getElementById('scheduleCapacity').value, 10);
  if (!date || !tourId || !timeSlot || !capacity) return;

  const schedules = getData().schedules;
  const existingReserved = id ? (schedules.find((s) => s.id === id)?.reserved || 0) : 0;

  if (id) {
    const index = schedules.findIndex((item) => item.id === id);
    if (index > -1) {
      schedules[index] = {
        id,
        date,
        tourId,
        timeSlot,
        capacity,
        reserved: existingReserved,
        slots: Math.max(0, capacity - existingReserved)
      };
    }
  } else {
    schedules.unshift({ id: `sch-${Date.now()}`, date, tourId, timeSlot, capacity, reserved: 0, slots: capacity });
  }
  writeStorage(storageKeys.schedules, schedules);
  logActivity(id ? 'Updated schedule' : 'Added schedule', `${findPackage(tourId)?.name} · ${date}`);
  renderAdminSchedules();
  bootstrap.Modal.getInstance(document.getElementById('scheduleModal')).hide();
}

function initAdminRiders() {
  populateRiderTourSelect();
  renderAdminRiders();
  renderRiderAssignmentQueue();
  document.getElementById('saveRiderBtn').addEventListener('click', saveRider);
  const riderModal = document.getElementById('riderModal');
  riderModal.addEventListener('show.bs.modal', () => {
    if (!document.getElementById('riderId').value) {
      document.getElementById('riderForm').reset();
      populateRiderTourSelect();
    }
  });
}

function populateRiderTourSelect() {
  const select = document.getElementById('riderAssignedSelect');
  if (!select) return;
  const { packages } = getData();
  select.innerHTML = '<option value="None">None</option>' +
    packages.map((p) => `<option value="${p.name}">${p.name}</option>`).join('');
}

function renderRiderAssignmentQueue() {
  const container = document.getElementById('riderAssignmentQueue');
  if (!container) return;

  const needsRider = getData().reservations.filter((r) => r.status === 'Approved' && !r.riderId);
  if (!needsRider.length) {
    container.innerHTML = '<p class="text-white-75 mb-0">All approved bookings have riders assigned.</p>';
    return;
  }

  container.innerHTML = `
    <div class="table-responsive">
      <table class="table table-dark table-borderless align-middle text-white-75 mb-0">
        <thead><tr><th>Ref</th><th>Guest</th><th>Tour</th><th>Date</th><th></th></tr></thead>
        <tbody>${needsRider.map((r) => `
          <tr>
            <td>${r.bookingRef}</td>
            <td>${r.name}</td>
            <td>${findPackage(r.tourId)?.name || r.tourId}</td>
            <td>${r.schedule}</td>
            <td><a href="reservations.html" class="btn btn-sm btn-accent" onclick="sessionStorage.setItem('assign_res','${r.id}')">Assign in Reservations</a></td>
          </tr>`).join('')}
        </tbody>
      </table>
    </div>`;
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
          <button class="btn btn-sm btn-accent edit-rider" data-id="${rider.id}">Edit</button>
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
  populateRiderTourSelect();
  document.getElementById('riderId').value = rider.id;
  document.getElementById('riderName').value = rider.name;
  document.getElementById('riderContact').value = rider.contact;
  document.getElementById('riderAvailability').value = rider.availability;
  const tourSelect = document.getElementById('riderAssignedSelect');
  if (tourSelect) tourSelect.value = rider.assignedTour;
  const modal = new bootstrap.Modal(document.getElementById('riderModal'));
  modal.show();
}

function deleteRider(event) {
  const id = event.target.dataset.id;
  const assigned = getData().reservations.some((r) => r.riderId === id && r.status === 'Approved');
  if (assigned) {
    alert('Cannot delete rider with active approved bookings.');
    return;
  }
  const riders = getData().riders.filter((item) => item.id !== id);
  writeStorage(storageKeys.riders, riders);
  renderAdminRiders();
}

function saveRider() {
  const id = document.getElementById('riderId').value;
  const name = document.getElementById('riderName').value.trim();
  const contact = document.getElementById('riderContact').value.trim();
  const availability = document.getElementById('riderAvailability').value;
  const tourSelect = document.getElementById('riderAssignedSelect');
  const assignedTour = tourSelect ? tourSelect.value : (document.getElementById('riderAssigned')?.value.trim() || 'None');
  if (!name || !contact) return;
  const riders = getData().riders;
  if (id) {
    const index = riders.findIndex((item) => item.id === id);
    if (index > -1) riders[index] = { id, name, contact, availability, assignedTour };
  } else {
    riders.push({ id: `rdr-${Date.now()}`, name, contact, availability, assignedTour });
  }
  writeStorage(storageKeys.riders, riders);
  logActivity(id ? 'Updated rider' : 'Added rider', name);
  renderAdminRiders();
  renderRiderAssignmentQueue();
  bootstrap.Modal.getInstance(document.getElementById('riderModal')).hide();
}

function initAdminPackages() {
  renderAdminPackages();
  document.getElementById('savePackageBtn').addEventListener('click', savePackage);
  document.getElementById('adminPackages').addEventListener('click', handlePackageAction);
  const packageModal = document.getElementById('packageModal');
  packageModal.addEventListener('show.bs.modal', () => {
    if (!document.getElementById('packageId').value) {
      document.getElementById('packageForm').reset();
    }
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
      <td>${tour.foodStops.slice(0, 2).join(', ')}${tour.foodStops.length > 2 ? '…' : ''}</td>
      <td>${tour.availability}</td>
      <td>
        <button class="btn btn-sm btn-accent me-1" data-action="edit" data-id="${tour.id}">Edit</button>
        <button class="btn btn-sm btn-danger" data-action="delete" data-id="${tour.id}">Delete</button>
      </td>
    </tr>`).join('');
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
    const hasReservations = getData().reservations.some((r) => r.tourId === id && r.status !== 'Rejected');
    if (hasReservations) {
      alert('Cannot delete package with active reservations.');
      return;
    }
    const updated = packages.filter((item) => item.id !== id);
    writeStorage(storageKeys.packages, updated);
    logActivity('Deleted package', id);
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
  logActivity(id ? 'Updated package' : 'Added package', name);
  renderAdminPackages();
  renderScheduleTourOptions();
  bootstrap.Modal.getInstance(document.getElementById('packageModal')).hide();
}

window.initApp = initApp;
window.selectTour = selectTour;
window.addEventListener('DOMContentLoaded', initApp);
