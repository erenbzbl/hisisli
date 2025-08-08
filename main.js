/* Holiday Inn Şişli - Optimize Edilmiş JavaScript */

/* =================== UTILITY FUNCTIONS =================== */
const HotelUtils = {
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },

    throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    },

    isInViewport(element, threshold = 0) {
        const rect = element.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        const elementTop = rect.top;
        const elementBottom = rect.bottom;
        
        return (elementTop <= windowHeight - threshold) && (elementBottom >= threshold);
    },

    smoothScrollTo(targetElement, offset = 0) {
        const targetPosition = targetElement.offsetTop - offset;
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    },

    preloadImages(urls) {
        urls.forEach(url => {
            const img = new Image();
            img.src = url;
        });
    },

    createRipple(element, event, className = 'ripple') {
        const rect = element.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        const ripple = document.createElement('span');
        ripple.className = className;
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';

        element.appendChild(ripple);

        setTimeout(() => {
            ripple.remove();
        }, 600);
    },

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `hotel-notification ${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-${this.getNotificationIcon(type)}"></i>
                <span>${message}</span>
                <button class="notification-close">&times;</button>
            </div>
        `;

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.classList.add('show');
        }, 100);

        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.addEventListener('click', () => {
            this.hideNotification(notification);
        });

        setTimeout(() => {
            this.hideNotification(notification);
        }, 5000);
    },

    hideNotification(notification) {
        notification.classList.remove('show');
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    },

    getNotificationIcon(type) {
        const icons = {
            success: 'check-circle',
            warning: 'exclamation-triangle',
            error: 'times-circle',
            info: 'info-circle'
        };
        return icons[type] || 'info-circle';
    }
};

/* =================== MODERN HEADER CLASS =================== */
class ModernHeader {
    constructor() {
        this.init();
    }

    init() {
        this.setupElements();
        this.bindEvents();
        this.setupScrollEffects();
        this.setupMobileMenu();
        this.setupActiveNavigation();
    }

    setupElements() {
        this.navbar = document.getElementById('modernNavbar');
        this.mobileToggle = document.getElementById('mobileToggle');
        this.mobileOverlay = document.getElementById('mobileOverlay');
        this.navLeft = document.getElementById('navLeft');
        this.navLinks = document.querySelectorAll('.nav-link');
        this.body = document.body;
    }

    bindEvents() {
        if (this.mobileToggle) {
            this.mobileToggle.addEventListener('click', (e) => {
                e.stopPropagation();
                this.toggleMobileMenu();
            });
        }

        if (this.mobileOverlay) {
            this.mobileOverlay.addEventListener('click', () => {
                this.closeMobileMenu();
            });
        }

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeMobileMenu();
            }
        });

        this.navLinks.forEach(link => {
            link.addEventListener('click', () => {
                this.closeMobileMenu();
            });
        });

        if (this.navLeft) {
            this.navLeft.addEventListener('click', (e) => {
                e.stopPropagation();
            });
        }

        window.addEventListener('resize', () => {
            if (window.innerWidth > 991) {
                this.closeMobileMenu();
            }
        });
    }

    setupScrollEffects() {
        let ticking = false;

        const updateNavbar = () => {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            
            if (scrollTop > 10) {
                this.navbar?.classList.add('scrolled');
            } else {
                this.navbar?.classList.remove('scrolled');
            }

            ticking = false;
        };

        window.addEventListener('scroll', () => {
            if (!ticking) {
                requestAnimationFrame(updateNavbar);
                ticking = true;
            }
        });
    }

    setupMobileMenu() {
        this.closeMobileMenu();
    }

    toggleMobileMenu() {
        const isActive = this.mobileToggle?.classList.contains('active');
        
        if (isActive) {
            this.closeMobileMenu();
        } else {
            this.openMobileMenu();
        }
    }

    openMobileMenu() {
        this.mobileToggle?.classList.add('active');
        this.navLeft?.classList.add('active');
        this.mobileOverlay?.classList.add('active');
        this.body.style.overflow = 'hidden';
        
        const firstNavLink = this.navLeft?.querySelector('.nav-link');
        firstNavLink?.focus();
    }

    closeMobileMenu() {
        this.mobileToggle?.classList.remove('active');
        this.navLeft?.classList.remove('active');
        this.mobileOverlay?.classList.remove('active');
        this.body.style.overflow = '';
    }

    setupActiveNavigation() {
        const currentPath = window.location.pathname;
        
        this.navLinks.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href');
            
            if (href === currentPath || (currentPath === '/' && href === '/')) {
                link.classList.add('active');
            }
        });
    }
}

