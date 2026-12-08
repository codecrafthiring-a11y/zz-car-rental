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
    },
    {
        id: 4,
        name: "RUSCO Suzuki Carry DA63T 4x4",
        category: "Utility",
        image: "rusco-suzuki.jpg",
        transmission: "Manual",
        passengers: 3,
        fuel: "Diesel",
        price: "₱2,250/day",
        description: "Compact utility 4x4 multicab perfect for off-road adventures and cargo transportation. Rugged build with excellent traction and open-bed versatility.",
        features: ["4x4 All-Wheel Drive", "Open Cargo Bed", "Manual Transmission", "Diesel Engine", "Compact & Maneuverable"]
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
    initCalendar();
    syncCalendarWithInputs();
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
    return true;
}


document.getElementById('vehicleModal').addEventListener('click', (e) => {
    if (e.target === document.getElementById('vehicleModal')) {
        closeModal();
    }
});

/* ========================================
   Z&Z Calendar Implementation
   ======================================== */

// Mock booking data - vehicles booked on specific dates
const bookedDates = {
    'Economy': ['2024-12-20', '2024-12-21', '2024-12-25', '2025-01-05'],
    'Sedan': ['2024-12-18', '2024-12-19', '2025-01-02', '2025-01-03'],
    'Van': ['2024-12-20', '2024-12-26', '2024-12-27', '2025-01-10'],
    'Utility': ['2024-12-23', '2024-12-24', '2025-01-08']
};

const calendarState = {
    pickupDate: null,
    returnDate: null,
    currentMonth: new Date(),
    selectionMode: 'pickup' // 'pickup' or 'return'
};

function initCalendar() {
    renderCalendarMonths();
    setupCalendarNavigation();
    syncCalendarWithInputs();
}

function renderCalendarMonths() {
    const month1 = new Date(calendarState.currentMonth);
    const month2 = new Date(calendarState.currentMonth);
    month2.setMonth(month2.getMonth() + 1);

    renderMonth(month1, 'zz-cal-month-1');
    renderMonth(month2, 'zz-cal-month-2');

    updateMonthDisplay();
}

function renderMonth(date, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const year = date.getFullYear();
    const month = date.getMonth();
    const monthName = date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });

    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startDate = new Date(firstDay);
    startDate.setDate(startDate.getDate() - firstDay.getDay());

    let html = `<div class="zz-cal-month-header">
        <div class="zz-cal-month-title">${monthName}</div>`;

    // Weekday headers
    const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    weekdays.forEach(day => {
        html += `<div class="zz-cal-weekday">${day}</div>`;
    });

    html += '</div><div class="zz-cal-days">';

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Generate all days
    for (let i = 0; i < 42; i++) {
        const currentDate = new Date(startDate);
        currentDate.setDate(currentDate.getDate() + i);
        const dateStr = currentDate.toISOString().split('T')[0];
        const isCurrentMonth = currentDate.getMonth() === month;
        const isPast = currentDate < today;
        const isToday = currentDate.getTime() === today.getTime();

        let classes = 'zz-cal-day';
        let clickable = true;

        if (!isCurrentMonth) {
            classes += ' zz-cal-day-disabled';
            clickable = false;
        } else if (isPast) {
            classes += ' zz-cal-day-disabled';
            clickable = false;
        } else if (isToday) {
            classes += ' zz-cal-day-today';
        }

        // Check availability
        const availability = getDateAvailability(dateStr);
        if (availability === 'all-booked') {
            classes += ' zz-cal-day-all-booked';
        } else if (availability === 'partial-booked') {
            classes += ' zz-cal-day-partial-booked';
        }

        // Check if in selected range
        if (calendarState.pickupDate && calendarState.returnDate) {
            const pickupTime = new Date(calendarState.pickupDate).getTime();
            const returnTime = new Date(calendarState.returnDate).getTime();
            const currentTime = currentDate.getTime();

            if (currentTime === pickupTime || currentTime === returnTime) {
                classes += ' zz-cal-day-range-start zz-cal-day-selected';
            } else if (currentTime > pickupTime && currentTime < returnTime) {
                classes += ' zz-cal-day-in-range';
            }
        } else if (calendarState.pickupDate) {
            if (currentDate.getTime() === new Date(calendarState.pickupDate).getTime()) {
                classes += ' zz-cal-day-selected';
            }
        }

        const dayNum = currentDate.getDate();
        const clickHandler = clickable ? `onclick="selectCalendarDate('${dateStr}')"` : '';

        html += `<div class="${classes}" ${clickHandler}>${dayNum}</div>`;
    }

    html += '</div>';
    container.innerHTML = html;
}

function getDateAvailability(dateStr) {
    const vehicleType = document.getElementById('vehicle-pref').value || '';
    if (!vehicleType) {
        // Check all vehicles if no preference selected
        const allBooked = Object.values(bookedDates).every(dates => dates.includes(dateStr));
        const anyBooked = Object.values(bookedDates).some(dates => dates.includes(dateStr));

        if (allBooked) return 'all-booked';
        if (anyBooked) return 'partial-booked';
        return 'available';
    }

    const booked = bookedDates[vehicleType] || [];
    if (booked.includes(dateStr)) return 'all-booked';

    // Check if any other vehicle in same category is booked
    const categoryVehicles = Object.keys(bookedDates).filter(cat => {
        // Simple category check - in real app would be more sophisticated
        return true;
    });
    const anyOtherBooked = categoryVehicles.some(cat => bookedDates[cat].includes(dateStr));
    if (anyOtherBooked) return 'partial-booked';

    return 'available';
}

