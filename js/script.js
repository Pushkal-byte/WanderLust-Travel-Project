document.addEventListener('DOMContentLoaded', () => {
  // Mobile Menu Toggle
  const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
  const navLinks = document.querySelector('.nav-links');

  if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener('click', () => {
      navLinks.classList.toggle('active');
      const icon = mobileMenuBtn.querySelector('i');
      
      if (navLinks.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
      } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
      }
    });
  }

  // Set active nav link based on current page URL
  const path = window.location.pathname;
  const page = path.split('/').pop();
  const currentPage = page === '' ? 'index.html' : page;
  const navItems = document.querySelectorAll('.nav-links a');
  
  navItems.forEach(item => {
    const href = item.getAttribute('href');
    if (href === currentPage) {
      item.classList.add('active');
    } else {
      item.classList.remove('active');
    }
  });

  // Smooth scrolling for anchor links starting with #
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        window.scrollTo({
          top: targetElement.offsetTop - 80, // Adjust for fixed header
          behavior: 'smooth'
        });
        
        // Close mobile menu if open
        if (navLinks.classList.contains('active')) {
          navLinks.classList.remove('active');
          const icon = mobileMenuBtn.querySelector('i');
          icon.classList.remove('fa-times');
          icon.classList.add('fa-bars');
        }
      }
    });
  });

  // Contact Form Validation
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      let isValid = true;
      const name = document.getElementById('name');
      const email = document.getElementById('email');
      const message = document.getElementById('message');
      const formSuccess = document.getElementById('formSuccess');
      
      // Reset errors
      document.querySelectorAll('.form-group').forEach(group => group.classList.remove('error'));
      if (formSuccess) formSuccess.style.display = 'none';
      
      // Validate Name
      if (name.value.trim() === '') {
        document.getElementById('nameGroup').classList.add('error');
        isValid = false;
      }
      
      // Validate Email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email.value.trim())) {
        document.getElementById('emailGroup').classList.add('error');
        isValid = false;
      }
      
      // Validate Message
      if (message.value.trim() === '') {
        document.getElementById('messageGroup').classList.add('error');
        isValid = false;
      }
      
      if (isValid) {
        // Show success message
        if (formSuccess) formSuccess.style.display = 'block';
        contactForm.reset();
        
        // Hide success message after 5 seconds
        setTimeout(() => {
          if (formSuccess) formSuccess.style.display = 'none';
        }, 5000);
      }
    });
  }

  // Destinations Filter and Search Logic
  const searchInput = document.getElementById('searchInput');
  const categoryFilter = document.getElementById('categoryFilter');
  const destCards = document.querySelectorAll('.dest-card');

  function filterDestinations() {
    if (!searchInput || !categoryFilter) return;
    
    const searchTerm = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value;

    destCards.forEach(card => {
      const name = card.getAttribute('data-name').toLowerCase();
      const category = card.getAttribute('data-category');
      
      const matchesSearch = name.includes(searchTerm);
      const matchesCategory = selectedCategory === 'All' || category === selectedCategory;

      if (matchesSearch && matchesCategory) {
        card.style.display = 'flex'; // Card uses flexbox layout
      } else {
        card.style.display = 'none';
      }
    });
  }

  if (searchInput) {
    searchInput.addEventListener('input', filterDestinations);
  }
  if (categoryFilter) {
    categoryFilter.addEventListener('change', filterDestinations);
  }

  // Interactive Map Logic (Leaflet.js)
  const mapContainer = document.getElementById('destinationsMap');
  if (mapContainer) {
    // Initialize map centered on a global view
    const map = L.map('destinationsMap').setView([20, 0], 2);

    // Map Layers
    const standardLayer = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    });

    const satelliteLayer = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
      attribution: 'Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community'
    });

    // Default to standard layer
    standardLayer.addTo(map);

    // Add Layer Control
    const baseMaps = {
      "Standard": standardLayer,
      "Satellite": satelliteLayer
    };
    L.control.layers(baseMaps).addTo(map);

    // Define custom marker icon matching the theme
    const customIcon = L.divIcon({
      className: 'custom-map-marker',
      html: '<i class="fa-solid fa-location-dot" style="color: #e74c3c; font-size: 2rem; filter: drop-shadow(0 2px 2px rgba(0,0,0,0.5));"></i>',
      iconSize: [30, 42],
      iconAnchor: [15, 42],
      popupAnchor: [0, -40]
    });

    // Destination Data
    const mapLocations = [
      { name: "Paris, France", desc: "Experience the city of love, fashion, and the iconic Eiffel Tower.", coords: [48.8566, 2.3522] },
      { name: "Bali, Indonesia", desc: "Discover spiritual temples, lush rice terraces, and beautiful tropical beaches.", coords: [-8.4095, 115.1889] },
      { name: "Swiss Alps, Switzerland", desc: "Breathtaking views of snow-capped mountains.", coords: [46.8182, 8.2275] },
      { name: "Dubai, UAE", desc: "Ultra-modern architecture, luxury shopping, and lively nightlife.", coords: [25.2048, 55.2708] },
      { name: "Maldives", desc: "The perfect tropical getaway with crystal clear waters.", coords: [3.2028, 73.2207] }
    ];

    // Add markers to the map
    mapLocations.forEach(loc => {
      L.marker(loc.coords, { icon: customIcon })
        .addTo(map)
        .bindPopup(`<strong>${loc.name}</strong><br>${loc.desc}`);
    });
  }

  // Gallery Lightbox Logic
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const galleryImgs = document.querySelectorAll('.gallery-img');
  const closeBtn = document.querySelector('.lightbox-close');
  const prevBtn = document.querySelector('.lightbox-prev');
  const nextBtn = document.querySelector('.lightbox-next');

  let currentImageIndex = 0;
  const imageSources = Array.from(galleryImgs).map(img => img.src);

  if (lightbox) {
    // Open Lightbox
    galleryImgs.forEach((img, index) => {
      img.addEventListener('click', () => {
        currentImageIndex = index;
        lightboxImg.src = imageSources[currentImageIndex];
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent scrolling
      });
    });

    // Close Lightbox
    closeBtn.addEventListener('click', () => {
      lightbox.classList.remove('active');
      document.body.style.overflow = 'auto';
    });

    // Close on background click
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) {
        lightbox.classList.remove('active');
        document.body.style.overflow = 'auto';
      }
    });

    // Navigate Lightbox
    function showPrevImage() {
      currentImageIndex = (currentImageIndex - 1 + imageSources.length) % imageSources.length;
      lightboxImg.src = imageSources[currentImageIndex];
    }

    function showNextImage() {
      currentImageIndex = (currentImageIndex + 1) % imageSources.length;
      lightboxImg.src = imageSources[currentImageIndex];
    }

    prevBtn.addEventListener('click', showPrevImage);
    nextBtn.addEventListener('click', showNextImage);

    // Keyboard Navigation
    document.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('active')) return;
      if (e.key === 'Escape') {
        lightbox.classList.remove('active');
        document.body.style.overflow = 'auto';
      }
      if (e.key === 'ArrowLeft') showPrevImage();
      if (e.key === 'ArrowRight') showNextImage();
    });
  }

});
