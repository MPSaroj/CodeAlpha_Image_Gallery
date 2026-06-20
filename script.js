/* ============================================
   MODERN IMAGE GALLERY - JAVASCRIPT
   ============================================ */

// ============================================
// GALLERY DATA MANAGEMENT
// ============================================

class GalleryManager {
    constructor() {
        this.allImages = [];
        this.filteredImages = [];
        this.currentIndex = 0;
        this.itemsPerLoad = 12;
        this.displayedItems = 0;
        this.isDarkMode = this.getSavedTheme() === 'dark';
        this.currentZoom = 1;
        this.isSlideshow = false;
        this.slideshowInterval = null;
        this.favorites = this.loadFavorites();
        this.uploadedImages = this.loadUploadedImages();
        this.init();
    }

    // Initialize the gallery
    init() {
        this.loadSampleImages();
        this.setupEventListeners();
        this.applyTheme();
        this.render();
    }

    // Load sample images with diverse categories
    loadSampleImages() {
        this.allImages = [
            {
                id: 1,
                title: 'Mountain Peak',
                category: 'nature',
                url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=500&fit=crop',
                date: '2024-01-15',
                width: 500,
                height: 500
            },
            {
                id: 2,
                title: 'Forest Path',
                category: 'nature',
                url: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=500&h=500&fit=crop',
                date: '2024-01-18',
                width: 500,
                height: 500
            },
            {
                id: 3,
                title: 'Ocean Waves',
                category: 'nature',
                url: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=500&h=500&fit=crop',
                date: '2024-01-20',
                width: 500,
                height: 500
            },
            {
                id: 4,
                title: 'Wildlife Elephant',
                category: 'animals',
                url: 'https://images.unsplash.com/photo-1564349004505-a1a9e46a27a9?w=500&h=500&fit=crop',
                date: '2024-01-22',
                width: 500,
                height: 500
            },
            {
                id: 5,
                title: 'Digital Tech',
                category: 'technology',
                url: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=500&fit=crop',
                date: '2024-01-25',
                width: 500,
                height: 500
            },
            {
                id: 6,
                title: 'Beach Sunset',
                category: 'travel',
                url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=500&h=500&fit=crop',
                date: '2024-01-28',
                width: 500,
                height: 500
            },
            {
                id: 7,
                title: 'Delicious Food',
                category: 'food',
                url: 'https://images.unsplash.com/photo-1495195134817-aeb325be63d1?w=500&h=500&fit=crop',
                date: '2024-02-01',
                width: 500,
                height: 500
            },
            {
                id: 8,
                title: 'Modern Building',
                category: 'architecture',
                url: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=500&h=500&fit=crop',
                date: '2024-02-05',
                width: 500,
                height: 500
            },
            {
                id: 9,
                title: 'Lion Face',
                category: 'animals',
                url: 'https://images.unsplash.com/photo-1614027164847-1b28cfe1df60?w=500&h=500&fit=crop',
                date: '2024-02-08',
                width: 500,
                height: 500
            },
            {
                id: 10,
                title: 'Sunset Colors',
                category: 'nature',
                url: 'https://images.unsplash.com/photo-1495567720989-cebdbdd97913?w=500&h=500&fit=crop',
                date: '2024-02-10',
                width: 500,
                height: 500
            },
            {
                id: 11,
                title: 'Laptop Work',
                category: 'technology',
                url: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=500&fit=crop',
                date: '2024-02-12',
                width: 500,
                height: 500
            },
            {
                id: 12,
                title: 'City Lights',
                category: 'travel',
                url: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=500&h=500&fit=crop',
                date: '2024-02-15',
                width: 500,
                height: 500
            },
            {
                id: 13,
                title: 'Pasta Dish',
                category: 'food',
                url: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=500&h=500&fit=crop',
                date: '2024-02-18',
                width: 500,
                height: 500
            },
            {
                id: 14,
                title: 'Bridge Design',
                category: 'architecture',
                url: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=500&h=500&fit=crop',
                date: '2024-02-20',
                width: 500,
                height: 500
            },
            {
                id: 15,
                title: 'Butterfly Beauty',
                category: 'animals',
                url: 'https://images.unsplash.com/photo-1526336024174-c27a64e71e54?w=500&h=500&fit=crop',
                date: '2024-02-22',
                width: 500,
                height: 500
            },
        ];

        // Add uploaded images
        this.allImages = [...this.allImages, ...this.uploadedImages];
        this.filteredImages = [...this.allImages];
    }

