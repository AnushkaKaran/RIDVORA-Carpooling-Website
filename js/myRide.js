// js/myRide.js

const dummyRides = [
    {
        id: 'RID2026101',
        driver: 'You',
        vehicle: 'Hyundai Creta',
        reg: 'MH 12 AB 1234',
        from: 'Mumbai',
        to: 'Pune',
        date: '2026-08-15',
        depTime: '08:00 AM',
        arrTime: '11:00 AM',
        seatsLeft: 1,
        price: 650,
        status: 'Upcoming', // 'Upcoming', 'Completed', 'Cancelled'
        timelineStep: 2, // 1: Published, 2: Passengers Joined, 3: Ready, 4: Started, 5: Completed
        passengers: [
            { name: 'Rahul Patel', status: 'Confirmed', initials: 'RP' },
            { name: 'Priya Shah', status: 'Confirmed', initials: 'PS' },
            { name: 'Amit Kumar', status: 'Confirmed', initials: 'AK' }
        ],
        paymentMethods: 'UPI, Google Pay, Cash',
        notes: 'Will stop at Food Mall for 15 mins.'
    },
    {
        id: 'RID2026095',
        driver: 'You',
        vehicle: 'Hyundai Creta',
        reg: 'MH 12 AB 1234',
        from: 'Ahmedabad',
        to: 'Surat',
        date: '2026-07-28',
        depTime: '06:00 PM',
        arrTime: '10:00 PM',
        seatsLeft: 0,
        price: 500,
        status: 'Completed',
        timelineStep: 5,
        passengers: [
            { name: 'Neha Gupta', status: 'Paid', initials: 'NG' },
            { name: 'Vikas Singh', status: 'Paid', initials: 'VS' }
        ],
        paymentMethods: 'UPI, Cash',
        notes: 'Please be on time.'
    },
    {
        id: 'RID2026042',
        driver: 'You',
        vehicle: 'Hyundai Creta',
        reg: 'MH 12 AB 1234',
        from: 'Rajkot',
        to: 'Ahmedabad',
        date: '2026-07-10',
        depTime: '07:00 AM',
        arrTime: '11:00 AM',
        seatsLeft: 4,
        price: 450,
        status: 'Cancelled',
        timelineStep: 1,
        passengers: [],
        paymentMethods: 'UPI, Cash',
        notes: 'Cancelled due to personal emergency.'
    }
];

let activeRideId = null;

document.addEventListener('DOMContentLoaded', () => {
    renderRides();
    
    // Edit form submission
    document.getElementById('editForm').addEventListener('submit', (e) => {
        e.preventDefault();
        // Mock save
        closeModal('editModal');
        alert('Ride updated successfully!');
    });
});

function getStatusBadge(status) {
    if (status === 'Upcoming') return '<span class="status-badge status-upcoming">Upcoming</span>';
    if (status === 'Completed') return '<span class="status-badge status-completed">Completed</span>';
    if (status === 'Cancelled') return '<span class="status-badge status-cancelled">Cancelled</span>';
    return '';
}

function getTimelineHTML(step) {
    const steps = [
        'Ride Published',
        'Passengers Joined',
        'Ready to Depart',
        'Journey Started',
        'Completed'
    ];
    
    let html = '<div class="timeline-tracker">';
    steps.forEach((label, index) => {
        const stepNum = index + 1;
        let className = 'timeline-step';
        if (stepNum < step) className += ' completed';
        else if (stepNum === step) className += ' active';
        
        html += `
            <div class="${className}">
                <div class="timeline-dot"></div>
                <div class="timeline-label">${label}</div>
            </div>
        `;
    });
    html += '</div>';
    return html;
}

function getPassengersHTML(passengers) {
    if (!passengers || passengers.length === 0) {
        return '<p style="color:var(--text-muted); font-size:0.95rem;">No passengers booked yet.</p>';
    }
    
    return passengers.map(p => `
        <div class="passenger-item">
            <div class="passenger-avatar">${p.initials}</div>
            <div class="passenger-info">
                <p>${p.name}</p>
            </div>
            <div class="passenger-status"><i class="fa-solid fa-check"></i> ${p.status}</div>
        </div>
    `).join('');
}

