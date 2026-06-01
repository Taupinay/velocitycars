const cars = [
  {
    id: 'city-sedan',
    name: 'Toyota Camry',
    type: 'Sedan',
    price: 'PGK 49/day',
    image: 'assets/camry.jpg',
    description: 'A smooth city sedan with comfort, efficiency, and easy parking.',
    features: ['Automatic', '5 seats', 'Fuel-efficient']
  },
  {
    id: 'pickup-truck',
    name: 'Hilux Pickup',
    type: 'Pickup',
    price: 'PGK 79/day',
    image: 'assets/hilux.avif',
    description: 'Durable pickup for cargo, off-road capacity, and dependable performance.',
    features: ['4x4 drive', '6 seats', 'Large load bed']
  },
  {
    id: 'business-sedan',
    name: 'Mark X Sedan',
    type: 'Luxury',
    price: 'PGK 99/day',
    image: 'assets/markx.jpeg',
    description: 'Premium executive sedan with refined interior and smooth handling.',
    features: ['Leather interior', '4 seats', 'Premium audio']
  },
  {
    id: 'family-van',
    name: 'Toyota 10-Seater',
    type: 'Van',
    price: 'PGK 89/day',
    image: 'assets/Toyata10seater.jpg',
    description: 'Spacious people carrier ideal for family or group travel.',
    features: ['10 seats', 'Large cargo', 'Comfort climate']
  },
  {
    id: 'executive-sedan',
    name: 'Mark II Sedan',
    type: 'Executive',
    price: 'PGK 104/day',
    image: 'assets/markII.jpg',
    description: 'Refined executive sedan with premium comfort and a smooth ride.',
    features: ['Leather seats', '4 seats', 'Climate control']
  },
  {
    id: 'classic-sedan',
    name: 'Bluebird Classic',
    type: 'Classic',
    price: 'PGK 69/day',
    image: 'assets/NissanBluebird.jpg',
    description: 'Stylish classic sedan offering iconic design and comfortable travel.',
    features: ['Automatic', '5 seats', 'Bluetooth audio']
  },
  {
    id: 'suv-mazda-cx5',
    name: 'Mazda CX-5',
    type: 'SUV',
    price: 'PGK 94/day',
    image: 'assets/MazdaCX5.jpg',
    description: 'Modern crossover SUV with refined handling and passenger comfort.',
    features: ['All-wheel drive', '5 seats', 'Advanced safety']
  },
  {
    id: 'suv-landcruiser',
    name: 'Land Cruiser',
    type: '4x4',
    price: 'PGK 129/day',
    image: 'assets/LandCruiser.png',
    description: 'Rugged 4x4 built for adventure, towing, and tough terrain.',
    features: ['4x4 drive', '7 seats', 'Off-road ready']
  },
  {
    id: 'suv-harrier',
    name: 'Harrier',
    type: 'Premium SUV',
    price: 'PGK 104/day',
    image: 'assets/Harrier.jpg',
    description: 'Premium crossover with elegant styling and a smooth drive.',
    features: ['Automatic', '5 seats', 'Smart cruise control']
  }
];

const carCards = document.getElementById('car-cards');
const carSelect = document.getElementById('selected-car');
const bookingForm = document.getElementById('booking-form');
const confirmationModal = document.getElementById('confirmation-modal');
const confirmationText = document.getElementById('confirmation-text');
const modalClose = document.getElementById('modal-close');
const modalOk = document.getElementById('modal-ok');

function renderFleet() {
  if (!carCards) return;

  cars.forEach(car => {
    const card = document.createElement('article');
    card.className = 'car-card';
    card.innerHTML = `
      ${car.image ? `<img class="car-image" src="${car.image}" alt="${car.name}">` : ''}
      <span>${car.type}</span>
      <h3>${car.name}</h3>
      <p>${car.description}</p>
      <div class="car-features">
        ${car.features.map(feature => `<span>• ${feature}</span>`).join('')}
      </div>
      <div class="car-card-footer">
        <p><strong>${car.price}</strong></p>
        <button class="button secondary" type="button" data-car="${car.name}">Book This Car</button>
      </div>
    `;
    carCards.appendChild(card);
  });
}

function populateCarOptions() {
  if (!carSelect) return;

  cars.forEach(car => {
    const option = document.createElement('option');
    option.value = car.name;
    option.textContent = `${car.name} — ${car.price}`;
    carSelect.appendChild(option);
  });
}

function openModal(message) {
  if (!confirmationModal || !confirmationText) return;

  confirmationText.textContent = message;
  confirmationModal.classList.add('show');
  confirmationModal.setAttribute('aria-hidden', 'false');
}

