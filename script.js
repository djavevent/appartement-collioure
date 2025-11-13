// Attend que le document HTML soit entièrement chargé avant d'exécuter le script
document.addEventListener('DOMContentLoaded', () => {

    const defaultConfig = {
        main_title: "Séjour à Collioure",
        subtitle: "Appartement de charme avec parking",
        description_title: "Appartement de 40 m² pouvant héberger de 02 à 04 personnes",
        phone_number: "06.28.05.08.29",
        email: "javays@gmail.com",
        contact_title: "Réservation ou renseignement",
        gallery_title: "Galerie Photos",
        primary_color: "#3498db",
        secondary_color: "#2980b9",
        background_color: "#ffffff",
        text_color: "#2c3e50",
        accent_color: "#F5F5DC"
    };

    // Gallery data
    const galleryData = [
        { icon: "🏠", title: "Façade de l'appartement", description: "Vue extérieure de notre charmant appartement avec son entrée privée et sa place de parking dédiée." },
        { icon: "🛋️", title: "Salon principal", description: "Grand séjour lumineux avec canapé convertible confortable, parfait pour se détendre après une journée de visite." },
        { icon: "🍳", title: "Cuisine équipée", description: "Cuisine moderne avec lave-vaisselle, micro-ondes, plaque et four gaz, cafetière Tassimo. Tout pour préparer vos repas." },
        { icon: "🛏️", title: "Chambre principale", description: "Chambre avec lit double 140cm, bureau et nombreux rangements pour un séjour confortable." },
        { icon: "🚿", title: "Salle d'eau", description: "Salle d'eau moderne avec douche et toilette, parfaitement aménagée pour votre confort." },
        { icon: "🌿", title: "Terrasse privée", description: "Coin terrasse intime où vous pourrez prendre vos petits déjeuners ou vous relaxer en fin de journée." },
        { icon: "🚗", title: "Place de parking", description: "Parking privé sécurisé inclus dans la location, un vrai plus à Collioure !" },
        { icon: "🏰", title: "Château Royal de Collioure", description: "Le magnifique château royal, emblème de Collioure, à seulement quelques minutes à pied de l'appartement." },
        { icon: "⛵", title: "Port de Collioure", description: "Le port pittoresque avec ses barques catalanes colorées, un des plus beaux de la Méditerranée." },
        { icon: "🏖️", title: "Plage des Boramar", description: "Plage de galets au cœur du village, parfaite pour la baignade avec vue sur le château." },
        { icon: "🎨", title: "Rue du centre historique", description: "Les ruelles colorées du centre-ville qui ont inspiré de nombreux peintres comme Matisse et Derain." },
        { icon: "⛪", title: "Église Notre-Dame-des-Anges", description: "L'église emblématique de Collioure avec son clocher-phare unique au monde, symbole de la ville." },
        { icon: "🍷", title: "Terrasses de restaurants", description: "Les terrasses des restaurants face à la mer où déguster les spécialités locales et les vins de Collioure." },
        { icon: "🌅", title: "Coucher de soleil sur la baie", description: "Vue panoramique sur la baie de Collioure au coucher du soleil, un spectacle inoubliable depuis les hauteurs du village." }
    ];

    let currentImageIndex = 0;
    let startX = 0;
    let startY = 0;

    // Gallery functions
    function openModal(index) {
        currentImageIndex = index;
        updateModalContent();
        document.getElementById('modal-overlay').classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeModal(event) {
        if (event && event.target !== event.currentTarget) return;
        document.getElementById('modal-overlay').classList.remove('active');
        document.body.style.overflow = 'auto';
    }

    function updateModalContent() {
        const data = galleryData[currentImageIndex];
        const modalImage = document.getElementById('modal-image');
        const modalTitle = document.getElementById('modal-title');
        const modalDescription = document.getElementById('modal-description');
        const modalCounter = document.getElementById('modal-counter');
        const prevBtn = document.getElementById('prev-btn');
        const nextBtn = document.getElementById('next-btn');

        // Update content
        modalImage.innerHTML = `
            <div class="modal-counter" id="modal-counter">${currentImageIndex + 1} / ${galleryData.length}</div>
            <button class="modal-close" onclick="closeModal()" aria-label="Fermer">✕</button>
            <button class="modal-nav prev" id="prev-btn" onclick="previousImage()" aria-label="Image précédente">‹</button>
            <button class="modal-nav next" id="next-btn" onclick="nextImage()" aria-label="Image suivante">›</button>
            <div class="swipe-indicator">Glissez ou cliquez pour naviguer</div>
            ${data.icon}
        `;
        
        modalTitle.textContent = data.title;
        modalDescription.textContent = data.description;

        // Update navigation buttons
        const newPrevBtn = document.getElementById('prev-btn');
        const newNextBtn = document.getElementById('next-btn');
        newPrevBtn.disabled = currentImageIndex === 0;
        newNextBtn.disabled = currentImageIndex === galleryData.length - 1;
    }

    function nextImage() {
        if (currentImageIndex < galleryData.length - 1) {
            currentImageIndex++;
            updateModalContent();
        }
    }

    function previousImage() {
        if (currentImageIndex > 0) {
            currentImageIndex--;
            updateModalContent();
        }
    }

    // Touch/swipe support
    function handleTouchStart(event) {
        startX = event.touches[0].clientX;
        startY = event.touches[0].clientY;
    }

    function handleTouchEnd(event) {
        if (!startX || !startY) return;

        const endX = event.changedTouches[0].clientX;
        const endY = event.changedTouches[0].clientY;
        const diffX = startX - endX;
        const diffY = startY - endY;

        // Only trigger swipe if horizontal movement is greater than vertical
        if (Math.abs(diffX) > Math.abs(diffY)) {
            if (Math.abs(diffX) > 50) { // Minimum swipe distance
                if (diffX > 0) {
                    nextImage(); // Swipe left = next image
                } else {
                    previousImage(); // Swipe right = previous image
                }
            }
        }

        startX = 0;
        startY = 0;
    }

    // Keyboard navigation
    function handleKeyDown(event) {
        if (!document.getElementById('modal-overlay').classList.contains('active')) return;
        
        switch(event.key) {
            case 'ArrowLeft':
                previousImage();
                break;
            case 'ArrowRight':
                nextImage();
                break;
            case 'Escape':
                closeModal();
                break;
        }
    }

    // Add event listeners for modal
    document.addEventListener('keydown', handleKeyDown);
    const modalImageEl = document.getElementById('modal-image');
    if (modalImageEl) {
        modalImageEl.addEventListener('touchstart', handleTouchStart, { passive: true });
        modalImageEl.addEventListener('touchend', handleTouchEnd, { passive: true });
    }

    // Mobile contact button function
    function scrollToContact() {
        const contactSection = document.querySelector('.contact-section');
        contactSection.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
    }

    // Page navigation function
    function showPage(pageId, clickedButton) {
        // Hide all pages
        const pages = document.querySelectorAll('.page');
        pages.forEach(page => page.classList.remove('active'));
        
        // Hide all nav buttons active state
        const navButtons = document.querySelectorAll('.nav-button');
        navButtons.forEach(btn => btn.classList.remove('active'));
        
        // Show selected page
        document.getElementById(pageId + '-page').classList.add('active');
        
        // Activate corresponding nav button (l'élément 'this' passé depuis l'HTML)
        if (clickedButton) {
            clickedButton.classList.add('active');
        }
    }

    async function onConfigChange(config) {
        const mainTitle = config.main_title || defaultConfig.main_title;
        const subtitle = config.subtitle || defaultConfig.subtitle;
        const descriptionTitle = config.description_title || defaultConfig.description_title;
        const phoneNumber = config.phone_number || defaultConfig.phone_number;
        const email = config.email || defaultConfig.email;
        const contactTitle = config.contact_title || defaultConfig.contact_title;
        const galleryTitle = config.gallery_title || defaultConfig.gallery_title;
        
        const primaryColor = config.primary_color || defaultConfig.primary_color;
        const secondaryColor = config.secondary_color || defaultConfig.secondary_color;
        const backgroundColor = config.background_color || defaultConfig.background_color;
        const textColor = config.text_color || defaultConfig.text_color;
        const accentColor = config.accent_color || defaultConfig.accent_color;

        // Update text content
        document.getElementById('main-title').textContent = mainTitle;
        document.getElementById('subtitle').textContent = subtitle;
        document.getElementById('description-title').textContent = descriptionTitle;
        document.getElementById('phone-number').textContent = phoneNumber;
        document.getElementById('phone-number').href = `tel:${phoneNumber.replace(/\./g, '')}`;
        document.getElementById('email').textContent = email;
        document.getElementById('email').href = `mailto:${email}`;
        document.getElementById('contact-title').textContent = contactTitle;
        document.getElementById('gallery-title').textContent = galleryTitle;

        // Update colors
        document.body.style.backgroundColor = '#f8f9fa';
        document.querySelector('.container').style.backgroundColor = backgroundColor;
        document.querySelector('.container').style.color = textColor;
        
        const header = document.querySelector('.header');
        header.style.background = `linear-gradient(135deg, ${primaryColor} 0%, ${secondaryColor} 100%)`;
        
        const contactSection = document.querySelector('.contact-section');
        contactSection.style.backgroundColor = '#34495e';
        
        const featureIcons = document.querySelectorAll('.feature-icon');
        featureIcons.forEach(icon => {
            icon.style.backgroundColor = primaryColor;
        });
        
        const featureTitles = document.querySelectorAll('.feature-title');
        featureTitles.forEach(title => {
            title.style.color = textColor;
        });
        
        const descriptionTitleEl = document.querySelector('.description-title');
        descriptionTitleEl.style.color = textColor;
        
        const locationTitleEl = document.querySelector('.location-title');
        locationTitleEl.style.color = textColor;
        
        const descriptionSection = document.querySelector('.description-section');
        descriptionSection.style.backgroundColor = accentColor;
        descriptionSection.style.borderLeftColor = primaryColor;
        
        const locationInfo = document.querySelector('.location-info');
        locationInfo.style.backgroundColor = '#e8f4fd';
        locationInfo.style.borderColor = '#bde0ff';
        
        const featureCards = document.querySelectorAll('.feature-card');
        featureCards.forEach(card => {
            card.style.borderTopColor = primaryColor;
        });

        const navButtons = document.querySelectorAll('.nav-button.active');
        navButtons.forEach(btn => {
            btn.style.borderBottomColor = primaryColor;
        });
    }

    function mapToCapabilities(config) {
        return {
            recolorables: [
                {
                    get: () => config.primary_color || defaultConfig.primary_color,
                    set: (value) => {
                        config.primary_color = value;
                        window.elementSdk.setConfig({ primary_color: value });
                    }
                },
                {
                    get: () => config.secondary_color || defaultConfig.secondary_color,
                    set: (value) => {
                        config.secondary_color = value;
                        window.elementSdk.setConfig({ secondary_color: value });
                    }
                },
                {
                    get: () => config.background_color || defaultConfig.background_color,
                    set: (value) => {
                        config.background_color = value;
                        window.elementSdk.setConfig({ background_color: value });
                    }
                },
                {
                    get: () => config.text_color || defaultConfig.text_color,
                    set: (value) => {
                        config.text_color = value;
                        window.elementSdk.setConfig({ text_color: value });
                    }
                },
                {
                    get: () => config.accent_color || defaultConfig.accent_color,
                    set: (value) => {
                        config.accent_color = value;
                        window.elementSdk.setConfig({ accent_color: value });
                    }
                }
            ],
            borderables: [],
            fontEditable: {
                get: () => config.font_family || 'Segoe UI',
                set: (value) => {
                    config.font_family = value;
                    document.body.style.fontFamily = `${value}, 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif`;
                    window.elementSdk.setConfig({ font_family: value });
                }
            },
            fontSizeable: {
                get: () => config.font_size || 16,
                set: (value) => {
                    config.font_size = value;
                    document.body.style.fontSize = `${value}px`;
                    window.elementSdk.setConfig({ font_size: value });
                }
            }
        };
    }

    function mapToEditPanelValues(config) {
        return new Map([
            ["main_title", config.main_title || defaultConfig.main_title],
            ["subtitle", config.subtitle || defaultConfig.subtitle],
            ["description_title", config.description_title || defaultConfig.description_title],
            ["phone_number", config.phone_number || defaultConfig.phone_number],
            ["email", config.email || defaultConfig.email],
            ["contact_title", config.contact_title || defaultConfig.contact_title],
            ["gallery_title", config.gallery_title || defaultConfig.gallery_title]
        ]);
    }

    // Initialize the Element SDK
    if (window.elementSdk) {
        window.elementSdk.init({
            defaultConfig,
            onConfigChange,
            mapToCapabilities,
            mapToEditPanelValues
        });
    }

    // --- Rendre les fonctions accessibles globalement pour les 'onclick' ---
    window.showPage = showPage;
    window.openModal = openModal;
    window.closeModal = closeModal;
    window.previousImage = previousImage;
    window.nextImage = nextImage;
    window.scrollToContact = scrollToContact;

}); // Fin de l'événement DOMContentLoaded