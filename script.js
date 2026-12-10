// @ts-check
document.addEventListener('DOMContentLoaded', async () => {
  const observerOptions = { root: null, rootMargin: '0px', threshold: 0.1 };
  function createObserver() {
    return new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('fade-up');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);
  }

  const observer = createObserver();
  document.querySelectorAll('.category-card:not(.has-animation), h1, h2').forEach((el, i) => {
    el.style.animationDelay = `${i * 0.1}s`;
    observer.observe(el);
  });

  let semuaMasalah = [];
  const searchInput = document.getElementById('searchInput');
  const searchBtn = searchInput?.parentElement?.querySelector('button');
  const searchPlaceholderId = 'searchPlaceholder';
  const noResultsId = 'noResults';
  const backToTopId = 'backToSearch';

  let placeholderEl = null, noResultsMsgEl = null, backToTopBtn = null;

  function initSearchUI() {
    if (!placeholderEl) {
      const container = document.createElement('div');
      container.id = 'searchResults';
      container.className = 'mt-6 text-center min-h-[80px]';

      backToTopBtn = document.createElement('button');
      backToTopBtn.id = backToTopId;
      backToTopBtn.type = 'button';
      backToTopBtn.className = 'hidden px-6 py-3 bg-gray-100 text-gray-700 font-medium rounded-xl hover:bg-gray-200 transition-colors';
      backToTopBtn.textContent = 'Cari Lagi';

      placeholderEl = document.createElement('div');
      placeholderEl.id = searchPlaceholderId;
      placeholderEl.className = 'text-gray-500 text-sm transition-opacity duration-300';
      placeholderEl.innerHTML = '<span class="inline-flex items-center"><svg class="w-4 h-4 mr-2 animate-spin" fill="none" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path fill="currentColor" d="M4 12a8 8 0 018-8V2H5v2a8 8 0 018 8z"></path></svg>Sedang mencari...</span>';

      noResultsMsgEl = document.createElement('p');
      noResultsMsgEl.id = noResultsId;
      noResultsMsgEl.className = 'text-gray-400 text-sm hidden';
      noResultsMsgEl.textContent = 'Tidak ada hasil ditemukan. Coba kata kunci lain.';

      container.appendChild(placeholderEl);
      container.appendChild(noResultsMsgEl);
      container.appendChild(backToTopBtn);

      const section = document.getElementById('search');
      if (section) section.appendChild(container);
    } else {
      placeholderEl.classList.add('hidden');
      noResultsMsgEl?.classList.remove('hidden');
      backToTopBtn?.classList.add('hidden');
    }
  }

  searchInput.addEventListener('focus', initSearchUI);

  function performSearch() {
    const query = (searchInput?.value || '').trim().toLowerCase() || '';
    let results = [];

    if (!query) {
      results = semuaMasalah;
      placeholderEl?.classList.add('hidden');
      backToTopBtn?.classList.remove('hidden');
    } else {
      const keyword = query.substring(0, 3);
      results = semuaMasalah.filter(item => {
        const judulMatch = (item?.judul || '').toLowerCase().includes(query);
        const kategoriMatch = (item?.kategori || '').toLowerCase().includes(keyword);
        const gejalaMatch = (item?.gejala || '').toLowerCase().includes(query);
        const solusiMatch = item?.langkahSolusi?.some(s => s.toLowerCase().includes(query)) || false;
        return judulMatch || kategoriMatch || gejalaMatch || solusiMatch;
      });

      if (results.length === 0) {
        noResultsMsgEl?.classList.remove('hidden');
      } else {
        noResultsMsgEl?.classList.add('hidden');
      }
    }

    const container = document.getElementById('searchResults');
    if (!container) return;

    const grid = container.querySelector('.grid') || container;
    const prevItems = grid.querySelectorAll('.result-item');
    prevItems.forEach(item => item.remove());

    if (results.length === 0) {
      backToTopBtn?.classList.add('hidden');
      return;
    }

    results.slice(0, 12).forEach(problem => {
      const link = document.createElement('a');
      link.href = '#';
      link.className = 'inline-block w-full text-left px-4 py-3 bg-white border border-gray-200 rounded-xl hover:border-[#1A73E8] hover:shadow-sm transition-all result-item text-gray-700 text-sm mb-2';
      link.textContent = `${problem.judul} - ${problem.gejala.slice(0, 60)}...`;
      grid.appendChild(link);
    });

    setTimeout(() => {
      const resultsEl = document.getElementById('searchResults');
      if (resultsEl) resultsEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  }

  function fillSearch(query) {
    if (searchInput) searchInput.value = query;
    performSearch();
  }

  if (searchInput && searchBtn) {
    searchInput.addEventListener('input', performSearch);
    searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') performSearch();
    });
    searchBtn.addEventListener('click', (e) => {
      e.preventDefault();
      performSearch();
    });
  }

  try {
    semuaMasalah = await window.muatDataMasalah?.() || [];
    console.log('Loaded', semuaMasalah.length, 'problems from Supabase');
  } catch (err) {
    console.error('Failed to load data:', err);
  }

  const container = document.getElementById('searchResults');
  if (container && semuaMasalah.length > 0) {
    initSearchUI();
    performSearch();
  }
});