/* =================== GALLERY SLIDER CLASS =================== */
class GallerySlider {
    constructor() {
        this.init();
    }

    init() {
        // Sadece gallery slider section varsa çalışsın
        if (!document.querySelector('.gallery-slider-section')) return;
        
        this.setupElements();
        this.loadSwiperJS();
    }

    setupElements() {
        this.gallerySection = document.querySelector('.gallery-slider-section');
        this.thumbnailItems = document.querySelectorAll('.thumbnail-item');
    }

    loadSwiperJS() {
        // Swiper CSS'i yükle
        if (!document.querySelector('link[href*="swiper"]')) {
            const swiperCSS = document.createElement('link');
            swiperCSS.rel = 'stylesheet';
            swiperCSS.href = 'https://cdn.jsdelivr.net/npm/swiper@10/swiper-bundle.min.css';
            document.head.appendChild(swiperCSS);
        }

        // Swiper JS'i yükle
        if (typeof Swiper === 'undefined') {
            const swiperJS = document.createElement('script');
            swiperJS.src = 'https://cdn.jsdelivr.net/npm/swiper@10/swiper-bundle.min.js';
            swiperJS.onload = () => {
                this.initSwiper();
            };
            document.head.appendChild(swiperJS);
        } else {
            this.initSwiper();
        }
    }

    initSwiper() {
        // Swiper'ı başlat
        this.swiper = new Swiper('.gallery-swiper', {
            slidesPerView: 1,
            spaceBetween: 0,
            loop: true,
            autoplay: {
                delay: 5000,
                disableOnInteraction: false,
            },
            pagination: {
                el: '.gallery-pagination',
                clickable: true,
            },
            navigation: {
                nextEl: '.gallery-next',
                prevEl: '.gallery-prev',
            },
            effect: 'fade',
            fadeEffect: {
                crossFade: true
            },
            on: {
                slideChange: () => {
                    this.updateThumbnails();
                }
            }
        });

        this.setupThumbnails();
        console.log('Gallery Slider initialized successfully');
    }

    setupThumbnails() {
        this.thumbnailItems.forEach((item, index) => {
            item.addEventListener('click', () => {
                this.swiper.slideTo(index + 1); // +1 because of loop
                this.setActiveThumbnail(index);
                this.trackSliderInteraction('thumbnail_click', index);
            });
        });
    }

    updateThumbnails() {
        const realIndex = this.swiper?.realIndex || 0;
        this.setActiveThumbnail(realIndex);
    }

    setActiveThumbnail(index) {
        this.thumbnailItems.forEach((item, i) => {
            if (i === index) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });
    }

    trackSliderInteraction(action, slideIndex) {
        console.log(`Gallery Slider: ${action} - Slide ${slideIndex}`);
        
        if (typeof gtag !== 'undefined') {
            gtag('event', 'gallery_slider_interaction', {
                'action': action,
                'slide_index': slideIndex,
                'page_location': window.location.href
            });
        }
    }
}

/* =================== ROOMS PAGE CLASS =================== */
class RoomsPage {
    constructor() {
        this.currentImageIndex = 0;
        this.galleryImages = [];
        this.init();
    }

    init() {
        // Sadece rooms sayfasında çalışsın
        if (!document.querySelector('.rooms-content')) return;
        
        this.setupElements();
        this.bindEvents();
        this.setupLightbox();
        this.setupAnimations();
        this.setupImageLoading();
    }

    setupElements() {
        this.roomCards = document.querySelectorAll('.room-card');
        this.galeriItems = document.querySelectorAll('.galeri-item');
        this.lightboxModal = document.getElementById('lightboxModal');
        this.lightboxImage = document.getElementById('lightboxImage');
        this.lightboxClose = document.getElementById('lightboxClose');
        this.lightboxPrev = document.getElementById('lightboxPrev');
        this.lightboxNext = document.getElementById('lightboxNext');
        
        this.galleryImages = Array.from(this.galeriItems).map(item => item.dataset.image);
    }

