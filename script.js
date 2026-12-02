const vehicles = [
    {
        id: 1,
        name: "Compact Economy",
        category: "Economy",
        emoji: "🚗",
        transmission: "Automatic",
        passengers: 5,
        fuel: "Petrol",
        price: "₱1,750/day",
        description: "Perfect for city driving and budget-conscious travelers. Fuel-efficient and easy to maneuver.",
        features: ["Bluetooth", "USB Charging", "Air Conditioning", "Power Steering"]
    },
    {
        id: 2,
        name: "Executive Sedan",
        category: "Sedan",
        emoji: "🚙",
        image: "changan.jpg",
        transmission: "Automatic",
        passengers: 5,
        fuel: "Diesel",
        price: "₱3,250/day",
        description: "Sophisticated and comfortable sedan for business and leisure travel. Premium interior with modern amenities.",
        features: ["Leather Seats", "Cruise Control", "Bluetooth", "Backup Camera", "Premium Sound System"]
    },
    {
        id: 3,
        name: "Nissan NV350 Urvan",
        category: "Van",
        emoji: "🚐",
        image: "nissan-urvan.jpg",
        transmission: "Automatic",
        passengers: "15-18",
        fuel: "Diesel",
        price: "₱4,250/day",
        description: "Spacious premium van perfect for group travel and events. Accommodates 15-18 passengers with ample luggage space, dual rear A/C, and exceptional comfort.",
        features: ["15-18 Passengers", "Ample Luggage Space", "Dual/Rear A/C", "Diesel Engine", "Advanced Safety"]
    }
];

let currentFilter = 'all';
let selectedVehicle = null;

document.addEventListener('DOMContentLoaded', () => {
    renderFleet();
    setupFilterButtons();
    setupNavbar();
    setMinDates();
    setupMobileMenu();
});

function setupMobileMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('mobile-open');
        });

        // Close menu when a link is clicked
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('mobile-open');
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('nav')) {
                navLinks.classList.remove('mobile-open');
            }
        });
    }
}