function renderRides() {
    const feed = document.getElementById('ridesFeed');
    const emptyState = document.getElementById('emptyState');
    
    if (dummyRides.length === 0) {
        feed.style.display = 'none';
        emptyState.style.display = 'block';
        return;
    }
    
    let html = '';
    
    dummyRides.forEach(ride => {
        const isUpcoming = ride.status === 'Upcoming';
        
        html += `
            <div class="ride-card">
                <div class="ride-header">
                    <div class="route-text">
                        <div class="route-cities">
                            ${ride.from} <i class="fa-solid fa-arrow-right"></i> ${ride.to}
                        </div>
                        <div class="route-time">
                            <span><i class="fa-regular fa-calendar"></i> ${ride.date}</span>
                            <span><i class="fa-regular fa-clock"></i> ${ride.depTime} - ${ride.arrTime}</span>
                        </div>
                    </div>
                    ${getStatusBadge(ride.status)}
                </div>
                
                <div class="ride-body">
                    <div class="ride-details">
                        <div class="detail-row">
                            <span>Driver</span>
                            <span>${ride.driver}</span>
                        </div>
                        <div class="detail-row">
                            <span>Vehicle</span>
                            <span>${ride.vehicle} (${ride.reg})</span>
                        </div>
                        <div class="detail-row">
                            <span>Price</span>
                            <span>₹${ride.price} per seat</span>
                        </div>
                        <div class="detail-row">
                            <span>Seats Left</span>
                            <span>${ride.seatsLeft}</span>
                        </div>
                        
                        ${isUpcoming ? getTimelineHTML(ride.timelineStep) : ''}
                    </div>
                    
                    <div class="ride-passengers">
                        <h4><i class="fa-solid fa-users"></i> Booked Passengers</h4>
                        ${getPassengersHTML(ride.passengers)}
                    </div>
                </div>
                
                <div class="ride-actions">
                    <button class="btn btn-light" onclick="openViewModal('${ride.id}')"><i class="fa-regular fa-eye"></i> View Details</button>
                    ${isUpcoming ? `<button class="btn btn-light" onclick="openEditModal('${ride.id}')"><i class="fa-solid fa-pen"></i> Edit Ride</button>` : ''}
                    ${isUpcoming ? `<button class="btn btn-danger" onclick="openDeleteModal('${ride.id}')"><i class="fa-solid fa-trash-can"></i> Cancel Ride</button>` : ''}
                    ${!isUpcoming ? `<button class="btn btn-danger" onclick="openDeleteModal('${ride.id}')"><i class="fa-solid fa-trash-can"></i> Delete Record</button>` : ''}
                </div>
            </div>
        `;
    });
    
    feed.innerHTML = html;
}

// Modal Logic
window.openViewModal = function(id) {
    const ride = dummyRides.find(r => r.id === id);
    if (!ride) return;
    
    const content = `
        <div class="detail-row"><span>Ride ID</span><span>${ride.id}</span></div>
        <div class="detail-row"><span>Route</span><span>${ride.from} &rarr; ${ride.to}</span></div>
        <div class="detail-row"><span>Date</span><span>${ride.date}</span></div>
        <div class="detail-row"><span>Time</span><span>${ride.depTime} to ${ride.arrTime}</span></div>
        <div class="detail-row"><span>Vehicle</span><span>${ride.vehicle}</span></div>
        <div class="detail-row"><span>Price</span><span>₹${ride.price} / seat</span></div>
        <div class="detail-row"><span>Payment</span><span>${ride.paymentMethods}</span></div>
        <hr style="border:0; border-top:1px solid #E2E8F0; margin:16px 0;">
        <p style="font-size:0.9rem; color:var(--text-muted);"><strong>Notes:</strong> ${ride.notes}</p>
    `;
    
    document.getElementById('viewModalContent').innerHTML = content;
    document.getElementById('viewModal').classList.add('active');
};

window.openEditModal = function(id) {
    const ride = dummyRides.find(r => r.id === id);
    if (!ride) return;
    
    activeRideId = id;
    document.getElementById('editPrice').value = ride.price;
    document.getElementById('editSeats').value = ride.seatsLeft;
    
    // Parse time roughly
    const timeParts = ride.depTime.split(' ');
    let timeStr = '08:00';
    if(timeParts.length === 2) {
        let [hrs, mins] = timeParts[0].split(':');
        if (timeParts[1] === 'PM' && hrs !== '12') hrs = (parseInt(hrs) + 12).toString();
        if (hrs.length === 1) hrs = '0' + hrs;
        timeStr = `${hrs}:${mins}`;
    }
    document.getElementById('editTime').value = timeStr;
    document.getElementById('editNotes').value = ride.notes;
    
    document.getElementById('editModal').classList.add('active');
};

window.openDeleteModal = function(id) {
    activeRideId = id;
    document.getElementById('deleteModal').classList.add('active');
};

window.confirmDelete = function() {
    closeModal('deleteModal');
    // Mock delete
    alert('Ride record deleted.');
    // In a real app, we would remove it from array and re-render
};

window.closeModal = function(modalId) {
    const modal = document.getElementById(modalId);
    if(modal) {
        modal.classList.add('closing');
        setTimeout(() => {
            modal.classList.remove('active');
            modal.classList.remove('closing');
        }, 300);
    }
};