    bindEvents() {
        this.roomCards.forEach(card => {
            card.addEventListener('mouseenter', (e) => this.onRoomCardHover(e));
            card.addEventListener('mouseleave', (e) => this.onRoomCardLeave(e));
            card.addEventListener('click', (e) => this.onRoomCardClick(e));
        });

        document.addEventListener('click', (e) => {
            const roomDetailBtn = e.target.closest('.btn-room-detail');
            const roomBookBtn = e.target.closest('.btn-room-book');
            
            if (roomDetailBtn) {
                this.trackRoomInteraction('detail_view', this.getRoomTypeFromButton(roomDetailBtn));
            }
            
            if (roomBookBtn) {
                this.trackRoomInteraction('booking_click', this.getRoomTypeFromButton(roomBookBtn));
            }
        });
    }

    setupLightbox() {
        this.galeriItems.forEach((item, index) => {
            item.addEventListener('click', () => {
                this.currentImageIndex = index;
                this.openLightbox(this.galleryImages[index]);
            });
        });

        if (this.lightboxClose) {
            this.lightboxClose.addEventListener('click', () => {
                this.closeLightbox();
            });
        }

        if (this.lightboxPrev) {
            this.lightboxPrev.addEventListener('click', () => {
                this.previousImage();
            });
        }

        if (this.lightboxNext) {
            this.lightboxNext.addEventListener('click', () => {
                this.nextImage();
            });
        }

        if (this.lightboxModal) {
            this.lightboxModal.addEventListener('click', (e) => {
                if (e.target === this.lightboxModal || e.target.classList.contains('lightbox-backdrop')) {
                    this.closeLightbox();
                }
            });
        }

        document.addEventListener('keydown', (e) => {
            if (this.lightboxModal?.classList.contains('show')) {
                this.handleLightboxKeyboard(e);
            }
        });
    }

    setupAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -10% 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in-up');
                }
            });
        }, observerOptions);

        const animatedElements = document.querySelectorAll(
            '.room-card, .galeri-item, .page-title-wrapper, .section-header'
        );

        animatedElements.forEach(el => {
            observer.observe(el);
        });
    }

    setupImageLoading() {
        const images = document.querySelectorAll('.room-image, .galeri-image');
        
        images.forEach(img => {
            if (img.complete) {
                img.classList.add('loaded');
            } else {
                img.addEventListener('load', () => {
                    img.classList.add('loaded');
                });
                
                img.addEventListener('error', () => {
                    console.warn('Image failed to load:', img.src);
                    img.classList.add('loaded');
                });
            }
        });
    }

    onRoomCardHover(e) {
        const card = e.currentTarget;
        HotelUtils.createRipple(card, e, 'card-ripple');
        card.classList.add('hovered');
        
        const roomType = card.dataset.room;
        this.trackRoomInteraction('hover', roomType);
    }

    onRoomCardLeave(e) {
        const card = e.currentTarget;
        card.classList.remove('hovered');
    }

    onRoomCardClick(e) {
        if (e.target.closest('.room-actions')) {
            return;
        }

        const card = e.currentTarget;
        const roomType = card.dataset.room;
        
        card.style.transform = 'scale(0.98)';
        setTimeout(() => {
            card.style.transform = '';
        }, 150);

        this.trackRoomInteraction('card_click', roomType);
        
        setTimeout(() => {
            window.location.href = `/odalar/${roomType}`;
        }, 200);
    }

    openLightbox(imageSrc) {
        if (this.lightboxImage) {
            this.lightboxImage.src = imageSrc;
        }

        if (this.lightboxModal) {
            this.lightboxModal.classList.add('show');
            document.body.style.overflow = 'hidden';
        }

        this.trackGalleryInteraction('lightbox_open', this.currentImageIndex);
    }

    closeLightbox() {
        if (this.lightboxModal) {
            this.lightboxModal.classList.remove('show');
            document.body.style.overflow = '';
        }
    }

    previousImage() {
        this.currentImageIndex = (this.currentImageIndex - 1 + this.galleryImages.length) % this.galleryImages.length;
        this.updateLightboxImage(this.galleryImages[this.currentImageIndex]);
    }

    nextImage() {
        this.currentImageIndex = (this.currentImageIndex + 1) % this.galleryImages.length;
        this.updateLightboxImage(this.galleryImages[this.currentImageIndex]);
    }

    updateLightboxImage(imageSrc) {
        if (this.lightboxImage) {
            this.lightboxImage.style.opacity = '0';
            setTimeout(() => {
                this.lightboxImage.src = imageSrc;
                this.lightboxImage.style.opacity = '1';
            }, 200);
        }
    }

    handleLightboxKeyboard(e) {
        switch (e.key) {
            case 'Escape':
                this.closeLightbox();
                break;
            case 'ArrowLeft':
                this.previousImage();
                break;
            case 'ArrowRight':
                this.nextImage();
                break;
        }
    }

    getRoomTypeFromButton(button) {
        const roomCard = button.closest('.room-card');
        return roomCard ? roomCard.dataset.room : 'unknown';
    }

    trackRoomInteraction(action, roomType) {
        console.log(`Room interaction: ${action} - ${roomType}`);
        
        if (typeof gtag !== 'undefined') {
            gtag('event', 'room_interaction', {
                'action': action,
                'room_type': roomType,
                'page_location': window.location.href
            });
        }
    }

    trackGalleryInteraction(action, imageIndex) {
        console.log(`Gallery interaction: ${action} - Image ${imageIndex}`);
        
        if (typeof gtag !== 'undefined') {
            gtag('event', 'gallery_interaction', {
                'action': action,
                'image_index': imageIndex,
                'page_location': window.location.href
            });
        }
    }
}