    // Setup event listeners
    setupEventListeners() {
        // Search
        document.getElementById('searchInput').addEventListener('input', (e) => this.search(e.target.value));

        // Filter
        document.getElementById('categoryFilter').addEventListener('change', (e) => this.filterByCategory(e.target.value));

        // Sort
        document.getElementById('sortBy').addEventListener('change', (e) => this.sort(e.target.value));

        // Theme toggle
        document.getElementById('themeToggle').addEventListener('click', () => this.toggleTheme());

        // Slideshow
        document.getElementById('slideshowToggle').addEventListener('click', () => this.toggleSlideshow());

        // Upload
        document.getElementById('uploadBtn').addEventListener('click', () => this.toggleUploadSection());
        document.getElementById('cancelUpload').addEventListener('click', () => this.toggleUploadSection());

        // Favorites
        document.getElementById('favoritesBtn').addEventListener('click', () => this.showFavorites());
        document.getElementById('footerFavoritesLink').addEventListener('click', (e) => {
            e.preventDefault();
            this.showFavorites();
        });

        // Load more
        document.getElementById('loadMoreBtn').addEventListener('click', () => this.loadMore());

        // Scroll to top
        window.addEventListener('scroll', () => this.updateScrollTopButton());
        document.getElementById('scrollTopBtn').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

        // Upload area
        this.setupUploadArea();

        // Lightbox
        document.getElementById('closeLightbox').addEventListener('click', () => this.closeLightbox());
        document.getElementById('prevBtn').addEventListener('click', () => this.prevImage());
        document.getElementById('nextBtn').addEventListener('click', () => this.nextImage());
        document.getElementById('zoomInBtn').addEventListener('click', () => this.zoomIn());
        document.getElementById('zoomOutBtn').addEventListener('click', () => this.zoomOut());
        document.getElementById('resetZoomBtn').addEventListener('click', () => this.resetZoom());
        document.getElementById('downloadBtn').addEventListener('click', () => this.downloadImage());
        document.getElementById('shareBtn').addEventListener('click', () => this.shareImage());
        document.getElementById('favoriteLightboxBtn').addEventListener('click', () => this.toggleFavoriteLightbox());

        // Keyboard navigation
        document.addEventListener('keydown', (e) => this.handleKeyboard(e));

        // Lightbox click outside
        document.getElementById('lightbox').addEventListener('click', (e) => {
            if (e.target.id === 'lightbox') this.closeLightbox();
        });
    }

    // ============================================
    // SEARCH & FILTER FUNCTIONALITY
    // ============================================

    search(query) {
        this.currentIndex = 0;
        this.displayedItems = 0;
        const searchTerm = query.toLowerCase();
        this.filteredImages = this.allImages.filter(img =>
            img.title.toLowerCase().includes(searchTerm)
        );
        this.render();
    }

    filterByCategory(category) {
        this.currentIndex = 0;
        this.displayedItems = 0;
        if (category === 'all') {
            this.filteredImages = [...this.allImages];
        } else {
            this.filteredImages = this.allImages.filter(img => img.category === category);
        }
        this.render();
    }

    sort(sortType) {
        switch(sortType) {
            case 'newest':
                this.filteredImages.sort((a, b) => new Date(b.date) - new Date(a.date));
                break;
            case 'oldest':
                this.filteredImages.sort((a, b) => new Date(a.date) - new Date(b.date));
                break;
            case 'a-z':
                this.filteredImages.sort((a, b) => a.title.localeCompare(b.title));
                break;
            case 'z-a':
                this.filteredImages.sort((a, b) => b.title.localeCompare(a.title));
                break;
        }
        this.currentIndex = 0;
        this.displayedItems = 0;
        this.render();
    }

    // ============================================
    // RENDER GALLERY
    // ============================================

    render() {
        const gallery = document.getElementById('galleryGrid');
        
        // Show loading spinner
        this.showLoadingSpinner(true);

        // Calculate items to display
        const endIndex = Math.min(this.displayedItems + this.itemsPerLoad, this.filteredImages.length);

        // If first load, clear gallery
        if (this.displayedItems === 0) {
            gallery.innerHTML = '';
        }

        // Add items
        for (let i = this.displayedItems; i < endIndex; i++) {
            const item = this.filteredImages[i];
            const card = this.createGalleryCard(item);
            gallery.appendChild(card);
        }

        this.displayedItems = endIndex;

        // Hide loading spinner
        this.showLoadingSpinner(false);

        // Show/hide load more button
        this.updateLoadMoreButton();

        // Setup lazy loading
        this.setupLazyLoading();
    }

