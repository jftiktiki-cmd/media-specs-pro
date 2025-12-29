// ==================== APP INITIALIZATION ==================== //

// Get DOM Elements
const specsGrid = document.getElementById('specsGrid');
const searchInput = document.getElementById('searchInput');
const categoryFilter = document.getElementById('categoryFilter');
const resetBtn = document.getElementById('resetBtn');
const toast = document.getElementById('toast');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

// ==================== RENDERING FUNCTIONS ==================== //

/**
 * Create a spec card HTML element
 * @param {Object} platform - Platform data object
 * @returns {HTMLElement} Card element
 */
function createSpecCard(platform) {
    const card = document.createElement('div');
    card.className = 'spec-card';
    card.setAttribute('data-platform', platform.name.toLowerCase());
    card.setAttribute('data-category', platform.category);

    let specsHTML = '';
    platform.specs.forEach(spec => {
        specsHTML += `
            <div class="spec-item">
                <span class="spec-label">${spec.label}</span>
                <span class="spec-value">${spec.value}</span>
                <button class="copy-btn" data-value="${spec.value}" title="Copy to clipboard">Copy</button>
            </div>
        `;
    });

    card.innerHTML = `
        <div class="card-header">
            <div>
                <div class="platform-icon">${platform.icon}</div>
                <h3 class="platform-name">${platform.name}</h3>
                <span class="platform-category">${platform.category.charAt(0).toUpperCase() + platform.category.slice(1)}</span>
            </div>
        </div>
        <div class="specs-list">
            ${specsHTML}
        </div>
        <div class="card-action">
            <button class="card-btn copy-all-btn" data-platform="${platform.name}">📋 Copy All Specs</button>
        </div>
    `;

    return card;
}

/**
 * Render all platform specs
 * @param {Array} platforms - Array of platform objects to render
 */