/* =================== ROOM DETAIL PAGE CLASS =================== */
class RoomDetailPage {
    constructor() {
        this.currentImageIndex = 0;
        this.galleryImages = [];
        this.init();
    }

    init() {
        // Sadece room detail sayfasında çalışsın
        if (!document.querySelector('.room-detail-content')) return;
        
        this.setupElements();
        this.bindEvents();
        this.setupGallery();
        this.setupLightbox();
        this.setupBookingForm();
        this.setupAnimations();
    }

    setupElements() {
        this.mainImage = document.querySelector('.main-image');
        this.thumbnails = document.querySelectorAll('.thumbnail-item');
        this.lightboxModal = document.getElementById('lightboxModal');
        this.lightboxImage = document.getElementById('lightboxImage');
        this.lightboxClose = document.getElementById('lightboxClose');
        this.lightboxPrev = document.getElementById('lightboxPrev');
        this.lightboxNext = document.getElementById('lightboxNext');
        this.lightboxTitle = document.getElementById('lightboxTitle');
        this.lightboxDescription = document.getElementById('lightboxDescription');
        
        this.checkinInput = document.getElementById('checkinDate');
        this.checkoutInput = document.getElementById('checkoutDate');
        this.checkAvailabilityBtn = document.querySelector('.btn-check-availability');
        this.shareBtn = document.querySelector('.btn-gallery-share');
        
        // Gallery images data
        this.galleryImages = [
            {
                src: 'https://yonetimapi.ekolaykod.com/api/v1/uploads/load/hisisli/rooms-banner.jpg',
                title: 'Deluxe Room - Ana Görünüm',
                description: 'Modern tasarım ve lüks dokunuşlarla dekore edilmiş ana oda görünümü'
            },
            {
                src: 'https://yonetimapi.ekolaykod.com/api/v1/uploads/load/hisisli/banner-two.png',
                title: 'Deluxe Room - İç Görünüm',
                description: 'Odanın geniş iç mekan tasarımı ve konforlu oturma alanı'
            },
            {
                src: 'https://yonetimapi.ekolaykod.com/api/v1/uploads/load/hisisli/banner-two.png',
                title: 'Deluxe Room - Banyo',
                description: 'Premium malzemelerle tasarlanmış lüks banyo alanı'
            },
            {
                src: 'https://yonetimapi.ekolaykod.com/api/v1/uploads/load/hisisli/banner-two.png',
                title: 'Deluxe Room - Çalışma Alanı',
                description: 'Ergonomik tasarım ile iş seyahatleriniz için ideal çalışma alanı'
            }
        ];
    }