    createGalleryCard(image) {
        const card = document.createElement('div');
        card.className = 'gallery-item';
        card.innerHTML = `
            <img src="${image.url}" alt="${image.title}" class="gallery-item-image" loading="lazy">
            <div class="gallery-item-overlay">
                <span class="overlay-icon">👁️</span>
            </div>
            <div class="gallery-item-info">
                <div>
                    <h3 class="gallery-item-title">${image.title}</h3>
                    <p class="gallery-item-category">${this.capitalizeCategory(image.category)}</p>
                </div>
                <div class="gallery-item-footer">
                    <span class="favorite-icon ${this.isFavorite(image.id) ? 'active' : ''}" data-id="${image.id}">
                        ${this.isFavorite(image.id) ? '❤️' : '🤍'}
                    </span>
                    <span class="image-date">${new Date(image.date).toLocaleDateString()}</span>
                </div>
            </div>
        `;

        // Click to open lightbox
        card.addEventListener('click', () => this.openLightbox(image.id));

        // Favorite button
        card.querySelector('.favorite-icon').addEventListener('click', (e) => {
            e.stopPropagation();
            this.toggleFavorite(image.id);
            this.updateFavoriteIcon(e.target, image.id);
        });

        return card;
    }

    capitalizeCategory(category) {
        return category.charAt(0).toUpperCase() + category.slice(1);
    }

    updateLoadMoreButton() {
        const btn = document.getElementById('loadMoreBtn');
        if (this.displayedItems >= this.filteredImages.length) {
            btn.classList.add('hidden');
        } else {
            btn.classList.remove('hidden');
        }
    }

    loadMore() {
        this.render();
    }

    showLoadingSpinner(show) {
        const spinner = document.getElementById('loadingSpinner');
        if (show) {
            spinner.classList.remove('hidden');
        } else {
            spinner.classList.add('hidden');
        }
    }

    // ============================================
    // LIGHTBOX FUNCTIONALITY
    // ============================================

    openLightbox(imageId) {
        const image = this.allImages.find(img => img.id === imageId);
        if (!image) return;

        this.currentIndex = this.filteredImages.findIndex(img => img.id === imageId);
        this.updateLightboxContent(image);
        document.getElementById('lightbox').classList.remove('hidden');
        document.body.classList.add('no-scroll');
    }

    closeLightbox() {
        document.getElementById('lightbox').classList.add('hidden');
        document.body.classList.remove('no-scroll');
        this.resetZoom();
        this.isSlideshow = false;
        if (this.slideshowInterval) clearInterval(this.slideshowInterval);
        document.getElementById('slideshowToggle').textContent = '▶️ Slideshow';
    }

    updateLightboxContent(image) {
        document.getElementById('lightboxTitle').textContent = image.title;
        document.getElementById('lightboxImage').src = image.url;
        document.getElementById('lightboxCategory').textContent = this.capitalizeCategory(image.category);
        document.getElementById('lightboxDate').textContent = new Date(image.date).toLocaleDateString();

        const favBtn = document.getElementById('favoriteLightboxBtn');
        if (this.isFavorite(image.id)) {
            favBtn.classList.add('active');
            favBtn.textContent = '❤️ Favorited';
        } else {
            favBtn.classList.remove('active');
            favBtn.textContent = '❤️ Favorite';
        }

        this.currentZoom = 1;
        document.getElementById('lightboxImage').style.transform = 'scale(1)';
    }

    nextImage() {
        if (this.currentIndex < this.filteredImages.length - 1) {
            this.currentIndex++;
        } else {
            this.currentIndex = 0;
        }
        this.updateLightboxContent(this.filteredImages[this.currentIndex]);
    }

    prevImage() {
        if (this.currentIndex > 0) {
            this.currentIndex--;
        } else {
            this.currentIndex = this.filteredImages.length - 1;
        }
        this.updateLightboxContent(this.filteredImages[this.currentIndex]);
    }

    // ============================================
    // ZOOM FUNCTIONALITY
    // ============================================

    zoomIn() {
        this.currentZoom = Math.min(this.currentZoom + 0.2, 3);
        this.applyZoom();
    }

    zoomOut() {
        this.currentZoom = Math.max(this.currentZoom - 0.2, 1);
        this.applyZoom();
    }

    resetZoom() {
        this.currentZoom = 1;
        this.applyZoom();
    }

    applyZoom() {
        document.getElementById('lightboxImage').style.transform = `scale(${this.currentZoom})`;
    }

    // ============================================
    // FAVORITE FUNCTIONALITY
    // ============================================