function selectCalendarDate(dateStr) {
    if (calendarState.selectionMode === 'pickup') {
        calendarState.pickupDate = dateStr;
        calendarState.returnDate = null;
        calendarState.selectionMode = 'return';
        document.getElementById('pickup-date').value = dateStr;
        document.getElementById('return-date').value = '';
    } else {
        // Return date selection
        const pickupTime = new Date(calendarState.pickupDate).getTime();
        const selectedTime = new Date(dateStr).getTime();

        if (selectedTime < pickupTime) {
            // Reset and start over
            calendarState.pickupDate = dateStr;
            calendarState.returnDate = null;
            calendarState.selectionMode = 'return';
            document.getElementById('pickup-date').value = dateStr;
            document.getElementById('return-date').value = '';
        } else {
            calendarState.returnDate = dateStr;
            calendarState.selectionMode = 'pickup';
            document.getElementById('return-date').value = dateStr;
        }
    }

    renderCalendarMonths();
    updateCalendarHint();
    updateUnavailableInfo();
}

function updateMonthDisplay() {
    const month1 = new Date(calendarState.currentMonth);
    const month2 = new Date(calendarState.currentMonth);
    month2.setMonth(month2.getMonth() + 1);

    const display = `${month1.toLocaleDateString('en-US', { month: 'short' })} - ${month2.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}`;
    document.getElementById('zz-cal-month-display').textContent = display;
}

function setupCalendarNavigation() {
    document.getElementById('zz-cal-prev').addEventListener('click', () => {
        calendarState.currentMonth.setMonth(calendarState.currentMonth.getMonth() - 1);
        renderCalendarMonths();
    });

    document.getElementById('zz-cal-next').addEventListener('click', () => {
        calendarState.currentMonth.setMonth(calendarState.currentMonth.getMonth() + 1);
        renderCalendarMonths();
    });
}

function updateCalendarHint() {
    const hintEl = document.getElementById('zz-cal-hint');
    if (!calendarState.pickupDate && !calendarState.returnDate) {
        hintEl.textContent = 'Click to select pickup date';
    } else if (calendarState.pickupDate && !calendarState.returnDate) {
        hintEl.textContent = 'Click to select return date';
    } else if (calendarState.pickupDate && calendarState.returnDate) {
        const pickup = new Date(calendarState.pickupDate);
        const returnDate = new Date(calendarState.returnDate);
        const days = Math.ceil((returnDate - pickup) / (1000 * 60 * 60 * 24));
        hintEl.innerHTML = `<span style="color: var(--accent-gold); font-weight: 600;">${pickup.toLocaleDateString()} → ${returnDate.toLocaleDateString()} (${days} ${days === 1 ? 'day' : 'days'})</span>`;
    }
}

function updateUnavailableInfo() {
    const infoEl = document.getElementById('zz-cal-unavailable-info');
    if (!calendarState.pickupDate || !calendarState.returnDate) {
        infoEl.innerHTML = '';
        return;
    }

    const unavailable = getUnavailableVehicles(calendarState.pickupDate, calendarState.returnDate);

    if (unavailable.length === 0) {
        infoEl.innerHTML = '<div class="zz-cal-all-available">✓ All vehicles available for your dates!</div>';
    } else {
        let html = '<div style="color: var(--text-secondary); font-size: 0.85rem; margin-bottom: 0.75rem;">Not available for selected dates:</div>';
        unavailable.forEach(vehicle => {
            html += `<div class="zz-cal-unavailable-item">
                <span class="zz-cal-unavailable-vehicle">${vehicle.name}</span>
                <span class="zz-cal-unavailable-date">free from ${vehicle.freeDate}</span>
            </div>`;
        });
        infoEl.innerHTML = html;
    }
}

function getUnavailableVehicles(pickupStr, returnStr) {
    const pickup = new Date(pickupStr);
    const returnDate = new Date(returnStr);
    const unavailable = [];

    vehicles.forEach(vehicle => {
        const booked = bookedDates[vehicle.category] || [];
        let isUnavailable = false;
        let nextFreeDate = null;

        // Check if any day in range is booked
        for (let d = new Date(pickup); d <= returnDate; d.setDate(d.getDate() + 1)) {
            const dateStr = d.toISOString().split('T')[0];
            if (booked.includes(dateStr)) {
                isUnavailable = true;
                break;
            }
        }

        if (isUnavailable) {
            // Find next free date
            const booked = bookedDates[vehicle.category] || [];
            let checkDate = new Date(returnDate);
            checkDate.setDate(checkDate.getDate() + 1);

            while (checkDate <= new Date(returnDate.getFullYear(), returnDate.getMonth() + 2, 0)) {
                const dateStr = checkDate.toISOString().split('T')[0];
                if (!booked.includes(dateStr)) {
                    nextFreeDate = checkDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
                    break;
                }
                checkDate.setDate(checkDate.getDate() + 1);
            }

            unavailable.push({
                name: vehicle.name,
                freeDate: nextFreeDate || 'TBD'
            });
        }
    });

    return unavailable;
}

function syncCalendarWithInputs() {
    const pickupInput = document.getElementById('pickup-date');
    const returnInput = document.getElementById('return-date');
    const vehiclePref = document.getElementById('vehicle-pref');

    pickupInput.addEventListener('change', (e) => {
        if (e.target.value) {
            calendarState.pickupDate = e.target.value;
            calendarState.selectionMode = 'return';
            renderCalendarMonths();
            updateCalendarHint();
        }
    });

    returnInput.addEventListener('change', (e) => {
        if (e.target.value && calendarState.pickupDate) {
            calendarState.returnDate = e.target.value;
            renderCalendarMonths();
            updateCalendarHint();
            updateUnavailableInfo();
        }
    });

    vehiclePref.addEventListener('change', () => {
        renderCalendarMonths();
        if (calendarState.pickupDate && calendarState.returnDate) {
            updateUnavailableInfo();
        }
    });
}