function closeModal() {
  if (!confirmationModal) return;

  confirmationModal.classList.remove('show');
  confirmationModal.setAttribute('aria-hidden', 'true');
}

if (carCards) {
  carCards.addEventListener('click', event => {
    const button = event.target.closest('button[data-car]');
    if (!button) return;

    const carName = button.dataset.car;
    if (!carName) return;

    if (carSelect) {
      carSelect.value = carName;
      const pickupInput = document.getElementById('pickup-location');
      if (pickupInput) pickupInput.focus();
      window.location.hash = '#booking';
    } else {
      localStorage.setItem('selectedCar', carName);
      window.location.href = `book.html?car=${encodeURIComponent(carName)}`;
    }
  });
}

const serviceOptionInput = document.getElementById('service-option');
const dropOffLocationInput = document.getElementById('drop-off-location');
const dropOffLocationField = document.getElementById('drop-off-location-field');
const routeMapFrame = document.getElementById('route-map');
const mapStatus = document.getElementById('map-status');
const pickupDateElement = document.getElementById('pickup-date');
const returnDateElement = document.getElementById('return-date');
const customerEmailElement = document.getElementById('customer-email');
const emailErrorElement = document.getElementById('email-error');

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validateEmailField() {
  if (!customerEmailElement || !emailErrorElement) return true;

  const emailValue = customerEmailElement.value.trim();
  const valid = emailValue !== '' && isValidEmail(emailValue);

  if (!valid) {
    customerEmailElement.setCustomValidity('Enter a valid email');
    emailErrorElement.textContent = 'Enter a valid email';
  } else {
    customerEmailElement.setCustomValidity('');
    emailErrorElement.textContent = '';
  }

  return valid;
}

function parseDailyRate(priceText) {
  const match = priceText.match(/PGK\s*([\d,.]+)/i);
  return match ? Number(match[1].replace(/,/g, '')) : 0;
}

function getSelectedDailyRate() {
  if (!carSelect) return 0;
  const selected = cars.find(car => car.name === carSelect.value);
  return selected ? parseDailyRate(selected.price) : 0;
}

function getHireDays() {
  if (!pickupDateElement || !returnDateElement || !pickupDateElement.value || !returnDateElement.value) return 0;
  const pickupDate = new Date(pickupDateElement.value);
  const returnDate = new Date(returnDateElement.value);
  const diffMs = returnDate.getTime() - pickupDate.getTime();
  return diffMs > 0 ? Math.round(diffMs / (24 * 60 * 60 * 1000)) : 0;
}

function updateBookingTotal() {
  const bookingTotalElement = document.getElementById('booking-total');
  if (!bookingTotalElement) return;
  const rate = getSelectedDailyRate();
  const days = getHireDays();
  const total = rate * days;
  bookingTotalElement.textContent = days && rate ? `Total: PGK ${total.toLocaleString('en-US')}` : 'Total: PGK 0';
}

function setReturnMinDate() {
  if (!pickupDateElement || !returnDateElement) return;

  const pickupValue = pickupDateElement.value;
  if (!pickupValue) {
    returnDateElement.min = '';
    return;
  }

  const pickupDate = new Date(pickupValue);
  const minReturnDate = new Date(pickupDate.getTime() + 2 * 24 * 60 * 60 * 1000);
  const minReturnString = minReturnDate.toISOString().split('T')[0];

  returnDateElement.min = minReturnString;

  if (returnDateElement.value && returnDateElement.value < minReturnString) {
    returnDateElement.value = '';
  }
}

function validateReturnDate() {
  if (!pickupDateElement || !returnDateElement) return true;
  if (!pickupDateElement.value || !returnDateElement.value) return true;

  const valid = returnDateElement.value >= returnDateElement.min;
  if (!valid) {
    returnDateElement.setCustomValidity('Return date must be at least 2 days after pickup');
  } else {
    returnDateElement.setCustomValidity('');
  }

  return valid;
}

if (customerEmailElement) {
  customerEmailElement.addEventListener('input', () => {
    customerEmailElement.setCustomValidity('');
    emailErrorElement.textContent = '';
  });
  customerEmailElement.addEventListener('blur', validateEmailField);
}

if (pickupDateElement) {
  pickupDateElement.addEventListener('change', () => {
    setReturnMinDate();
    validateReturnDate();
    updateBookingTotal();
  });
  setReturnMinDate();
}

if (returnDateElement) {
  returnDateElement.addEventListener('input', () => {
    returnDateElement.setCustomValidity('');
    updateBookingTotal();
  });
  returnDateElement.addEventListener('blur', validateReturnDate);
}

