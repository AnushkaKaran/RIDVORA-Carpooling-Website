document.addEventListener('DOMContentLoaded', () => {
    
    const searchForm = document.getElementById('mainSearchForm');
    const resultsSection = document.getElementById('resultsSection');
    const ridesFeed = document.getElementById('ridesFeed');
    const ridesList = document.getElementById('ridesList');
    const emptyState = document.getElementById('emptyState');
    const resultsCount = document.getElementById('resultsCount');
    
    // UI Elements for Filters
    const priceFilter = document.getElementById('priceFilter');
    const priceValue = document.getElementById('priceValue');
    const timeFilters = document.querySelectorAll('.time-filter');
    const seatsFilters = document.querySelectorAll('input[name="seatsFilter"]');
    const vehicleFilters = document.querySelectorAll('.vehicle-filter');
    const verifiedFilter = document.getElementById('verifiedFilter');
    const ratingFilter = document.getElementById('ratingFilter');
    
    const filtersSidebar = document.getElementById('filtersSidebar');
    const openMobileFiltersBtn = document.getElementById('openMobileFilters');
    const closeMobileFiltersBtn = document.getElementById('closeMobileFilters');

    // Indian Demo Data
    const dummyRides = [
        { id: 1, driver: 'Rahul Sharma', photo: 'RS', rating: 4.8, verified: true, vehicle: 'Hyundai Creta', type: 'SUV', from: 'Mumbai', to: 'Pune', dep: '08:00 AM', arr: '11:00 AM', dur: '3h 00m', seats: 3, price: 450, timeBlock: 'morning', payments: ['upi', 'gpay', 'cash'] },
        { id: 2, driver: 'Amit Patel', photo: 'AP', rating: 4.9, verified: true, vehicle: 'Toyota Innova Crysta', type: 'SUV', from: 'Mumbai', to: 'Pune', dep: '02:00 PM', arr: '05:00 PM', dur: '3h 00m', seats: 5, price: 650, timeBlock: 'afternoon', payments: ['upi', 'phonepe', 'card'] },
        { id: 3, driver: 'Dhruv Patel', photo: 'DP', rating: 4.7, verified: true, vehicle: 'Honda City', type: 'Sedan', from: 'Rajkot', to: 'Ahmedabad', dep: '07:30 AM', arr: '11:30 AM', dur: '4h 00m', seats: 4, price: 650, timeBlock: 'morning', payments: ['upi', 'paytm', 'cash'] },
        { id: 4, driver: 'Yash Shah', photo: 'YS', rating: 4.5, verified: false, vehicle: 'Maruti Baleno', type: 'Hatchback', from: 'Rajkot', to: 'Ahmedabad', dep: '05:00 PM', arr: '09:00 PM', dur: '4h 00m', seats: 2, price: 450, timeBlock: 'afternoon', payments: ['cash', 'upi'] },
        { id: 5, driver: 'Rohan Singh', photo: 'RS', rating: 4.9, verified: true, vehicle: 'Mahindra XUV700', type: 'SUV', from: 'Delhi', to: 'Jaipur', dep: '06:00 AM', arr: '10:30 AM', dur: '4h 30m', seats: 4, price: 850, timeBlock: 'morning', payments: ['upi', 'gpay', 'phonepe', 'card'] },
        { id: 6, driver: 'Arjun Reddy', photo: 'AR', rating: 4.6, verified: true, vehicle: 'Tata Nexon', type: 'SUV', from: 'Bangalore', to: 'Mysore', dep: '04:00 PM', arr: '07:00 PM', dur: '3h 00m', seats: 3, price: 450, timeBlock: 'afternoon', payments: ['upi', 'paytm', 'cash'] },
        { id: 7, driver: 'Kiran Kumar', photo: 'KK', rating: 4.8, verified: true, vehicle: 'Tata Punch EV', type: 'EV', from: 'Hyderabad', to: 'Vijayawada', dep: '08:00 AM', arr: '01:00 PM', dur: '5h 00m', seats: 4, price: 850, timeBlock: 'morning', payments: ['upi', 'card'] },
        { id: 8, driver: 'Vikram Singh', photo: 'VS', rating: 4.4, verified: false, vehicle: 'Hyundai Creta', type: 'SUV', from: 'Ahmedabad', to: 'Surat', dep: '06:30 PM', arr: '10:30 PM', dur: '4h 00m', seats: 2, price: 650, timeBlock: 'evening', payments: ['cash', 'phonepe'] },
        { id: 9, driver: 'Karthik N', photo: 'KN', rating: 4.9, verified: true, vehicle: 'Honda City', type: 'Sedan', from: 'Chennai', to: 'Coimbatore', dep: '09:00 PM', arr: '05:00 AM', dur: '8h 00m', seats: 3, price: 1100, timeBlock: 'evening', payments: ['upi', 'gpay', 'card'] },
        { id: 10, driver: 'Nitin Gadkari', photo: 'NG', rating: 4.8, verified: true, vehicle: 'Toyota Innova Crysta', type: 'SUV', from: 'Nagpur', to: 'Indore', dep: '10:00 PM', arr: '08:00 AM', dur: '10h 00m', seats: 5, price: 1400, timeBlock: 'evening', payments: ['upi', 'paytm', 'cash'] }
    ];

    let currentMatches = [];

    // Helper: Build Payment Badges
    function getPaymentBadges(methods) {
        const badgesMap = {
            'upi': '<span class="pay-badge pay-upi"><i class="fa-solid fa-qrcode"></i> UPI</span>',
            'gpay': '<span class="pay-badge pay-gpay"><i class="fa-brands fa-google-pay"></i> GPay</span>',
            'phonepe': '<span class="pay-badge pay-phonepe"><i class="fa-solid fa-p"></i> PhonePe</span>',
            'paytm': '<span class="pay-badge pay-paytm"><i class="fa-solid fa-wallet"></i> Paytm</span>',
            'cash': '<span class="pay-badge pay-cash"><i class="fa-solid fa-money-bill"></i> Cash</span>',
            'card': '<span class="pay-badge pay-card"><i class="fa-regular fa-credit-card"></i> Card</span>'
        };
        return methods.map(m => badgesMap[m]).join('');
    }

    function createRideCard(ride) {
        return `
            <div class="ride-card">
                <div class="ride-header">
                    <div class="driver-info">
                        <div class="driver-photo">${ride.photo}</div>
                        <div class="driver-details">
                            <h4>${ride.driver} ${ride.verified ? '<i class="fa-solid fa-circle-check verified-badge"></i>' : ''}</h4>
                            <div class="driver-rating"><i class="fa-solid fa-star"></i> ${ride.rating} Rating</div>
                        </div>
                    </div>
                </div>
                
                <div class="ride-route">
                    <div class="route-point start">
                        <h3>${ride.dep}</h3>
                        <p>FROM<br><strong style="font-size:1.1rem; color:var(--text-main);">${ride.from}</strong></p>
                    </div>
                    <div class="route-line">
                        <span class="route-duration">${ride.dur}</span>
                    </div>
                    <div class="route-point end">
                        <h3>${ride.arr}</h3>
                        <p>TO<br><strong style="font-size:1.1rem; color:var(--text-main);">${ride.to}</strong></p>
                    </div>
                </div>
                
                <div class="ride-footer">
                    <div class="ride-meta-group">
                        <div class="vehicle-details">
                            <span class="vehicle-name">${ride.vehicle}</span>
                            <span class="vehicle-type-badge">${ride.type}</span>
                        </div>
                        <div class="meta-stats">
                            <div class="meta-item">
                                <span class="label">Seats Left</span>
                                <span class="value"><i class="fa-solid fa-couch" style="color:var(--primary)"></i> ${ride.seats}</span>
                            </div>
                            <div class="meta-item">
                                <span class="label">Payment Methods</span>
                                <span class="value payment-methods">
                                    ${getPaymentBadges(ride.payments)}
                                </span>
                            </div>
                        </div>
                    </div>
                    <div class="ride-action">
                        <div class="ride-price">₹${ride.price} <span>/ seat</span></div>
                        <button class="btn btn-gradient btn-book" onclick="openBookingModal('${ride.id}')">Book Ride</button>
                    </div>
                </div>
            </div>
        `;
    }

    // Filter Logic
    function applyFilters() {
        if (!currentMatches.length) return;

        const maxPrice = parseInt(priceFilter.value);
        
        const selectedTimes = Array.from(timeFilters).filter(cb => cb.checked).map(cb => cb.value);
        
        let selectedSeats = 1;
        seatsFilters.forEach(radio => { if(radio.checked) selectedSeats = parseInt(radio.value); });
        
        const selectedVehicles = Array.from(vehicleFilters).filter(cb => cb.checked).map(cb => cb.value);
        
        const requiresVerified = verifiedFilter.checked;
        const requiresTopRated = ratingFilter.checked;

        const filtered = currentMatches.filter(ride => {
            // Price
            if (ride.price > maxPrice) return false;
            // Time
            if (selectedTimes.length > 0 && !selectedTimes.includes(ride.timeBlock)) return false;
            // Seats
            if (ride.seats < selectedSeats) return false;
            // Vehicle
            if (selectedVehicles.length > 0 && !selectedVehicles.includes(ride.type)) return false;
            // Verification
            if (requiresVerified && !ride.verified) return false;
            // Rating
            if (requiresTopRated && ride.rating < 4.5) return false;

            return true;
        });

        renderRides(filtered);
    }

    function renderRides(rides) {
        if (rides.length === 0) {
            ridesList.innerHTML = '';
            resultsCount.textContent = '0 rides found';
            emptyState.style.display = 'block';
        } else {
            emptyState.style.display = 'none';
            resultsCount.textContent = `${rides.length} ride${rides.length > 1 ? 's' : ''} available`;
            ridesList.innerHTML = rides.map(r => createRideCard(r)).join('');
        }
    }

    // Event Listeners for Filters
    if (priceFilter) {
        priceFilter.addEventListener('input', (e) => {
            priceValue.textContent = `₹${e.target.value}`;
            applyFilters();
        });
    }

    [...timeFilters, ...seatsFilters, ...vehicleFilters, verifiedFilter, ratingFilter].forEach(el => {
        if(el) el.addEventListener('change', applyFilters);
    });

    // Search Form Submit
    searchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const fromLoc = document.getElementById('fromLoc').value.trim().toLowerCase();
        const toLoc = document.getElementById('toLoc').value.trim().toLowerCase();
        
        // Find matching routes (basic string includes for demo)
        currentMatches = dummyRides.filter(r => 
            r.from.toLowerCase().includes(fromLoc) && 
            r.to.toLowerCase().includes(toLoc)
        );

        // If completely empty without filters, show empty state immediately, else apply filters
        resultsSection.style.display = 'block';
        
        if (currentMatches.length === 0) {
            renderRides([]);
        } else {
            applyFilters();
        }
        
        setTimeout(() => {
            resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
    });

    // Empty State Modify Button
    document.getElementById('modifySearchBtn').addEventListener('click', () => {
        document.querySelector('.search-hero').scrollIntoView({ behavior: 'smooth' });
        document.getElementById('fromLoc').focus();
    });

    // Mobile Filters
    if(openMobileFiltersBtn) {
        openMobileFiltersBtn.addEventListener('click', () => {
            filtersSidebar.classList.add('active');
        });
    }
    if(closeMobileFiltersBtn) {
        closeMobileFiltersBtn.addEventListener('click', () => {
            filtersSidebar.classList.remove('active');
        });
    }

    // Modals Logic
    const bookingModal = document.getElementById('bookingModal');
    const successModal = document.getElementById('successModal');
    const trackerModal = document.getElementById('trackerModal');
    let activeRide = null;

    window.openBookingModal = function(rideId) {
        activeRide = dummyRides.find(r => r.id == rideId);
        if (!activeRide) return;
        
        const summaryHtml = `
            <h4>Booking Summary</h4>
            <div class="summary-row"><span>Route</span> <span><strong>${activeRide.from}</strong> → <strong>${activeRide.to}</strong></span></div>
            <div class="summary-row"><span>Driver</span> <span>${activeRide.driver}</span></div>
            <div class="summary-row"><span>Vehicle</span> <span>${activeRide.vehicle}</span></div>
            <div class="summary-row total"><span>Total Amount</span> <span style="color:var(--primary)">₹${activeRide.price}</span></div>
        `;
        document.getElementById('modalBookingSummary').innerHTML = summaryHtml;
        
        bookingModal.classList.add('active');
    };

    function closeModal(modalElement) {
        modalElement.classList.add('closing');
        setTimeout(() => {
            modalElement.classList.remove('active');
            modalElement.classList.remove('closing');
        }, 300);
    }

    document.getElementById('closeBookingModal').addEventListener('click', () => {
        closeModal(bookingModal);
    });
    
    document.getElementById('closeTrackerModal').addEventListener('click', () => {
        closeModal(trackerModal);
    });

    document.getElementById('bookingForm').addEventListener('submit', (e) => {
        e.preventDefault();
        
        const rideId = 'RV' + Math.floor(10000 + Math.random() * 90000);
        const paymentMethod = e.target.querySelector('select').value;
        
        const detailsHtml = `
            <div class="summary-row"><span>Ride ID</span> <strong>#${rideId}</strong></div>
            <div class="summary-row"><span>Route</span> <span>${activeRide.from} → ${activeRide.to}</span></div>
            <div class="summary-row"><span>Driver</span> <span>${activeRide.driver}</span></div>
            <div class="summary-row"><span>Vehicle</span> <span>${activeRide.vehicle}</span></div>
            <div class="summary-row"><span>Payment</span> <span><strong>${paymentMethod}</strong></span></div>
        `;
        document.getElementById('successDetails').innerHTML = detailsHtml;
        
        document.getElementById('trackerRouteTitle').textContent = `${activeRide.from} → ${activeRide.to}`;
        document.getElementById('trackerRideId').textContent = `#${rideId}`;
        
        closeModal(bookingModal);
        setTimeout(() => {
            successModal.classList.add('active');
        }, 300);
    });

    document.getElementById('trackRideBtn').addEventListener('click', () => {
        closeModal(successModal);
        setTimeout(() => {
            trackerModal.classList.add('active');
        }, 300);
    });

    document.getElementById('backToSearchBtn').addEventListener('click', () => {
        closeModal(successModal);
        setTimeout(() => {
            document.getElementById('bookingForm').reset();
        }, 300);
    });
});
