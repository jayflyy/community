// Detroit Black Business Hub - Main JavaScript
// Core functionality for community platform

class DetroitBusinessHub {
    constructor() {
        this.businesses = [];
        this.messages = [];
        this.marketplaceListings = [];
        this.currentUser = null;
        this.init();
    }

    init() {
        this.loadData();
        this.initializeAnimations();
        this.bindEvents();
        this.startRealTimeUpdates();
    }

    // Data Management
    loadData() {
        // Sample business data based on research
        this.businesses = [
            {
                id: 1,
                name: "Good Cakes and Bakes",
                category: "Restaurant",
                address: "19363 Livernois Ave, Detroit, MI 48221",
                phone: "(313) 468-9915",
                rating: 4.8,
                image: "resources/business-1.jpg",
                description: "Quality, wholesome, and organic baked goods in a positive, creative environment",
                services: ["Bakery", "Catering", "Custom Cakes"],
                subscriptionTier: "premium",
                isOpen: true,
                coordinates: { lat: 42.3847, lng: -83.0899 }
            },
            {
                id: 2,
                name: "Think Technologies",
                category: "Technology",
                address: "Detroit, MI",
                phone: "(313) 555-0123",
                rating: 4.9,
                image: "resources/business-2.jpg",
                description: "Bridging Detroit's digital divide through AI-powered learning solutions",
                services: ["Software Development", "Digital Training", "AI Solutions"],
                subscriptionTier: "enterprise",
                isOpen: true,
                coordinates: { lat: 42.3314, lng: -83.0458 }
            },
            {
                id: 3,
                name: "Detroit is the New Black",
                category: "Retail",
                address: "1426 Woodward Ave, Detroit, MI 48226",
                phone: "(313) 818-3498",
                rating: 4.7,
                image: "resources/business-3.jpg",
                description: "Fashion and retail celebrating Detroit culture and Black excellence",
                services: ["Clothing", "Accessories", "Local Art"],
                subscriptionTier: "standard",
                isOpen: true,
                coordinates: { lat: 42.3347, lng: -83.0498 }
            },
            {
                id: 4,
                name: "Sticky Spoons Jam",
                category: "Food Production",
                address: "Southwest Michigan",
                phone: "(269) 555-0145",
                rating: 4.6,
                image: "resources/business-1.jpg",
                description: "Michigan fruit-forward jams collaborating with local family farms",
                services: ["Artisan Jams", "Wholesale", "Farm Partnerships"],
                subscriptionTier: "basic",
                isOpen: true,
                coordinates: { lat: 42.3601, lng: -86.2739 }
            },
            {
                id: 5,
                name: "Austin Logistics",
                category: "Services",
                address: "Detroit, MI",
                phone: "(313) 555-0187",
                rating: 4.8,
                image: "resources/business-2.jpg",
                description: "Government contracting and logistics services across multiple states",
                services: ["Logistics", "Government Contracts", "Consulting"],
                subscriptionTier: "enterprise",
                isOpen: true,
                coordinates: { lat: 42.3314, lng: -83.0458 }
            },
            {
                id: 6,
                name: "Dunamis Clean Energy",
                category: "Technology",
                address: "Detroit, MI",
                phone: "(313) 555-0192",
                rating: 4.9,
                image: "resources/business-3.jpg",
                description: "Clean energy solutions creating cost savings for manufacturing and healthcare",
                services: ["Energy Solutions", "EV Charging", "Industrial Cleaning"],
                subscriptionTier: "premium",
                isOpen: true,
                coordinates: { lat: 42.3314, lng: -83.0458 }
            }
        ];

        // Sample marketplace listings
        this.marketplaceListings = [
            {
                id: 1,
                title: "Commercial Kitchen Equipment - Available for Trade",
                category: "Equipment",
                description: "Professional grade mixers and ovens available for barter. Looking for marketing services or fresh produce suppliers.",
                image: "resources/marketplace-1.jpg",
                businessId: 1,
                type: "trade",
                value: "$5,000",
                contact: "April Anderson",
                expires: "2024-12-31"
            },
            {
                id: 2,
                title: "Seeking: Web Development Services",
                category: "Professional Services",
                description: "Looking for website redesign in exchange for catering services or business consulting. Open to negotiation.",
                image: "resources/marketplace-2.jpg",
                businessId: 3,
                type: "request",
                value: "$2,000",
                contact: "Owner",
                expires: "2024-12-15"
            },
            {
                id: 3,
                title: "Office Furniture - Must Go",
                category: "Equipment",
                description: "Desks, chairs, and filing cabinets from office upgrade. Will trade for tech equipment or business services.",
                image: "resources/marketplace-1.jpg",
                businessId: 2,
                type: "trade",
                value: "$3,500",
                contact: "De'Lon Dixon",
                expires: "2024-12-20"
            }
        ];

        // Sample messages for demonstration
        this.messages = [
            {
                id: 1,
                sender: "Good Cakes and Bakes",
                recipient: "You",
                content: "Thank you for your interest in our catering services! We'd love to discuss your event.",
                timestamp: new Date(Date.now() - 3600000),
                isRead: false,
                businessId: 1
            },
            {
                id: 2,
                sender: "You",
                recipient: "Think Technologies",
                content: "I'm interested in your digital training programs for my team. Can we schedule a consultation?",
                timestamp: new Date(Date.now() - 7200000),
                isRead: true,
                businessId: 2
            }
        ];

        // Motivational quotes for rotation
        this.quotes = [
            { text: "Success is not just about what you accomplish, but what you inspire others to do.", author: "Community Leader" },
            { text: "We rise by lifting others. When one Black business succeeds, we all succeed.", author: "Detroit Entrepreneur" },
            { text: "Economic empowerment starts with supporting our own and building together.", author: "Local Business Owner" },
            { text: "Every dollar spent with a Black-owned business is an investment in our community's future.", author: "Community Advocate" },
            { text: "From the ashes of disinvestment, we build enterprises that honor our ancestors' dreams.", author: "Detroit Developer" },
            { text: "Our businesses are more than transactions—they're testaments to Black resilience.", author: "Legacy Business Owner" }
        ];
    }