if (carSelect) {
  carSelect.addEventListener('change', updateBookingTotal);
}

function toggleDropOffLocationField() {
  if (!serviceOptionInput || !dropOffLocationField || !dropOffLocationInput) return;

  const isDriverDropoff = serviceOptionInput.value === 'driver-dropoff';
  dropOffLocationField.style.display = isDriverDropoff ? 'grid' : 'none';
  dropOffLocationInput.required = isDriverDropoff;

  if (!isDriverDropoff) {
    dropOffLocationInput.value = '';
  }
}

function updateMapPreview() {
  if (!routeMapFrame || !mapStatus) return;

  const serviceOption = serviceOptionInput?.value;
  const dropOffLocation = dropOffLocationInput?.value.trim();

  if (serviceOption === 'pickup') {
    routeMapFrame.src = 'https://www.google.com/maps?q=Port+Moresby&output=embed';
    mapStatus.textContent = 'You chose to pick up the hire car from our branch.';
  } else if (serviceOption === 'driver-dropoff') {
    if (dropOffLocation) {
      const query = encodeURIComponent(dropOffLocation);
      routeMapFrame.src = `https://www.google.com/maps?q=${query}&output=embed`;
      mapStatus.textContent = `Driver drop-off location set to “${dropOffLocation}”.`;
    } else {
      routeMapFrame.src = 'https://www.google.com/maps?q=Port+Moresby&output=embed';
      mapStatus.textContent = 'Enter the drop-off location to update the map preview.';
    }
  } else {
    routeMapFrame.src = 'https://www.google.com/maps?q=Port+Moresby&output=embed';
    mapStatus.textContent = 'Choose pickup or driver drop-off to update the map preview.';
  }
}

if (serviceOptionInput) {
  serviceOptionInput.addEventListener('change', () => {
    toggleDropOffLocationField();
    updateMapPreview();
  });
}

if (dropOffLocationInput) dropOffLocationInput.addEventListener('input', updateMapPreview);

function sendToWhatsApp(bookingDetails) {
  const whatsappNumber = '67582235099';
  const message = `*Rent-a-Car Booking Confirmation*\n\nCustomer Name: ${bookingDetails.customerName}\nEmail: ${bookingDetails.email}\nSelected Car: ${bookingDetails.selectedCar}\nPickup Date: ${bookingDetails.pickupDate}\nReturn Date: ${bookingDetails.returnDate}\nService: ${bookingDetails.serviceText}\nTotal: ${bookingDetails.total}`;
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

  window.open(whatsappUrl, '_blank', 'noopener');
}

if (bookingForm) {
  bookingForm.addEventListener('submit', event => {
    event.preventDefault();

    const serviceOptionElement = document.getElementById('service-option');
    const dropOffLocationElement = document.getElementById('drop-off-location');
    const pickupDateElement = document.getElementById('pickup-date');
    const returnDateElement = document.getElementById('return-date');
    const customerNameElement = document.getElementById('customer-name');

    if (!serviceOptionElement || !pickupDateElement || !returnDateElement || !customerNameElement || !carSelect) return;

    const serviceOption = serviceOptionElement.value;
    const dropOffLocation = dropOffLocationElement?.value.trim();
    const pickupDate = pickupDateElement.value;
    const returnDate = returnDateElement.value;
    const selectedCar = carSelect.value;
    const customerName = customerNameElement.value.trim();
    const customerEmail = customerEmailElement?.value.trim() || '';

    if (serviceOption === 'driver-dropoff' && !dropOffLocation) {
      if (dropOffLocationElement) dropOffLocationElement.focus();
      return;
    }

    if (!validateReturnDate()) {
      if (returnDateElement) returnDateElement.reportValidity();
      if (returnDateElement) returnDateElement.focus();
      return;
    }

    if (!validateEmailField()) {
      if (customerEmailElement) customerEmailElement.reportValidity();
      if (customerEmailElement) customerEmailElement.focus();
      return;
    }

    const serviceText = serviceOption === 'pickup'
      ? 'pick up the car yourself'
      : `have a driver drop it off at ${dropOffLocation}`;

    const rate = getSelectedDailyRate();
    const days = getHireDays();
    const total = rate * days;
    const totalText = `PGK ${total.toLocaleString('en-US')}`;

    const bookingDetails = {
      customerName,
      email: customerEmail,
      selectedCar,
      pickupDate,
      returnDate,
      serviceText,
      total: totalText
    };

    sendToWhatsApp(bookingDetails);

    const message = `Thank you, ${customerName}! Your ${selectedCar} is reserved from ${pickupDate} to ${returnDate}, and you have chosen to ${serviceText}. Booking details sent to WhatsApp.`;
    openModal(message);
    bookingForm.reset();
    carSelect.value = '';
    toggleDropOffLocationField();
    updateMapPreview();
    updateBookingTotal();
  });
}

