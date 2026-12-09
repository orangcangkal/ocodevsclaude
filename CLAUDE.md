# howtofix.id - Project Guidelines

**Platform:** Panduan solusi perbaikan teknologi (ID), desain minimalis ala Google Material (#FFFFFF bg, #1A73E8 accent, rounded-2xl corners).

---

## Struktur File
- `index.html` - Landing page 4 bagian (Navbar, Hero Search, 3 Kategori Cards, Footer)
- `style.css` - Font Inter, smooth scroll, hover transitions, `.fade-up` animation
- `script.js` - IntersectionObserver untuk fade-up, search dengan mock results by kategori

---

## Key Features & Rules
**Search:** Enter/klik tombol → hasil simulasi (laptop/smartphone/wifi) + scroll smooth ke hasil.  
**Cards:** Hover effect lift up (`translateY(-4px)`), border blue, shadow muncul.  
**Animations:** Gunakan class `.fade-up` untuk entrance effects, stagger 0.1s per card.

---

## Tech: HTML5 + Tailwind CDN + Vanilla JS (no frameworks). Mobile-first responsive.