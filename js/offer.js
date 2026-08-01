// js/offer.js

let currentStep = 1;
const totalSteps = 5;

// Validation Fields for each step
const validationRules = {
    1: ['driverName', 'driverMobile', 'driverLicense'],
    2: ['vehicleBrand', 'vehicleModel', 'vehicleReg', 'vehicleType', 'vehicleSeats'],
    3: ['rideFrom', 'rideTo', 'rideDate', 'rideDepTime', 'rideArrTime'],
    4: ['ridePrice']
};

function validateStep(step) {
    if (!validationRules[step]) return true;
    
    let isValid = true;
    validationRules[step].forEach(id => {
        const el = document.getElementById(id);
        if (el && !el.value.trim()) {
            isValid = false;
            el.style.borderColor = '#EF4444'; // Red border
            
            // Remove red border on input
            el.addEventListener('input', function() {
                this.style.borderColor = '#CBD5E1';
            }, { once: true });
        }
    });
    return isValid;
}

window.nextStep = function(step) {
    if (!validateStep(step)) {
        // Optional: you could show a toast here
        return;
    }
    
    const currentEl = document.getElementById(`step-${step}`);
    const nextEl = document.getElementById(`step-${step + 1}`);
    
    if (nextEl) {
        currentEl.classList.remove('active', 'slide-in-right', 'slide-in-left');
        nextEl.classList.add('active', 'slide-in-right');
        currentStep = step + 1;
        updateProgress();
        
        if (currentStep === 5) {
            renderSummary();
        }
        
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
};

window.prevStep = function(step) {
    let currentId = step === 'success' ? 'step-success' : `step-${step}`;
    let prevId = step === 'success' ? `step-${totalSteps}` : `step-${step - 1}`;
    
    const currentEl = document.getElementById(currentId);
    const prevEl = document.getElementById(prevId);
    
    if (prevEl) {
        currentEl.classList.remove('active', 'slide-in-right', 'slide-in-left');
        prevEl.classList.add('active', 'slide-in-left');
        currentStep = step === 'success' ? totalSteps : step - 1;
        updateProgress();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
};

window.goToStep = function(step) {
    // Only allow going back to edit
    if (step >= currentStep) return;
    
    const currentEl = document.getElementById(`step-${currentStep}`);
    const targetEl = document.getElementById(`step-${step}`);
    
    currentEl.classList.remove('active', 'slide-in-right', 'slide-in-left');
    targetEl.classList.add('active', 'slide-in-left');
    
    currentStep = step;
    updateProgress();
    window.scrollTo({ top: 0, behavior: 'smooth' });
};

function updateProgress() {
    for (let i = 1; i <= totalSteps; i++) {
        const indicator = document.getElementById(`indicator-${i}`);
        const connector = document.getElementById(`connector-${i}`);
        
        if (indicator) {
            indicator.classList.remove('active', 'completed');
            if (i < currentStep) {
                indicator.classList.add('completed');
            } else if (i === currentStep) {
                indicator.classList.add('active');
            }
        }
        
        if (connector) {
            connector.classList.remove('active');
            if (i < currentStep) {
                connector.classList.add('active');
            }
        }
    }
}

function renderSummary() {
    // Driver Summary
    const dName = document.getElementById('driverName').value;
    const dPhone = document.getElementById('driverMobile').value;
    document.getElementById('summaryDriver').innerHTML = `
        <div class="summary-item"><span class="label">Name</span><span class="value">${dName}</span></div>
        <div class="summary-item"><span class="label">Mobile</span><span class="value">${dPhone}</span></div>
    `;

    // Vehicle Summary
    const vBrand = document.getElementById('vehicleBrand').value;
    const vModel = document.getElementById('vehicleModel').value;
    const vReg = document.getElementById('vehicleReg').value;
    const vType = document.getElementById('vehicleType').value;
    document.getElementById('summaryVehicle').innerHTML = `
        <div class="summary-item"><span class="label">Vehicle</span><span class="value">${vBrand} ${vModel}</span></div>
        <div class="summary-item"><span class="label">Reg Number</span><span class="value">${vReg}</span></div>
        <div class="summary-item"><span class="label">Type</span><span class="value">${vType}</span></div>
    `;

    // Ride Summary
    const rFrom = document.getElementById('rideFrom').value;
    const rTo = document.getElementById('rideTo').value;
    const rDate = document.getElementById('rideDate').value;
    const rTime = document.getElementById('rideDepTime').value;
    document.getElementById('summaryRide').innerHTML = `
        <div class="summary-item"><span class="label">Route</span><span class="value">${rFrom} &rarr; ${rTo}</span></div>
        <div class="summary-item"><span class="label">Date & Time</span><span class="value">${rDate} at ${rTime}</span></div>
    `;

    // Payment Summary
    const price = parseInt(document.getElementById('ridePrice').value) || 0;
    const selectedPayments = Array.from(document.querySelectorAll('input[name="paymentMethod"]:checked')).map(cb => cb.value).join(', ');
    
    document.getElementById('summaryPayment').innerHTML = `
        <div class="summary-item"><span class="label">Price per Seat</span><span class="value">₹${price}</span></div>
        <div class="summary-item"><span class="label">Accepted Methods</span><span class="value">${selectedPayments || 'None'}</span></div>
    `;

    // Calculate Earnings
    const seats = parseInt(document.getElementById('vehicleSeats').value) || 1;
    const platformFee = Math.floor(price * 0.05); // 5% fee for demo
    const net = (price - platformFee) * seats;
    
    document.getElementById('earnSeats').textContent = seats;
    document.getElementById('earnPrice').textContent = `₹${price}`;
    document.getElementById('earnTotal').textContent = `₹${net}`;
}

window.publishRide = function() {
    const currentEl = document.getElementById(`step-5`);
    const successEl = document.getElementById(`step-success`);
    
    // Generate Random ID
    const rideId = 'RID2026' + Math.floor(1000 + Math.random() * 9000);
    document.getElementById('publishedRideId').textContent = rideId;
    
    currentEl.classList.remove('active', 'slide-in-right', 'slide-in-left');
    successEl.classList.add('active', 'slide-in-right');
    
    // Hide tracker
    document.querySelector('.progress-tracker').style.display = 'none';
    document.querySelector('.page-title').style.display = 'none';
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
};