    toggleFavorite(imageId) {
        const index = this.favorites.indexOf(imageId);
        if (index > -1) {
            this.favorites.splice(index, 1);
        } else {
            this.favorites.push(imageId);
        }
        this.saveFavorites();
    }

    isFavorite(imageId) {
        return this.favorites.includes(imageId);
    }

    toggleFavoriteLightbox() {
        const image = this.filteredImages[this.currentIndex];
        this.toggleFavorite(image.id);
        this.updateLightboxContent(image);
    }

    updateFavoriteIcon(element, imageId) {
        if (this.isFavorite(imageId)) {
            element.textContent = '❤️';
            element.classList.add('active');
        } else {
            element.textContent = '🤍';
            element.classList.remove('active');
        }
    }

    showFavorites() {
        const favoriteIds = this.favorites;
        if (favoriteIds.length === 0) {
            alert('No favorite images yet!');
            return;
        }

        // Filter to show only favorites
        this.filteredImages = this.allImages.filter(img => favoriteIds.includes(img.id));
        this.currentIndex = 0;
        this.displayedItems = 0;
        this.render();

        // Scroll to gallery
        document.querySelector('.gallery-section').scrollIntoView({ behavior: 'smooth' });
    }

    saveFavorites() {
        localStorage.setItem('galleryFavorites', JSON.stringify(this.favorites));
    }

    loadFavorites() {
        const saved = localStorage.getItem('galleryFavorites');
        return saved ? JSON.parse(saved) : [];
    }

    // ============================================
    // THEME FUNCTIONALITY
    // ============================================

    toggleTheme() {
        this.isDarkMode = !this.isDarkMode;
        this.applyTheme();
        this.saveTheme();
    }

    applyTheme() {
        const btn = document.getElementById('themeToggle');
        if (this.isDarkMode) {
            document.body.classList.remove('light-mode');
            btn.textContent = '☀️';
        } else {
            document.body.classList.add('light-mode');
            btn.textContent = '🌙';
        }
    }

    saveTheme() {
        localStorage.setItem('galleryTheme', this.isDarkMode ? 'dark' : 'light');
    }

    getSavedTheme() {
        return localStorage.getItem('galleryTheme') || 'dark';
    }

    // ============================================
    // UPLOAD FUNCTIONALITY
    // ============================================

    setupUploadArea() {
        const uploadArea = document.getElementById('uploadArea');
        const fileInput = document.getElementById('fileInput');

        // Click to upload
        uploadArea.addEventListener('click', () => fileInput.click());

        // Drag and drop
        uploadArea.addEventListener('dragover', (e) => {
            e.preventDefault();
            uploadArea.classList.add('dragover');
        });

        uploadArea.addEventListener('dragleave', () => {
            uploadArea.classList.remove('dragover');
        });

        uploadArea.addEventListener('drop', (e) => {
            e.preventDefault();
            uploadArea.classList.remove('dragover');
            this.handleFiles(e.dataTransfer.files);
        });

        // File input change
        fileInput.addEventListener('change', (e) => {
            this.handleFiles(e.target.files);
        });
    }

    handleFiles(files) {
        const preview = document.getElementById('uploadPreview');
        preview.innerHTML = '';

        Array.from(files).forEach((file, index) => {
            if (!file.type.startsWith('image/')) return;

            const reader = new FileReader();
            reader.onload = (e) => {
                const previewItem = document.createElement('div');
                previewItem.className = 'preview-item';

                const img = document.createElement('img');
                img.src = e.target.result;

                const titleInput = document.createElement('input');
                titleInput.type = 'text';
                titleInput.placeholder = 'Image title';
                titleInput.value = `Uploaded ${Date.now() + index}`;

                const categorySelect = document.createElement('select');
                categorySelect.innerHTML = `
                    <option value="nature">Nature</option>
                    <option value="animals">Animals</option>
                    <option value="technology">Technology</option>
                    <option value="travel">Travel</option>
                    <option value="food">Food</option>
                    <option value="architecture">Architecture</option>
                    <option value="people">People</option>
                `;

                previewItem.appendChild(img);
                previewItem.appendChild(titleInput);
                previewItem.appendChild(categorySelect);

                preview.appendChild(previewItem);
            };
            reader.readAsDataURL(file);
        });

        // Add upload button if not exists
        if (!document.getElementById('confirmUploadBtn')) {
            const confirmBtn = document.createElement('button');
            confirmBtn.id = 'confirmUploadBtn';
            confirmBtn.className = 'upload-btn';
            confirmBtn.textContent = '✅ Confirm Upload';
            confirmBtn.style.marginTop = '1rem';
            confirmBtn.addEventListener('click', () => this.confirmUpload());
            document.querySelector('.upload-container').appendChild(confirmBtn);
        }
    }

