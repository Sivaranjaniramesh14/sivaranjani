const destinations = [
    { id: 1, name: "Maldives", price: "$5000", desc: "Private overwater villas", pageId: "maldives-page" },
    { id: 2, name: "Swiss Alps", price: "$4200", desc: "Luxury ski chalets", pageId: "swiss-alps-page" },
    { id: 3, name: "Bali", price: "$3800", desc: "5-star beach resorts", pageId: "bali-page" }
];

let currentBooking = null;
let bookings = [];

function showSection(sectionName) {
    // Ella page ahyum hide pannu
    document.getElementById('home').style.display = 'none';
    document.getElementById('bookings').style.display = 'none';
    document.getElementById('payment').style.display = 'none';
    document.getElementById('maldives-page').style.display = 'none';
    document.getElementById('swiss-alps-page').style.display = 'none';
    document.getElementById('bali-page').style.display = 'none';
    
    document.getElementById(sectionName).style.display = 'block';
}

function loadDestinations() {
    const list = document.getElementById('destination-list');
    list.innerHTML = '';
    destinations.forEach(dest => {
        list.innerHTML += `
            <div class="card">
                <h3>${dest.name}</h3>
                <p>${dest.desc}</p>
                <p><strong>Price: ${dest.price}</strong></p>
                <button onclick="viewDestination(${dest.id})">View Details</button>
            </div>
        `;
    });
}

function viewDestination(id) {
    const dest = destinations.find(d => d.id === id);
    showSection(dest.pageId);
}

function goToPayment(id) {
    const dest = destinations.find(d => d.id === id);
    currentBooking = dest;
    
    document.getElementById('payment-details').innerHTML = `
        <h4>${dest.name}</h4>
        <p>${dest.desc}</p>
        <div class="price">${dest.price}</div>
    `;
    showSection('payment');
}

function processPayment() {
    if (!currentBooking) return;
    
    bookings.push(currentBooking);
    alert(`Payment Successful! 🎉\nYour booking for ${currentBooking.name} is confirmed.`);
    
    const bookingList = document.getElementById('booking-list');
    bookingList.innerHTML = '';
    bookings.forEach(b => {
        bookingList.innerHTML += `
            <div class="card">
                <h3>Booked: ${b.name}</h3>
                <p>${b.desc}</p>
                <p><strong>Total: ${b.price}</strong></p>
            </div>
        `;
    });
    
    currentBooking = null;
    showSection('bookings');
}

loadDestinations();