function renderFleet(filter = 'all') {
    const grid = document.getElementById('fleet-grid');
    grid.innerHTML = '';

    const filtered = filter === 'all' ? vehicles : vehicles.filter(v => v.category === filter);

    filtered.forEach(vehicle => {
        const card = document.createElement('div');
        card.className = 'vehicle-card';
        card.innerHTML = `
            <div class="vehicle-image">${vehicle.image ? `<img src="${vehicle.image}" alt="${vehicle.name}" style="width: 100%; height: 100%; object-fit: cover; border-radius: 8px;">` : vehicle.emoji}</div>
            <div class="p-6">
                <div class="text-xs text-amber-500 font-bold uppercase tracking-widest mb-2">${vehicle.category}</div>
                <div class="display-font text-2xl text-white mb-2">${vehicle.name}</div>
                <div class="grid grid-cols-2 gap-4 mb-4 text-sm text-gray-400">
                    <div>
                        <span class="font-bold text-white block">Transmission</span>
                        <span>${vehicle.transmission}</span>
                    </div>
                    <div>
                        <span class="font-bold text-white block">Passengers</span>
                        <span>${vehicle.passengers}</span>
                    </div>
                    <div>
                        <span class="font-bold text-white block">Fuel</span>
                        <span>${vehicle.fuel}</span>
                    </div>
                </div>
                <div class="display-font text-3xl text-amber-500 mb-4">${vehicle.price}</div>
                <div class="grid grid-cols-2 gap-2">
                    <button class="vehicle-btn" onclick="viewDetails(${vehicle.id})">View Details</button>
                    <button class="vehicle-btn book" onclick="bookVehicleById(${vehicle.id})">Book Now</button>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}

function setupFilterButtons() {
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.dataset.filter;
            renderFleet(currentFilter);
        });
    });
}

function setupNavbar() {
    window.addEventListener('scroll', () => {
        const navbar = document.getElementById('navbar');
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

function setMinDates() {
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('pickup-date').min = today;
    document.getElementById('return-date').min = today;
}

function viewDetails(vehicleId) {
    selectedVehicle = vehicles.find(v => v.id === vehicleId);
    if (!selectedVehicle) return;

    document.getElementById('modal-category').textContent = selectedVehicle.category;
    document.getElementById('modal-title').textContent = selectedVehicle.name;
    if (selectedVehicle.image) {
        document.getElementById('modal-image').innerHTML = `<img src="${selectedVehicle.image}" alt="${selectedVehicle.name}" style="width: 100%; height: 100%; object-fit: cover; border-radius: 8px;">`;
    } else {
        document.getElementById('modal-image').textContent = selectedVehicle.emoji;
    }
    document.getElementById('modal-transmission').textContent = selectedVehicle.transmission;
    document.getElementById('modal-passengers').textContent = `${selectedVehicle.passengers} passengers`;
    document.getElementById('modal-fuel').textContent = selectedVehicle.fuel;
    document.getElementById('modal-price').textContent = selectedVehicle.price;
    document.getElementById('modal-description').textContent = selectedVehicle.description;

    const featuresHtml = selectedVehicle.features.map(f => `<div class="feature-tag">${f}</div>`).join('');
    document.getElementById('modal-features').innerHTML = featuresHtml;

    document.getElementById('vehicleModal').classList.add('active');
}

function closeModal() {
    document.getElementById('vehicleModal').classList.remove('active');
    selectedVehicle = null;
}

function bookVehicle() {
    if (!selectedVehicle) return;
    handleBookingSubmit(selectedVehicle.name);
}

function bookVehicleById(vehicleId) {
    const vehicle = vehicles.find(v => v.id === vehicleId);
    if (vehicle) {
        handleBookingSubmit(vehicle.name);
    }
}

function handleBookingSubmit(vehicleName) {
    document.getElementById('vehicle-pref').value = vehicleName;
    document.getElementById('booking-section').scrollIntoView({ behavior: 'smooth' });
    closeModal();
}

function handleBooking(event) {
    event.preventDefault();

    const pickup = document.getElementById('pickup').value;
    const dropoff = document.getElementById('dropoff').value;
    const pickupDate = document.getElementById('pickup-date').value;
    const pickupTime = document.getElementById('pickup-time').value;
    const returnDate = document.getElementById('return-date').value;
    const returnTime = document.getElementById('return-time').value;
    const vehiclePref = document.getElementById('vehicle-pref').value;
    const driverPref = document.getElementById('driver-pref').value;

    const bookingDetails = `Booking Request:
- Pickup: ${pickup} on ${pickupDate} at ${pickupTime}
- Drop-off: ${dropoff} on ${returnDate} at ${returnTime}
- Vehicle: ${vehiclePref || 'Any available'}
- Driver Service: ${driverPref || 'Not specified'}`;

    const bookingForm = new FormData();
    bookingForm.append('pickup', pickup);
    bookingForm.append('dropoff', dropoff);
    bookingForm.append('pickupDate', pickupDate);
    bookingForm.append('pickupTime', pickupTime);
    bookingForm.append('returnDate', returnDate);
    bookingForm.append('returnTime', returnTime);
    bookingForm.append('vehicle', vehiclePref);
    bookingForm.append('driver', driverPref);
    bookingForm.append('email', 'book.zzcarrental@gmail.com');

    fetch('https://forminit.com/f/1hbk1ji9tef', {
        method: 'POST',
        body: bookingForm
    })
    .then(response => {
        if (response.ok) {
            alert('✓ Booking sent successfully! We will contact you shortly.');
            event.target.reset();
        } else {
            openEmailFallback();
        }
    })
    .catch(error => {
        openEmailFallback();
    });

    function openEmailFallback() {
        const emailSubject = encodeURIComponent('Z&Z Car Rental - Booking Request');
        const emailBody = encodeURIComponent(bookingDetails);
        window.location.href = `mailto:book.zzcarrental@gmail.com?subject=${emailSubject}&body=${emailBody}`;
        alert('Opening email client. Please send the email to complete your booking.');
    }
}

document.getElementById('vehicleModal').addEventListener('click', (e) => {
    if (e.target === document.getElementById('vehicleModal')) {
        closeModal();
    }
});