    bindEvents() {
        // Thumbnail clicks
        this.thumbnails.forEach((thumbnail, index) => {
            if (!thumbnail.classList.contains('more-photos')) {
                thumbnail.addEventListener('click', () => {
                    this.currentImageIndex = index;
                    this.updateMainImage();
                });
            }
        });

        // Main image click
        if (this.mainImage) {
            this.mainImage.addEventListener('click', () => {
                this.openLightbox(this.currentImageIndex);
            });
        }

        // Fullscreen button
        const fullscreenBtn = document.querySelector('.btn-gallery-fullscreen');
        if (fullscreenBtn) {
            fullscreenBtn.addEventListener('click', () => {
                this.openLightbox(this.currentImageIndex);
            });
        }

        // Booking form events
        if (this.checkAvailabilityBtn) {
            this.checkAvailabilityBtn.addEventListener('click', () => {
                this.checkAvailability();
            });
        }

        // Share functionality
        if (this.shareBtn) {
            this.shareBtn.addEventListener('click', () => {
                this.shareRoom();
            });
        }

        // Analytics tracking
        document.addEventListener('click', (e) => {
            this.trackInteraction(e);
        });
    }

    setupGallery() {
        // Set default main image
        if (this.mainImage && this.galleryImages.length > 0) {
            this.updateMainImage();
        }
    }

