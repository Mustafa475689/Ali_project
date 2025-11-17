// Sample Events Data
const events = [
  {
    id: 1,
    title: "Full Stack Web Development Bootcamp",
    date: "2025-11-25",
    time: "10:00 AM",
    location: "ZU Auditorium",
    category: "Workshop",
    image: "assets/event1.jpg",
    description: "Learn HTML, CSS, JS, Node.js in 3 days!"
  },
  {
    id: 2,
    title: "AI & Future of Tech",
    date: "2025-12-05",
    time: "02:00 PM",
    location: "Main Hall",
    category: "Seminar",
    image: "assets/event2.jpg",
    description: "Expert talk on AI, ML, and career paths."
  },
  {
    id: 3,
    title: "Annual Sports Fest 2025",
    date: "2025-12-15",
    time: "09:00 AM",
    location: "Sports Ground",
    category: "Sports",
    image: "assets/event3.jpg",
    description: "Cricket, Football, Badminton & more!"
  }
];

// Load Events
function loadEvents(filtered = events) {
  const container = document.getElementById('eventsContainer');
  container.innerHTML = '<div class="col-12 text-center"><div class="spinner"></div></div>';

  setTimeout(() => {
    container.innerHTML = '';
    if (filtered.length === 0) {
      container.innerHTML = '<div class="col-12 text-center text-muted">No events found.</div>';
      return;
    }

    filtered.forEach(event => {
      const card = `
        <div class="col animate__animated animate__fadeInUp">
          <div class="card event-card h-100">
            <img src="${event.image}" class="card-img-top" alt="${event.title}">
            <div class="card-body d-flex flex-column">
              <h5 class="card-title">${event.title}</h5>
              <p class="card-text text-muted small">
                <strong>Date:</strong> ${event.date} | ${event.time}<br>
                <strong>Location:</strong> ${event.location}<br>
                <strong>Category:</strong> <span class="badge bg-primary">${event.category}</span>
              </p>
              <p class="card-text flex-grow-1">${event.description}</p>
              <a href="event-details.html?id=${event.id}" class="btn btn-register mt-auto">View & Register</a>
            </div>
          </div>
        </div>
      `;
      container.innerHTML += card;
    });
  }, 600);
}

// Filter Events
function filterEvents() {
  const search = document.getElementById('searchInput').value.toLowerCase();
  const category = document.getElementById('categoryFilter').value;

  const filtered = events.filter(e => {
    const matchesSearch = e.title.toLowerCase().includes(search) || e.description.toLowerCase().includes(search);
    const matchesCategory = category === '' || e.category === category;
    return matchesSearch && matchesCategory;
  });

  loadEvents(filtered);
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  loadEvents();
  
  // Live Search
  document.getElementById('searchInput').addEventListener('input', filterEvents);
});