    confirmUpload() {
        const previewItems = document.querySelectorAll('.preview-item');
        
        previewItems.forEach((item) => {
            const img = item.querySelector('img');
            const titleInput = item.querySelector('input');
            const categorySelect = item.querySelector('select');

            if (img && titleInput && categorySelect) {
                const newImage = {
                    id: Date.now() + Math.random(),
                    title: titleInput.value || 'Uploaded Image',
                    category: categorySelect.value,
                    url: img.src,
                    date: new Date().toISOString().split('T')[0],
                    width: 500,
                    height: 500
                };

                this.uploadedImages.push(newImage);
                this.allImages.push(newImage);
            }
        });

        this.saveUploadedImages();
        this.filteredImages = [...this.allImages];
        this.currentIndex = 0;
        this.displayedItems = 0;
        this.render();
        this.toggleUploadSection();
        alert('Images uploaded successfully!');
    }

    toggleUploadSection() {
        const section = document.getElementById('uploadSection');
        section.classList.toggle('hidden');
        if (!section.classList.contains('hidden')) {
            document.getElementById('fileInput').value = '';
            document.getElementById('uploadPreview').innerHTML = '';
        }
    }

    saveUploadedImages() {
        localStorage.setItem('uploadedImages', JSON.stringify(this.uploadedImages));
    }

    loadUploadedImages() {
        const saved = localStorage.getItem('uploadedImages');
        return saved ? JSON.parse(saved) : [];
    }

    // ============================================
    // DOWNLOAD & SHARE
    // ============================================

    downloadImage() {
        const image = this.filteredImages[this.currentIndex];
        const link = document.createElement('a');
        link.href = image.url;
        link.download = `${image.title}.jpg`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }

    shareImage() {
        const image = this.filteredImages[this.currentIndex];
        const text = `Check out this beautiful image: ${image.title}!`;

        if (navigator.share) {
            navigator.share({
                title: 'Gallery Pro',
                text: text,
                url: window.location.href
            }).catch(err => console.log('Share failed:', err));
        } else {
            const url = `${window.location.href}?image=${image.id}`;
            const shareText = `${text}\n${url}`;
            alert('Share this:\n' + shareText);
        }
    }

    // ============================================
    // SLIDESHOW FUNCTIONALITY
    // ============================================

    toggleSlideshow() {
        const btn = document.getElementById('slideshowToggle');
        this.isSlideshow = !this.isSlideshow;

        if (this.isSlideshow) {
            if (!document.getElementById('lightbox').classList.contains('hidden')) {
                this.slideshowInterval = setInterval(() => {
                    this.nextImage();
                }, 3000);
                btn.textContent = '⏸️ Stop';
            } else {
                this.isSlideshow = false;
                btn.textContent = '▶️ Slideshow';
            }
        } else {
            if (this.slideshowInterval) {
                clearInterval(this.slideshowInterval);
            }
            btn.textContent = '▶️ Slideshow';
        }
    }

    // ============================================
    // KEYBOARD NAVIGATION
    // ============================================

    handleKeyboard(e) {
        const lightbox = document.getElementById('lightbox');
        if (lightbox.classList.contains('hidden')) return;

        switch(e.key) {
            case 'ArrowLeft':
                e.preventDefault();
                this.prevImage();
                break;
            case 'ArrowRight':
                e.preventDefault();
                this.nextImage();
                break;
            case 'Escape':
                e.preventDefault();
                this.closeLightbox();
                break;
            case '+':
            case '=':
                e.preventDefault();
                this.zoomIn();
                break;
            case '-':
                e.preventDefault();
                this.zoomOut();
                break;
            case '0':
                e.preventDefault();
                this.resetZoom();
                break;
        }
    }

    // ============================================
    // SCROLL FUNCTIONALITY
    // ============================================

    updateScrollTopButton() {
        const btn = document.getElementById('scrollTopBtn');
        if (window.scrollY > 300) {
            btn.classList.remove('hidden');
        } else {
            btn.classList.add('hidden');
        }
    }

    // ============================================
    // LAZY LOADING
    // ============================================

    setupLazyLoading() {
        const images = document.querySelectorAll('img[loading="lazy"]');
        
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.src; // Trigger load
                        observer.unobserve(img);
                    }
                });
            });

            images.forEach(img => imageObserver.observe(img));
        }
    }
}

// ============================================
// INITIALIZE GALLERY
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    new GalleryManager();
});