function renderSpecs(platforms) {
    specsGrid.innerHTML = '';

    if (platforms.length === 0) {
        specsGrid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 3rem;">
                <h3 style="color: var(--color-text-secondary); margin-bottom: 1rem;">No platforms found</h3>
                <p style="color: var(--color-text-tertiary);">Try adjusting your search or filters</p>
            </div>
        `;
        return;
    }

    platforms.forEach(platform => {
        const card = createSpecCard(platform);
        specsGrid.appendChild(card);
    });

    // Attach event listeners to copy buttons
    attachCopyListeners();
}

/**
 * Attach copy button event listeners
 */
function attachCopyListeners() {
    // Individual copy buttons
    const copyBtns = document.querySelectorAll('.copy-btn');
    copyBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const value = btn.getAttribute('data-value');
            copyToClipboard(value, btn);
        });
    });

    // Copy all specs buttons
    const copyAllBtns = document.querySelectorAll('.copy-all-btn');
    copyAllBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const platformName = btn.getAttribute('data-platform');
            const card = btn.closest('.spec-card');
            const specItems = card.querySelectorAll('.spec-item');
            
            let allSpecs = `${platformName} Specifications:\n\n`;
            specItems.forEach(item => {
                const label = item.querySelector('.spec-label').textContent;
                const value = item.querySelector('.spec-value').textContent;
                allSpecs += `${label}: ${value}\n`;
            });

            copyToClipboard(allSpecs, btn);
        });
    });
}

// ==================== SEARCH & FILTER FUNCTIONS ==================== //

/**
 * Filter platforms based on search and category
 * @returns {Array} Filtered platforms
 */
function filterPlatforms() {
    const searchTerm = searchInput.value.toLowerCase().trim();
    const selectedCategory = categoryFilter.value;

    return mediaSpecsDatabase.filter(platform => {
        const matchesSearch = !searchTerm || 
                            platform.name.toLowerCase().includes(searchTerm) ||
                            platform.specs.some(spec => 
                                spec.label.toLowerCase().includes(searchTerm) ||
                                spec.value.toLowerCase().includes(searchTerm)
                            );

        const matchesCategory = selectedCategory === 'all' || platform.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });
}

/**
 * Update display based on current filters
 */
function updateDisplay() {
    const filteredPlatforms = filterPlatforms();
    renderSpecs(filteredPlatforms);
}

/**
 * Reset all filters
 */
function resetFilters() {
    searchInput.value = '';
    categoryFilter.value = 'all';
    updateDisplay();
    showToast('Filters reset');
}

// ==================== CLIPBOARD FUNCTIONS ==================== //

/**
 * Copy text to clipboard with visual feedback
 * @param {string} text - Text to copy
 * @param {HTMLElement} btn - Button element to show feedback on
 */
async function copyToClipboard(text, btn) {
    try {
        // Use modern Clipboard API
        if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(text);
        } else {
            // Fallback for older browsers
            const textArea = document.createElement('textarea');
            textArea.value = text;
            textArea.style.position = 'fixed';
            textArea.style.left = '-999999px';
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand('copy');
            document.body.removeChild(textArea);
        }

        // Show visual feedback
        const originalText = btn.textContent;
        btn.textContent = '✓ Copied!';
        btn.classList.add('copied');

        // Reset button after 2 seconds
        setTimeout(() => {
            btn.textContent = originalText;
            btn.classList.remove('copied');
        }, 2000);

        showToast('Copied to clipboard!');
    } catch (err) {
        console.error('Failed to copy:', err);
        showToast('Failed to copy', 'error');
    }
}

// ==================== TOAST NOTIFICATION ==================== //

/**
 * Show toast notification
 * @param {string} message - Message to display
 * @param {string} type - Type of toast (default: 'success')
 */
function showToast(message, type = 'success') {
    toast.textContent = message;
    toast.className = `toast show`;
    
    // Add type-specific styling if needed
    if (type === 'error') {
        toast.style.background = 'var(--gradient-error, linear-gradient(135deg, #ef4444, #dc2626))';
    } else {
        toast.style.background = '';
    }

    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// ==================== MOBILE MENU ==================== //

/**
 * Toggle mobile menu
 */
function toggleMobileMenu() {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
}

/**
 * Close mobile menu
 */
function closeMobileMenu() {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}

/**
 * Handle mobile menu clicks
 */
function setupMobileMenu() {
    // Hamburger button click
    if (hamburger) {
        hamburger.addEventListener('click', toggleMobileMenu);
    }

    // Close menu when clicking on links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.navbar-container')) {
            closeMobileMenu();
        }
    });
}

// ==================== ANALYTICS & TRACKING ==================== //

/**
 * Track user interactions
 */
function trackEvent(action, label, value = null) {
    // This is where you'd integrate with Google Analytics, Mixpanel, etc.
    console.log(`Event tracked: ${action} - ${label}`, value);
    
    // Example: Send to analytics endpoint
    // fetch('/api/analytics', {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify({ action, label, value, timestamp: new Date() })
    // });
}

// ==================== KEYBOARD SHORTCUTS ==================== //

/**
 * Setup keyboard shortcuts
 */
function setupKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
        // Ctrl/Cmd + K to focus search
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            searchInput.focus();
        }

        // Escape to clear search
        if (e.key === 'Escape' && document.activeElement === searchInput) {
            searchInput.value = '';
            updateDisplay();
        }
    });
}

// ==================== SCROLL ANIMATIONS ==================== //

/**
 * Setup scroll animations for elements
 */
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe spec cards
    document.querySelectorAll('.spec-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'all 0.6s ease-out';
        observer.observe(card);
    });
}

// ==================== SEARCH SUGGESTIONS ==================== //

/**
 * Get search suggestions based on input
 */
function getSearchSuggestions(query) {
    const suggestions = new Set();
    const lowerQuery = query.toLowerCase();

    mediaSpecsDatabase.forEach(platform => {
        if (platform.name.toLowerCase().includes(lowerQuery)) {
            suggestions.add(platform.name);
        }

        platform.specs.forEach(spec => {
            if (spec.label.toLowerCase().includes(lowerQuery)) {
                suggestions.add(spec.label);
            }
        });
    });

    return Array.from(suggestions).slice(0, 5);
}

// ==================== EXPORT FUNCTIONALITY ==================== //

/**
 * Export filtered specs as JSON
 */
function exportAsJSON() {
    const filteredPlatforms = filterPlatforms();
    const dataStr = JSON.stringify(filteredPlatforms, null, 2);
    downloadFile(dataStr, 'media-specs.json', 'application/json');
    trackEvent('export', 'JSON');
}

/**
 * Export filtered specs as CSV
 */
function exportAsCSV() {
    const filteredPlatforms = filterPlatforms();
    let csv = 'Platform,Category,Spec Label,Spec Value\n';

    filteredPlatforms.forEach(platform => {
        platform.specs.forEach(spec => {
            csv += `"${platform.name}","${platform.category}","${spec.label}","${spec.value}"\n`;
        });
    });

    downloadFile(csv, 'media-specs.csv', 'text/csv');
    trackEvent('export', 'CSV');
}

/**
 * Download file helper
 */
function downloadFile(content, filename, contentType) {
    const element = document.createElement('a');
    element.setAttribute('href', `data:${contentType};charset=utf-8,${encodeURIComponent(content)}`);
    element.setAttribute('download', filename);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
}

// ==================== EVENT LISTENERS ==================== //

/**
 * Setup all event listeners
 */
function setupEventListeners() {
    // Search input
    searchInput.addEventListener('input', () => {
        updateDisplay();
        trackEvent('search', 'input');
    });

    // Category filter
    categoryFilter.addEventListener('change', () => {
        updateDisplay();
        trackEvent('filter', categoryFilter.value);
    });

    // Reset button
    resetBtn.addEventListener('click', resetFilters);

    // Search on Enter key
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            updateDisplay();
            trackEvent('search', 'enter');
        }
    });
}

// ==================== INITIALIZATION ==================== //

/**
 * Initialize the application
 */
function init() {
    // Initial render
    renderSpecs(mediaSpecsDatabase);

    // Setup listeners
    setupEventListeners();
    setupMobileMenu();
    setupKeyboardShortcuts();

    // Add scroll animations
    window.addEventListener('load', setupScrollAnimations);

    // Track page view
    trackEvent('pageview', 'specs-database');

    console.log(`%cMedia Specs Pro Loaded`, 'color: #6366f1; font-size: 16px; font-weight: bold;');
    console.log(`%c${mediaSpecsDatabase.length} platforms available`, 'color: #10b981; font-size: 12px;');
}

// Start the app when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// ==================== SERVICE WORKER REGISTRATION (Optional) ==================== //

/**
 * Register service worker for offline support
 */
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js').catch(() => {
            // Service worker not available - app will work online only
        });
    });
}

// ==================== PERFORMANCE MONITORING ==================== //

/**
 * Log performance metrics
 */
if (window.performance && window.performance.timing) {
    window.addEventListener('load', () => {
        setTimeout(() => {
            const timing = window.performance.timing;
            const loadTime = timing.loadEventEnd - timing.navigationStart;
            console.log(`%cPage load time: ${loadTime}ms`, 'color: #f59e0b;');
        }, 0);
    });
}