    setupLightbox() {
        if (this.lightboxClose) {
            this.lightboxClose.addEventListener('click', () => {
                this.closeLightbox();
            });
        }

        if (this.lightboxPrev) {
            this.lightboxPrev.addEventListener('click', () => {
                this.previousImage();
            });
        }

        if (this.lightboxNext) {
            this.lightboxNext.addEventListener('click', () => {
                this.nextImage();
            });
        }

        if (this.lightboxModal) {
            this.lightboxModal.addEventListener('click', (e) => {
                if (e.target === this.lightboxModal || e.target.classList.contains('lightbox-backdrop')) {
                    this.closeLightbox();
                }
            });
        }

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (this.lightboxModal?.classList.contains('show')) {
                this.handleLightboxKeyboard(e);
            }
        });
    }

    setupBookingForm() {
        // Set default dates
        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(today.getDate() + 1);
        const dayAfterTomorrow = new Date(today);
        dayAfterTomorrow.setDate(today.getDate() + 2);

        if (this.checkinInput) {
            this.checkinInput.value = tomorrow.toISOString().split('T')[0];
            this.checkinInput.min = today.toISOString().split('T')[0];
            
            this.checkinInput.addEventListener('change', () => {
                this.updateCheckoutMinDate();
            });
        }

        if (this.checkoutInput) {
            this.checkoutInput.value = dayAfterTomorrow.toISOString().split('T')[0];
            this.checkoutInput.min = tomorrow.toISOString().split('T')[0];
        }
    }

    setupAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -10% 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in-up');
                }
            });
        }, observerOptions);

        const animatedElements = document.querySelectorAll(
            '.detail-block, .spec-card, .amenity-category, .service-item, .similar-room-card'
        );

        animatedElements.forEach(el => {
            observer.observe(el);
        });
    }

    updateMainImage() {
        if (this.mainImage && this.galleryImages[this.currentImageIndex]) {
            const imageData = this.galleryImages[this.currentImageIndex];
            this.mainImage.src = imageData.src;
            this.mainImage.alt = imageData.title;
        }
    }

    openLightbox(index) {
        this.currentImageIndex = index;
        if (this.lightboxModal && this.lightboxImage) {
            const imageData = this.galleryImages[index];
            this.lightboxImage.src = imageData.src;
            this.lightboxImage.alt = imageData.title;
            
            if (this.lightboxTitle) {
                this.lightboxTitle.textContent = imageData.title;
            }
            
            if (this.lightboxDescription) {
                this.lightboxDescription.textContent = imageData.description;
            }
            
            this.lightboxModal.classList.add('show');
            document.body.style.overflow = 'hidden';
        }

        this.trackRoomDetailInteraction('lightbox_open', { imageIndex: index });
    }

    closeLightbox() {
        if (this.lightboxModal) {
            this.lightboxModal.classList.remove('show');
            document.body.style.overflow = '';
        }
    }

    previousImage() {
        this.currentImageIndex = (this.currentImageIndex - 1 + this.galleryImages.length) % this.galleryImages.length;
        this.updateLightboxImage();
    }

    nextImage() {
        this.currentImageIndex = (this.currentImageIndex + 1) % this.galleryImages.length;
        this.updateLightboxImage();
    }

    updateLightboxImage() {
        if (this.lightboxImage && this.galleryImages[this.currentImageIndex]) {
            this.lightboxImage.style.opacity = '0';
            
            setTimeout(() => {
                const imageData = this.galleryImages[this.currentImageIndex];
                this.lightboxImage.src = imageData.src;
                this.lightboxImage.alt = imageData.title;
                
                if (this.lightboxTitle) {
                    this.lightboxTitle.textContent = imageData.title;
                }
                
                if (this.lightboxDescription) {
                    this.lightboxDescription.textContent = imageData.description;
                }
                
                this.lightboxImage.style.opacity = '1';
            }, 200);
        }
    }

    handleLightboxKeyboard(e) {
        switch(e.key) {
            case 'Escape':
                this.closeLightbox();
                break;
            case 'ArrowLeft':
                this.previousImage();
                break;
            case 'ArrowRight':
                this.nextImage();
                break;
        }
    }

    updateCheckoutMinDate() {
        if (this.checkinInput && this.checkoutInput) {
            const checkinDate = new Date(this.checkinInput.value);
            const nextDay = new Date(checkinDate);
            nextDay.setDate(checkinDate.getDate() + 1);
            this.checkoutInput.min = nextDay.toISOString().split('T')[0];
            
            if (new Date(this.checkoutInput.value) <= checkinDate) {
                this.checkoutInput.value = nextDay.toISOString().split('T')[0];
            }
        }
    }

    checkAvailability() {
        const checkinDate = this.checkinInput?.value;
        const checkoutDate = this.checkoutInput?.value;
        
        if (!checkinDate || !checkoutDate) {
            HotelUtils.showNotification('Lütfen giriş ve çıkış tarihlerini seçin.', 'warning');
            return;
        }
        
        // Simulate API call
        HotelUtils.showNotification('Müsaitlik kontrol ediliyor...', 'info');
        
        setTimeout(() => {
            HotelUtils.showNotification('Oda müsait! Rezervasyon için devam edebilirsiniz.', 'success');
        }, 1500);
        
        this.trackRoomDetailInteraction('availability_check', {
            checkin: checkinDate,
            checkout: checkoutDate
        });
    }

    shareRoom() {
        if (navigator.share) {
            navigator.share({
                title: 'Deluxe Room - Holiday Inn İstanbul Şişli',
                text: 'Bu lüks odayı inceleyin!',
                url: window.location.href
            }).then(() => {
                this.trackRoomDetailInteraction('share_success', 'native');
            }).catch(() => {
                this.fallbackShare();
            });
        } else {
            this.fallbackShare();
        }
    }

    fallbackShare() {
        const textArea = document.createElement('textarea');
        textArea.value = window.location.href;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        
        HotelUtils.showNotification('Sayfa linki kopyalandı!', 'success');
        this.trackRoomDetailInteraction('share_success', 'clipboard');
    }

    trackInteraction(e) {
        const target = e.target.closest('a, button');
        if (!target) return;

        if (target.classList.contains('btn-book-now') || target.classList.contains('btn-reserve-now')) {
            this.trackRoomDetailInteraction('reservation_click', 'primary_cta');
        } else if (target.classList.contains('btn-check-availability')) {
            this.trackRoomDetailInteraction('availability_check', 'sidebar');
        } else if (target.classList.contains('btn-view-room')) {
            this.trackRoomDetailInteraction('similar_room_click', target.href);
        } else if (target.classList.contains('contact-method')) {
            this.trackRoomDetailInteraction('contact_click', target.href);
        }
    }

    trackRoomDetailInteraction(action, details) {
        console.log('Room Detail Interaction:', action, details);
        
        if (typeof gtag !== 'undefined') {
            gtag('event', 'room_detail_interaction', {
                'action': action,
                'room_type': 'deluxe',
                'details': JSON.stringify(details),
                'page_location': window.location.href
            });
        }
    }
}

