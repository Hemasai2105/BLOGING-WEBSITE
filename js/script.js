// Sample artwork data - Indian Devotional Theme with Customization
const artworks = [
    {
        id: 1,
        title: "Lord Krishna Pencil Sketch",
        description: "A detailed pencil sketch of Lord Krishna playing with flowers. Customizable with your favorite pose or background.",
        price: "Starting from ₹500",
        medium: "Pencil on A4 Paper",
        dimensions: "A4 Sheet (Customizable)",
        image: "images/little krishna.jpg",
        customizable: true
    },
    {
        id: 2,
        title: "Goddess Durga Pencil Art",
        description: "Beautiful pencil sketch of Goddess Durga. Can be customized with specific weapons or mount preference.",
        price: "Starting from ₹600",
        medium: "Pencil on A4 Paper",
        dimensions: "A4 Sheet (Customizable)",
        image: "images/drugama.jpg",
        customizable: true
    },
    {
        id: 3,
        title: "Lord Venkateswara Swamy Sketch",
        description: "Devotional pencil portrait. Customize with different jewelry styles or background themes.",
        price: "Starting from ₹550",
        medium: "Pencil on A4 Paper",
        dimensions: "A4 Sheet (Customizable)",
        image: "images/venkateswara swamy.jpg",
        customizable: true
    },
    {
        id: 4,
        title: "venkateswara Painting on Wood",
        description: "Colorful painting of Lord Krishna on wooden surface. Choose your preferred colors and style.",
        price: "Starting from ₹400",
        medium: "Acrylic on Wood",
        dimensions: "8x10 inches (Customizable)",
        image: "images/wood art.jpg",
        customizable: true
    },
    {
        id: 5,
        title: " Resin Art",
        description: "Cute resin art pieces Customization also available.",
        price: "Starting from ₹300",
        medium: "Resin Art",
        dimensions: "6x6 inches (Customizable)",
        image: "images/littile krishna.jpg",
        customizable: true
    },
    {
        id: 6,
        title: "Custom Devotional Frame",
        description: "Fully customizable devotional frame with your chosen deity, colors, and design elements.",
        price: "Starting from ₹650",
        medium: "Mixed Media Frame",
        dimensions: "Custom Sizes Available",
        image: "images/venkateswara swamy.jpg",
        customizable: true
    },
    {
        id: 7,
        title: "Radha Krishna Pencil Duet",
        description: "Romantic sketch of Radha and Krishna. Can be customized with different background scenes.",
        price: "Starting from ₹750",
        medium: "Pencil on A4 Paper",
        dimensions: "A4 Sheet (Customizable)",
        image: "images/radha krishna.jpg",
        customizable: true
    },
    {
        id: 8,
        title: " Wood Painting",
        description: "Vibrant painting of Lords on wood. Choose colors and modak arrangements.",
        price: "Starting from ₹400",
        medium: "Acrylic on Wood",
        dimensions: "8x10 inches (Customizable)",
        image: "images/wood art.jpg",
        customizable: true
    }
];

// DOM Elements
const gallery = document.querySelector('.gallery');
const modal = document.getElementById('artworkModal');
const modalImage = document.getElementById('modalImage');
const modalTitle = document.getElementById('modalTitle');
const modalDescription = document.getElementById('modalDescription');
const modalPrice = document.getElementById('modalPrice');
const modalMedium = document.getElementById('modalMedium');
const modalDimensions = document.getElementById('modalDimensions');
const closeModal = document.querySelector('.close-modal');
const buyButton = document.getElementById('buyButton');
const mobileMenu = document.querySelector('.mobile-menu');
const navLinks = document.querySelector('.nav-links');
const contactForm = document.getElementById('contactForm');

// Populate gallery with artworks
function renderGallery() {
    gallery.innerHTML = '';
    artworks.forEach(artwork => {
        const artworkElement = document.createElement('div');
        artworkElement.className = 'artwork';
        
        // Add customizable badge
        const customBadge = artwork.customizable ? '<span class="custom-badge">Customizable</span>' : '';
        
        artworkElement.innerHTML = `
            <div class="artwork-image-container">
                <img src="${artwork.image}" alt="${artwork.title}" class="artwork-img">
                ${customBadge}
            </div>
            <div class="artwork-info">
                <h3>${artwork.title}</h3>
                <p>${artwork.description.substring(0, 100)}...</p>
                <div class="price">${artwork.price}</div>
                <button class="btn view-artwork" data-id="${artwork.id}">View Details & Customize</button>
            </div>
        `;
        gallery.appendChild(artworkElement);
    });

    // Add event listeners to view buttons
    document.querySelectorAll('.view-artwork').forEach(button => {
        button.addEventListener('click', function() {
            const artworkId = parseInt(this.getAttribute('data-id'));
            openArtworkModal(artworkId);
        });
    });
}

// Open artwork modal
function openArtworkModal(id) {
    const artwork = artworks.find(item => item.id === id);
    if (artwork) {
        modalImage.src = artwork.image;
        modalImage.alt = artwork.title;
        modalTitle.textContent = artwork.title;
        modalDescription.textContent = artwork.description;
        modalPrice.textContent = artwork.price;
        modalMedium.textContent = artwork.medium;
        modalDimensions.textContent = artwork.dimensions;
        
        // Update buy button for customizable items
        if (artwork.customizable) {
            buyButton.textContent = `Customize & Order - ${artwork.price}`;
            buyButton.onclick = function() {
                alert(`Great choice! "${artwork.title}" can be customized.\n\nWe'll contact you to discuss:\n• Your specific requirements\n• Color preferences\n• Size variations\n• Delivery timeline\n\nPlease check your email for customization options!`);
                modal.style.display = 'none';
            };
        } else {
            buyButton.textContent = `Purchase - ${artwork.price}`;
            buyButton.onclick = function() {
                alert(`Thank you for your interest in "${artwork.title}"! We'll contact you shortly to complete your purchase.`);
                modal.style.display = 'none';
            };
        }
        
        modal.style.display = 'block';
    }
}

