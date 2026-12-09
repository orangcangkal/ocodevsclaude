// @ts-check

/**
 * Smooth Fade-Up Animation on Scroll using IntersectionObserver
 */
(function() {
    /** @type {{ root: null | Element, rootMargin: string, threshold: number }} */
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    /**
     * Creates and returns an IntersectionObserver instance
     * @returns {IntersectionObserver} Observer instance that adds fade-up class when element intersects
     */
    function createObserver() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-up');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);
        return observer;
    }

    /** @type {IntersectionObserver} */
    const observer = createObserver();

    /** @type {NodeListOf<Element>} */
    const fadeElements = document.querySelectorAll(
        '.category-card:not(.has-animation), h1, h2'
    );

    /**
     * Observes all fade elements with staggered animation delays
     */
    fadeElements.forEach((el, index) => {
        el.style.animationDelay = `${index * 0.1}s`;
        observer.observe(el);
    });
})();

/**
 * Search Functionality - Handles search interactions and mock results display
 */
(function() {
    /** @type {HTMLInputElement | null} */
    const searchInput = document.getElementById('searchInput');

    /** @type {HTMLButtonElement | null} */
    const searchBtn = searchInput?.parentElement?.querySelector('button');

    /** @type {HTMLElement | null} */
    let resultContainer = null;

    /**
     * Initializes the search results container with loading placeholder and back button
     */
    function initSearchResults() {
        if (!resultContainer) {
            const containerDiv = document.createElement('div');
            containerDiv.id = 'searchResults';
            containerDiv.className = 'mt-6 text-center min-h-[80px]';

            const backToTop = document.createElement('button');
            backToTop.id = 'backToSearch';
            backToTop.type = 'button';
            backToTop.className = 'hidden px-6 py-3 bg-gray-100 text-gray-700 font-medium rounded-xl hover:bg-gray-200 transition-colors';
            backToTop.textContent = 'Cari Lagi';

            const searchPlaceholder = document.createElement('div');
            searchPlaceholder.id = 'searchPlaceholder';
            searchPlaceholder.className = 'text-gray-500 text-sm transition-opacity duration-300';
            searchPlaceholder.innerHTML = '<span class="inline-flex items-center"><svg class="w-4 h-4 mr-2 animate-spin" fill="none" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path fill="currentColor" d="M4 12a8 8 0 018-8V2H5v2a8 8 0 018 8z"></path></svg>Sedang mencari...</span>';

            const noResults = document.createElement('p');
            noResults.id = 'noResults';
            noResults.className = 'text-gray-400 text-sm hidden';
            noResults.textContent = 'Belum ada hasil. Coba kata kunci lain.';

            containerDiv.appendChild(searchPlaceholder);
            containerDiv.appendChild(noResults);
            containerDiv.appendChild(backToTop);

            document.getElementById('search').appendChild(containerDiv);
            resultContainer = containerDiv;
        }
    }

    /**
     * Fills the search input with given query and triggers search
     * @param {string} query - The search query to fill in
     */
    function fillSearch(query) {
        if (searchInput) searchInput.value = query;
        performSearch();
    }

    /**
     * Performs the search with mock results based on query category
     * Displays loading state, fetches results, and scrolls to results area
     */
    function performSearch() {
        const query = searchInput?.value?.trim() || '';

        if (!query) return;

        initSearchResults();

        const placeholder = document.getElementById('searchPlaceholder');
        const noResultsMsg = document.getElementById('noResults');
        const backToTop = document.getElementById('backToSearch');

        /** @type {Object<string, string[]>} Mock results organized by category */
        const mockResults = {
            'laptop': [
                'Laptop tidak mau nyala - cek daya dan tombol power',
                'Laptop mati total - panduan troubleshooting motherboard',
                'Laptop overheat - cara membersihkan thermal paste',
                'Laptop layar biru (BSOD) - solusi reset BIOS'
            ],
            'smartphone': [
                'Smartphone baterai cepat habis - tips hemat daya',
                'HP tidak bisa charge - cek port charging dan kabel',
                'Smartphone lemot - cara membersihkan RAM dan cache',
                'Layar smartphone mati - panduan ganti LCD'
            ],
            'wifi': [
                'WiFi lemot tidak stabil - optimalisasi router',
                'Tidak connect ke WiFi - solusi reset wireless driver',
                'Router error 504/618 - cara reset dan pair ulang',
                'Jaringan ngebul - konfigurasi channel WiFi terbaik'
            ],
            default: [
                `Solusi umum untuk: "${query}"`,
                'Cek koneksi internet stabil atau tidak',
                'Update driver perangkat secara manual',
                'Reset pengaturan ke awal (factory restore)'
            ]
        };

        const results = mockResults[query.toLowerCase()] || mockResults.default;

        // Update UI state
        placeholder?.classList.add('hidden');
        noResultsMsg?.classList.add('hidden');
        backToTop?.classList.remove('hidden');

        /** @type {HTMLElement | null} */
        const resultsContainer = resultContainer?.querySelector('.grid') || resultContainer;

        // Clear previous results
        const resultItems = resultsContainer?.querySelectorAll('.result-item') || [];
        resultItems.forEach(item => item.remove());

        // Create and append new result items (max 4)
        results.slice(0, 4).forEach(result => {
            if (resultsContainer) {
                const item = document.createElement('a');
                item.href = '#';
                item.className = 'inline-block w-full text-left px-4 py-3 bg-white border border-gray-200 rounded-xl hover:border-[#1A73E8] hover:shadow-sm transition-all result-item text-gray-700 text-sm';
                item.textContent = result;
                resultsContainer.appendChild(item);
            }
        });

        // Scroll to results after short delay
        setTimeout(() => {
            const resultsEl = document.getElementById('searchResults');
            if (resultsEl) {
                resultsEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }, 100);
    }

    // Event listener for Enter key on search input
    /** @param {KeyboardEvent} event */
    function handleKeyPress(event) {
        if (event.key === 'Enter') {
            performSearch();
        }
    }

    /** @type {EventListenerOrNull} */
    const keypressListener = searchInput && searchBtn ? (e) => handleKeyPress(e) : null;
    if (keypressListener && searchInput) {
        searchInput.addEventListener('keypress', keypressListener);
    }

    // Event listener for click on search button
    /** @type {EventListenerOrNull} */
    const clickListener = searchBtn ? (e) => {
        e.preventDefault();
        if (searchInput) performSearch();
    } : null;
    if (clickListener && searchBtn) {
        searchBtn.addEventListener('click', clickListener);
    }

    // Initialize search results container
    initSearchResults();
})();