/* =================== BACK TO TOP BUTTON =================== */
class BackToTop {
    constructor() {
        this.init();
    }

    init() {
        this.createButton();
        this.bindEvents();
    }

    createButton() {
        // Eğer buton yoksa oluştur
        if (!document.getElementById('backToTop')) {
            const backToTopBtn = document.createElement('button');
            backToTopBtn.id = 'backToTop';
            backToTopBtn.className = 'back-to-top';
            backToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
            backToTopBtn.setAttribute('aria-label', 'Yukarı Çık');
            document.body.appendChild(backToTopBtn);
        }
        
        this.backToTopBtn = document.getElementById('backToTop');
    }

    bindEvents() {
        // Scroll event
        window.addEventListener('scroll', HotelUtils.throttle(() => {
            if (window.pageYOffset > 300) {
                this.backToTopBtn.classList.add('show');
            } else {
                this.backToTopBtn.classList.remove('show');
            }
        }, 100));

        // Click event
        this.backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
}

/* =================== MAIN INITIALIZATION =================== */
document.addEventListener('DOMContentLoaded', () => {
    console.log('Holiday Inn Şişli - JavaScript initialized');
    
    // Her sayfada çalışacak temel bileşenler
    window.modernHeader = new ModernHeader();
    window.backToTop = new BackToTop();
    
    // Sayfa tipine göre ilgili bileşenleri başlat
    if (document.querySelector('.gallery-slider-section')) {
        window.gallerySlider = new GallerySlider();
    }
    
    if (document.querySelector('.rooms-content')) {
        window.roomsPage = new RoomsPage();
    }
    
    if (document.querySelector('.room-detail-content')) {
        window.roomDetailPage = new RoomDetailPage();
    }
    
    // Preload critical images
    HotelUtils.preloadImages([
        'https://yonetimapi.ekolaykod.com/api/v1/uploads/load/hisisli/banner-one.jpg',
        'https://yonetimapi.ekolaykod.com/api/v1/uploads/load/hisisli/footer-bg.png'
    ]);
    
    // Header loaded animation
    setTimeout(() => {
        document.body.classList.add('header-loaded');
    }, 600);

    // Global error handler
    window.addEventListener('error', (e) => {
        console.error('Global error:', e.error);
    });
});

// Smooth scroll for anchor links
document.addEventListener('click', (e) => {
    const target = e.target.closest('a[href^="#"]');
    if (target) {
        const href = target.getAttribute('href');
        if (href !== '#' && href.length > 1) {
            const targetElement = document.querySelector(href);
            if (targetElement) {
                e.preventDefault();
                const navbarHeight = document.querySelector('.modern-navbar')?.offsetHeight || 0;
                HotelUtils.smoothScrollTo(targetElement, navbarHeight);
                
                if (window.modernHeader) {
                    window.modernHeader.closeMobileMenu();
                }
            }
        }
    }
});

// Resize handler
window.addEventListener('resize', HotelUtils.debounce(() => {
    if (window.innerWidth > 991 && window.modernHeader) {
        window.modernHeader.closeMobileMenu();
    }
}, 250));

// Handle page visibility change
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        console.log('Page hidden - pausing animations');
        // Pause any running animations or auto-sliders
        if (window.gallerySlider?.swiper?.autoplay) {
            window.gallerySlider.swiper.autoplay.stop();
        }
    } else {
        console.log('Page visible - resuming animations');
        // Resume animations
        if (window.gallerySlider?.swiper?.autoplay) {
            window.gallerySlider.swiper.autoplay.start();
        }
    }
});

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { 
        ModernHeader, 
        GallerySlider,
        RoomsPage,
        RoomDetailPage,
        BackToTop,
        HotelUtils
    };
}