// Close modal
closeModal.addEventListener('click', function() {
    modal.style.display = 'none';
});

// Close modal when clicking outside
window.addEventListener('click', function(event) {
    if (event.target === modal) {
        modal.style.display = 'none';
    }
});

// Mobile menu toggle
mobileMenu.addEventListener('click', function() {
    navLinks.classList.toggle('active');
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
            
            // Close mobile menu if open
            navLinks.classList.remove('active');
        }
    });
});

// Contact form submission
contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Thank you for your message! I will get back to you soon to discuss customization options.');
    contactForm.reset();
});

// Initialize gallery on page load
document.addEventListener('DOMContentLoaded', renderGallery);
// Add this after your existing DOM elements
const fullImageModal = document.getElementById('fullImageModal');
const fullImage = document.getElementById('fullImage');
const closeFullImage = document.querySelector('.close-full-image');

// Add this function to open full image
function openFullImage(imageSrc, altText) {
    fullImage.src = imageSrc;
    fullImage.alt = altText;
    fullImageModal.style.display = 'block';
}

// Close full image modal
closeFullImage.addEventListener('click', function() {
    fullImageModal.style.display = 'none';
});

// Close full image when clicking outside
window.addEventListener('click', function(event) {
    if (event.target === fullImageModal) {
        fullImageModal.style.display = 'none';
    }
});

// Update the renderGallery function to add click event to images
function renderGallery() {
    gallery.innerHTML = '';
    artworks.forEach(artwork => {
        const artworkElement = document.createElement('div');
        artworkElement.className = 'artwork';
        
        const customBadge = artwork.customizable ? '<span class="custom-badge">Customizable</span>' : '';
        
        artworkElement.innerHTML = `
            <div class="artwork-image-container">
                <img src="${artwork.image}" alt="${artwork.title}" class="artwork-img clickable-image">
                ${customBadge}
            </div>
            <div class="artwork-info">
                <h3>${artwork.title}</h3>
                <p>${artwork.description.substring(0, 100)}...</p>
                <div class="price">${artwork.price}</div>
                <button class="btn view-artwork" data-id="${artwork.id}">View Details & Customize</button>
            </div>
        `;
        gallery.appendChild(artworkElement);
    });

    // Add event listeners to view buttons
    document.querySelectorAll('.view-artwork').forEach(button => {
        button.addEventListener('click', function() {
            const artworkId = parseInt(this.getAttribute('data-id'));
            openArtworkModal(artworkId);
        });
    });

    // Add event listeners to images for full view
    document.querySelectorAll('.clickable-image').forEach(image => {
        image.addEventListener('click', function() {
            openFullImage(this.src, this.alt);
        });
    });
}

// Also add click event to modal image
function openArtworkModal(id) {
    const artwork = artworks.find(item => item.id === id);
    if (artwork) {
        modalImage.src = artwork.image;
        modalImage.alt = artwork.title;
        modalTitle.textContent = artwork.title;
        modalDescription.textContent = artwork.description;
        modalPrice.textContent = artwork.price;
        modalMedium.textContent = artwork.medium;
        modalDimensions.textContent = artwork.dimensions;
        
        // Make modal image clickable too
        modalImage.classList.add('clickable-image');
        modalImage.onclick = function() {
            openFullImage(artwork.image, artwork.title);
        };
        
        // Update buy button for customizable items
        if (artwork.customizable) {
            buyButton.textContent = `Customize & Order - ${artwork.price}`;
            buyButton.onclick = function() {
                alert(`Great choice! "${artwork.title}" can be customized.\n\nWe'll contact you to discuss:\n• Your specific requirements\n• Color preferences\n• Size variations\n• Delivery timeline\n\nPlease check your email for customization options!`);
                modal.style.display = 'none';
            };
        } else {
            buyButton.textContent = `Purchase - ${artwork.price}`;
            buyButton.onclick = function() {
                alert(`Thank you for your interest in "${artwork.title}"! We'll contact you shortly to complete your purchase.`);
                modal.style.display = 'none';
            };
        }
        
        modal.style.display = 'block';
    }
}
// Download image function
function downloadImage() {
    const imageSrc = fullImage.src;
    const link = document.createElement('a');
    link.href = imageSrc;
    link.download = 'artwork-' + Date.now() + '.jpg';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// Share image function
function shareImage() {
    if (navigator.share) {
        navigator.share({
            title: fullImage.alt,
            text: 'Check out this beautiful artwork!',
            url: fullImage.src,
        })
        .then(() => console.log('Successful share'))
        .catch((error) => console.log('Error sharing:', error));
    } else {
        // Fallback: copy to clipboard or show message
        alert('Share this image by right-clicking and copying the image URL.');
    }
}

// Add keyboard support for full image modal
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        if (fullImageModal.style.display === 'block') {
            fullImageModal.style.display = 'none';
        }
    }
});