if (modalClose) modalClose.addEventListener('click', closeModal);
if (modalOk) modalOk.addEventListener('click', closeModal);
if (confirmationModal) {
  confirmationModal.addEventListener('click', event => {
    if (event.target === confirmationModal || event.target.classList.contains('modal-backdrop')) {
      closeModal();
    }
  });
}

window.addEventListener('keydown', event => {
  if (event.key === 'Escape' && confirmationModal && confirmationModal.classList.contains('show')) {
    closeModal();
  }
});

function getQueryParam(name) {
  return new URLSearchParams(window.location.search).get(name);
}

function highlightActiveNavLink() {
  const links = document.querySelectorAll('.site-nav a');
  const currentFile = window.location.pathname.split('/').pop() || 'index.html';

  links.forEach(link => {
    const hrefFile = link.getAttribute('href').split('/').pop() || 'index.html';
    if (hrefFile === currentFile || (currentFile === '' && hrefFile === 'index.html')) {
      link.classList.add('active');
    }
  });
}

highlightActiveNavLink();
renderFleet();
populateCarOptions();

if (carSelect) {
  const storedCar = localStorage.getItem('selectedCar');
  const queryCar = getQueryParam('car');
  const selectedCarName = storedCar || queryCar;

  if (selectedCarName) {
    carSelect.value = selectedCarName;
    localStorage.removeItem('selectedCar');
    updateBookingTotal();

    const bookingSection = document.getElementById('booking');
    if (bookingSection) {
      bookingSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.location.hash = '#booking';
    }

    const firstBookingField = document.getElementById('service-option') || document.getElementById('selected-car');
    if (firstBookingField) {
      firstBookingField.focus();
    }
  }
}

updateBookingTotal();

// Initialize a single floating WhatsApp button and keep it above the footer
(function initWhatsAppFloat() {
  if (document.querySelector('.whatsapp-float')) return;

  const svg = `
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M20.523 3.477C18.11 1.064 15.14 0 12 0 5.373 0 0 5.373 0 12c0 2.106.55 4.16 1.6 5.99L0 24l6.33-1.66A11.95 11.95 0 0012 24c6.627 0 12-5.373 12-12 0-3.14-1.064-6.11-3.477-8.523zM17.4 15.1c-.29-.15-1.7-.84-1.96-.94-.26-.1-.45-.14-.64.15-.19.29-.74.94-.9 1.13-.17.19-.34.21-.63.07-.29-.15-1.22-.45-2.33-1.44-.86-.77-1.44-1.72-1.61-2.01-.17-.28-.02-.43.13-.57.13-.12.29-.34.43-.51.14-.16.19-.28.29-.47.1-.19.05-.36-.02-.51-.07-.15-.64-1.55-.88-2.12-.23-.56-.47-.48-.64-.48-.17 0-.36-.02-.55-.02-.19 0-.5.07-.76.36-.26.29-1 1-1 2.44 0 1.44 1.03 2.83 1.17 3.03.14.21 2.02 3.07 4.9 4.3 2.06 1 2.9 1.05 3.94.85.6-.12 1.7-.69 1.94-1.36.24-.66.24-1.22.17-1.36-.07-.14-.26-.2-.55-.35z"/>
    </svg>`;

  const btn = document.createElement('a');
  btn.className = 'whatsapp-float';
  btn.href = 'https://wa.me/67582235099';
  btn.target = '_blank';
  btn.rel = 'noopener noreferrer';
  btn.setAttribute('aria-label', 'Chat with us on WhatsApp');
  btn.innerHTML = svg;
  // Ensure the floating button is positioned on the right (avoid page-specific overrides)
  btn.style.right = '1.25rem';
  btn.style.left = 'auto';
  document.body.appendChild(btn);

  function updateFooterHeightVar() {
    const footer = document.querySelector('.site-footer');
    const h = footer ? Math.ceil(footer.getBoundingClientRect().height) + 'px' : '4.5rem';
    document.documentElement.style.setProperty('--footer-height', h);
  }

  updateFooterHeightVar();
  window.addEventListener('resize', updateFooterHeightVar);
  if (window.ResizeObserver && document.querySelector('.site-footer')) {
    const ro = new ResizeObserver(updateFooterHeightVar);
    ro.observe(document.querySelector('.site-footer'));
  }
})();