    // Animation Initialization
    initializeAnimations() {
        // Initialize scroll-triggered animations
        this.initScrollAnimations();
        
        // Initialize typewriter effect for quotes
        this.initTypewriter();
        
        // Initialize carousel animations
        this.initCarousels();
        
        // Initialize counter animations
        this.initCounters();
    }

    initScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                }
            });
        }, observerOptions);

        // Observe all animatable elements
        document.querySelectorAll('.animate-on-scroll').forEach(el => {
            observer.observe(el);
        });
    }

    initTypewriter() {
        if (typeof Typed !== 'undefined' && document.getElementById('hero-text')) {
            new Typed('#hero-text', {
                strings: [
                    'Building Community Through Black Excellence',
                    'Connecting Detroit\'s Finest Entrepreneurs',
                    'Where Culture Meets Commerce'
                ],
                typeSpeed: 50,
                backSpeed: 30,
                backDelay: 2000,
                loop: true,
                showCursor: true,
                cursorChar: '|'
            });
        }
    }

    initCarousels() {
        // Initialize Splide carousels
        if (typeof Splide !== 'undefined') {
            // Featured businesses carousel
            if (document.querySelector('.featured-carousel')) {
                new Splide('.featured-carousel', {
                    type: 'loop',
                    perPage: 3,
                    perMove: 1,
                    gap: '2rem',
                    autoplay: true,
                    interval: 4000,
                    pauseOnHover: true,
                    breakpoints: {
                        768: { perPage: 1 },
                        1024: { perPage: 2 }
                    }
                }).mount();
            }

            // Success stories carousel
            if (document.querySelector('.success-carousel')) {
                new Splide('.success-carousel', {
                    type: 'fade',
                    autoplay: true,
                    interval: 5000,
                    pauseOnHover: true
                }).mount();
            }
        }
    }

    initCounters() {
        const counters = document.querySelectorAll('.counter');
        counters.forEach(counter => {
            const target = parseInt(counter.dataset.target);
            const duration = 2000;
            const increment = target / (duration / 16);
            let current = 0;

            const updateCounter = () => {
                current += increment;
                if (current < target) {
                    counter.textContent = Math.floor(current).toLocaleString();
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = target.toLocaleString();
                }
            };

            // Start animation when element is visible
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        updateCounter();
                        observer.unobserve(entry.target);
                    }
                });
            });

            observer.observe(counter);
        });
    }

    // Event Binding
    bindEvents() {
        // Navigation
        this.bindNavigation();
        
        // Search functionality
        this.bindSearch();
        
        // Business interactions
        this.bindBusinessInteractions();
        
        // Messaging
        this.bindMessaging();
        
        // Marketplace
        this.bindMarketplace();
        
        // Modal interactions
        this.bindModals();
    }

    bindNavigation() {
        // Mobile menu toggle
        const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
        const mobileMenu = document.querySelector('.mobile-menu');

        if (mobileMenuBtn && mobileMenu) {
            mobileMenuBtn.addEventListener('click', () => {
                mobileMenu.classList.toggle('active');
            });
        }

        // Smooth scrolling for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(anchor.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            });
        });
    }

    bindSearch() {
        const searchInput = document.querySelector('.search-input');
        const searchResults = document.querySelector('.search-results');

        if (searchInput) {
            let searchTimeout;
            searchInput.addEventListener('input', (e) => {
                clearTimeout(searchTimeout);
                searchTimeout = setTimeout(() => {
                    this.performSearch(e.target.value, searchResults);
                }, 300);
            });
        }
    }

    performSearch(query, resultsContainer) {
        if (!query || !resultsContainer) return;

        const filteredBusinesses = this.businesses.filter(business => 
            business.name.toLowerCase().includes(query.toLowerCase()) ||
            business.category.toLowerCase().includes(query.toLowerCase()) ||
            business.description.toLowerCase().includes(query.toLowerCase())
        );

        this.displaySearchResults(filteredBusinesses, resultsContainer);
    }

    displaySearchResults(businesses, container) {
        container.innerHTML = businesses.map(business => `
            <div class="search-result-card" data-business-id="${business.id}">
                <img src="${business.image}" alt="${business.name}" class="result-image">
                <div class="result-info">
                    <h4>${business.name}</h4>
                    <p class="category">${business.category}</p>
                    <p class="description">${business.description}</p>
                    <div class="result-actions">
                        <button class="btn-primary contact-btn" data-business-id="${business.id}">
                            Contact Now
                        </button>
                        <button class="btn-secondary view-btn" data-business-id="${business.id}">
                            View Details
                        </button>
                    </div>
                </div>
            </div>
        `).join('');

        container.style.display = businesses.length > 0 ? 'block' : 'none';
    }

    bindBusinessInteractions() {
        // Business card hover effects
        document.addEventListener('mouseenter', (e) => {
            if (e.target.closest('.business-card')) {
                const card = e.target.closest('.business-card');
                card.classList.add('hovered');
            }
        }, true);

        document.addEventListener('mouseleave', (e) => {
            if (e.target.closest('.business-card')) {
                const card = e.target.closest('.business-card');
                card.classList.remove('hovered');
            }
        }, true);

        // Contact buttons
        document.addEventListener('click', (e) => {
            if (e.target.matches('.contact-btn')) {
                const businessId = e.target.dataset.businessId;
                this.openMessaging(businessId);
            }
            
            if (e.target.matches('.view-btn')) {
                const businessId = e.target.dataset.businessId;
                this.viewBusinessDetails(businessId);
            }
        });
    }

    bindMessaging() {
        // Message sending
        const messageForm = document.querySelector('.message-form');
        if (messageForm) {
            messageForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.sendMessage(new FormData(messageForm));
            });
        }

        // Message search
        const messageSearch = document.querySelector('.message-search');
        if (messageSearch) {
            messageSearch.addEventListener('input', (e) => {
                this.searchMessages(e.target.value);
            });
        }
    }

    bindMarketplace() {
        // Marketplace filters
        const categoryFilters = document.querySelectorAll('.marketplace-filter');
        categoryFilters.forEach(filter => {
            filter.addEventListener('click', (e) => {
                e.preventDefault();
                this.filterMarketplace(e.target.dataset.category);
            });
        });

        // New listing form
        const listingForm = document.querySelector('.listing-form');
        if (listingForm) {
            listingForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.createListing(new FormData(listingForm));
            });
        }
    }

    bindModals() {
        // Modal close buttons
        document.addEventListener('click', (e) => {
            if (e.target.matches('.modal-close') || e.target.matches('.modal-overlay')) {
                this.closeModal();
            }
        });

        // Escape key to close modals
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeModal();
            }
        });
    }

    // Business Management
    viewBusinessDetails(businessId) {
        const business = this.businesses.find(b => b.id == businessId);
        if (!business) return;

        const modal = this.createModal('business-details-modal');
        modal.innerHTML = `
            <div class="modal-content">
                <button class="modal-close">&times;</button>
                <div class="business-details">
                    <img src="${business.image}" alt="${business.name}" class="detail-image">
                    <div class="detail-info">
                        <h2>${business.name}</h2>
                        <div class="rating">★ ${business.rating}</div>
                        <p class="category">${business.category}</p>
                        <p class="description">${business.description}</p>
                        <div class="services">
                            <h4>Services:</h4>
                            <ul>
                                ${business.services.map(service => `<li>${service}</li>`).join('')}
                            </ul>
                        </div>
                        <div class="contact-info">
                            <p><strong>Address:</strong> ${business.address}</p>
                            <p><strong>Phone:</strong> ${business.phone}</p>
                        </div>
                        <div class="detail-actions">
                            <button class="btn-primary" onclick="app.openMessaging(${business.id})">
                                Send Message
                            </button>
                            <button class="btn-secondary" onclick="app.callBusiness('${business.phone}')">
                                Call Now
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;

        this.showModal(modal);
    }

    openMessaging(businessId) {
        const business = this.businesses.find(b => b.id == businessId);
        if (!business) return;

        // Navigate to messaging page or open messaging modal
        if (document.querySelector('.messaging-interface')) {
            this.loadConversation(businessId);
        } else {
            window.location.href = `messaging.html?business=${businessId}`;
        }
    }

    callBusiness(phone) {
        window.location.href = `tel:${phone}`;
    }

    // Messaging System
    sendMessage(formData) {
        const message = {
            id: Date.now(),
            sender: "You",
            recipient: formData.get('recipient'),
            content: formData.get('message'),
            timestamp: new Date(),
            isRead: false,
            businessId: formData.get('businessId')
        };

        this.messages.push(message);
        this.displayMessage(message);
        this.updateMessageCount();

        // Simulate response after delay
        setTimeout(() => {
            this.simulateResponse(message);
        }, 2000);
    }

    simulateResponse(originalMessage) {
        const responses = [
            "Thank you for reaching out! We'll get back to you soon.",
            "We appreciate your interest. Let us know how we can help!",
            "Your message has been received. One of our team members will contact you shortly.",
            "Thanks for connecting! We're excited to work with you."
        ];

        const response = {
            id: Date.now() + 1,
            sender: originalMessage.recipient,
            recipient: "You",
            content: responses[Math.floor(Math.random() * responses.length)],
            timestamp: new Date(),
            isRead: false,
            businessId: originalMessage.businessId
        };

        this.messages.push(response);
        this.displayMessage(response);
        this.updateMessageCount();
    }

    displayMessage(message) {
        const messageContainer = document.querySelector('.message-container');
        if (!messageContainer) return;

        const messageElement = document.createElement('div');
        messageElement.className = `message ${message.sender === 'You' ? 'sent' : 'received'}`;
        messageElement.innerHTML = `
            <div class="message-content">
                <div class="message-text">${message.content}</div>
                <div class="message-time">${this.formatTime(message.timestamp)}</div>
            </div>
        `;

        messageContainer.appendChild(messageElement);
        messageContainer.scrollTop = messageContainer.scrollHeight;
    }

    updateMessageCount() {
        const unreadCount = this.messages.filter(m => !m.isRead).length;
        const badge = document.querySelector('.message-badge');
        if (badge) {
            badge.textContent = unreadCount;
            badge.style.display = unreadCount > 0 ? 'block' : 'none';
        }
    }

    // Marketplace Management
    createListing(formData) {
        const listing = {
            id: Date.now(),
            title: formData.get('title'),
            category: formData.get('category'),
            description: formData.get('description'),
            image: formData.get('image') || 'resources/marketplace-1.jpg',
            businessId: formData.get('businessId'),
            type: formData.get('type'),
            value: formData.get('value'),
            contact: formData.get('contact'),
            expires: formData.get('expires')
        };

        this.marketplaceListings.push(listing);
        this.displayMarketplaceListing(listing);
        this.showNotification('Listing created successfully!');
    }

    displayMarketplaceListing(listing) {
        const container = document.querySelector('.marketplace-listings');
        if (!container) return;

        const listingElement = document.createElement('div');
        listingElement.className = 'marketplace-card';
        listingElement.innerHTML = `
            <img src="${listing.image}" alt="${listing.title}" class="listing-image">
            <div class="listing-info">
                <h4>${listing.title}</h4>
                <span class="listing-type ${listing.type}">${listing.type}</span>
                <p class="listing-description">${listing.description}</p>
                <div class="listing-meta">
                    <span class="listing-value">Value: ${listing.value}</span>
                    <span class="listing-expires">Expires: ${listing.expires}</span>
                </div>
                <div class="listing-actions">
                    <button class="btn-primary contact-listing-btn" data-listing-id="${listing.id}">
                        Contact
                    </button>
                    <button class="btn-secondary save-listing-btn" data-listing-id="${listing.id}">
                        Save
                    </button>
                </div>
            </div>
        `;

        container.prepend(listingElement);
    }

    filterMarketplace(category) {
        const listings = document.querySelectorAll('.marketplace-card');
        listings.forEach(listing => {
            const listingCategory = listing.dataset.category;
            if (category === 'all' || listingCategory === category) {
                listing.style.display = 'block';
            } else {
                listing.style.display = 'none';
            }
        });

        // Update active filter
        document.querySelectorAll('.marketplace-filter').forEach(filter => {
            filter.classList.remove('active');
        });
        document.querySelector(`[data-category="${category}"]`).classList.add('active');
    }

    // Modal Management
    createModal(className) {
        const modal = document.createElement('div');
        modal.className = `modal ${className}`;
        modal.innerHTML = '<div class="modal-overlay"></div>';
        document.body.appendChild(modal);
        return modal;
    }

    showModal(modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    closeModal() {
        const activeModal = document.querySelector('.modal.active');
        if (activeModal) {
            activeModal.classList.remove('active');
            document.body.style.overflow = '';
            setTimeout(() => {
                activeModal.remove();
            }, 300);
        }
    }

    // Utility Functions
    formatTime(timestamp) {
        const now = new Date();
        const diff = now - timestamp;
        const minutes = Math.floor(diff / 60000);
        const hours = Math.floor(diff / 3600000);
        const days = Math.floor(diff / 86400000);

        if (minutes < 1) return 'Just now';
        if (minutes < 60) return `${minutes}m ago`;
        if (hours < 24) return `${hours}h ago`;
        return `${days}d ago`;
    }

    showNotification(message, type = 'success') {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        document.body.appendChild(notification);

        setTimeout(() => {
            notification.classList.add('show');
        }, 100);

        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 3000);
    }

    // Real-time Updates
    startRealTimeUpdates() {
        // Simulate real-time updates every 30 seconds
        setInterval(() => {
            this.updateOnlineStatus();
            this.updateBusinessStats();
        }, 30000);
    }

    updateOnlineStatus() {
        // Simulate random businesses going online/offline
        this.businesses.forEach(business => {
            if (Math.random() < 0.1) { // 10% chance to change status
                business.isOpen = !business.isOpen;
                this.updateBusinessCard(business);
            }
        });
    }

    updateBusinessStats() {
        // Simulate changing statistics
        const stats = {
            totalBusinesses: this.businesses.length,
            activeUsers: Math.floor(Math.random() * 500) + 1200,
            monthlyRevenue: Math.floor(Math.random() * 50000) + 250000,
            jobsCreated: Math.floor(Math.random() * 100) + 850
        };

        this.updateStatCounters(stats);
    }

    updateStatCounters(stats) {
        Object.keys(stats).forEach(key => {
            const element = document.querySelector(`[data-stat="${key}"]`);
            if (element) {
                element.textContent = stats[key].toLocaleString();
            }
        });
    }

    updateBusinessCard(business) {
        const card = document.querySelector(`[data-business-id="${business.id}"]`);
        if (card) {
            const statusIndicator = card.querySelector('.status-indicator');
            if (statusIndicator) {
                statusIndicator.className = `status-indicator ${business.isOpen ? 'open' : 'closed'}`;
                statusIndicator.textContent = business.isOpen ? 'Open Now' : 'Closed';
            }
        }
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.app = new DetroitBusinessHub();
});

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = DetroitBusinessHub;
}