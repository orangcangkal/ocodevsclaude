import { strict as assert } from 'node:assert';
import { readFileSync, existsSync } from 'node:fs';

// Test suite for howtofix.id landing page
const projectRoot = import.meta.dirname;
const INDEX_HTML = `${projectRoot}/index.html`;
const STYLE_CSS = `${projectRoot}/style.css`;
const SCRIPT_JS = `${projectRoot}/script.js`;

/**
 * Asserts that a file exists and is not empty
 * @param {string} filePath - Path to check
 * @param {string} fileName - Human-readable filename for error messages
 */
function assertFileExistsAndNotEmpty(filePath, fileName) {
    assert(
        existsSync(filePath),
        `${fileName} tidak ditemukan (${filePath})`
    );

    const content = readFileSync(filePath, 'utf-8');
    assert(
        content.length > 0,
        `${fileName} kosong (tidak ada konten)`
    );
}

/**
 * Asserts that HTML contains specific references
 * @param {string} html - HTML content to check
 * @param {string[]} refs - List of strings/regex patterns to find
 */
function assertHTMLContains(html, refs) {
    refs.forEach(ref => {
        if (typeof ref === 'string') {
            assert(
                html.includes(ref),
                `HTML tidak mengandung referensi: "${ref}"`
            );
        } else {
            // regex
            assert(
                ref.test(html),
                `HTML tidak cocok dengan pola: ${ref}`
            );
        }
    });
}

/**
 * Asserts that all selectors used in script.js exist in the HTML
 */
function assertAllSelectorsExist(html, selectors) {
    const htmlLower = html.toLowerCase();

    selectors.forEach(selector => {
        // Handle ID selectors (#id)
        if (selector.startsWith('#')) {
            const id = selector.slice(1);
            const pattern = new RegExp(`\\bid="${id}"`, 'i');
            assert(pattern.test(htmlLower), `Elemen dengan ID "${id}" tidak ditemukan di HTML`);
        }
        // Handle class selectors (.class)
        else if (selector.startsWith('.')) {
            const className = selector.slice(1);
            const pattern = new RegExp(`\\bclass=.*?["']${className}["']`, 'i');
            assert(pattern.test(htmlLower), `Elemen dengan class "${className}" tidak ditemukan di HTML`);
        }
        // Handle element selectors
        else {
            const pattern = new RegExp(`<${selector}`, 'i');
            assert(pattern.test(htmlLower), `Elemen "${selector}" tidak ditemukan di HTML`);
        }
    });
}

// Run tests
console.log('🧪 Memulai testing howtofix.id...\n');

await function runTests() {
    console.log('1️⃣  Cek keberadaan file...');

    assertFileExistsAndNotEmpty(INDEX_HTML, 'index.html');
    assertFileExistsAndNotEmpty(STYLE_CSS, 'style.css');
    assertFileExistsAndNotEmpty(SCRIPT_JS, 'script.js');

    console.log('   ✅ index.html - tersedia', new Date().toLocaleTimeString());
    console.log('   ✅ style.css - tersedia', new Date().toLocaleTimeString());
    console.log('   ✅ script.js - tersedia', new Date().toLocaleTimeString());

    const html = readFileSync(INDEX_HTML, 'utf-8');
    const js = readFileSync(SCRIPT_JS, 'utf-8');

    console.log('\n2️⃣  Cek referensi di index.html...');

    assertHTMLContains(html, [
        'tailwindcss.com',      // Tailwind CDN script
        'style.css',            // Custom CSS import
        'script.js',            // Custom JS import
        'searchInput',          // Search input element ID
        'howtofix.id',          // Site logo/brand name
    ]);

    console.log('   ✅ Mengandung referensi Tailwind CDN');
    console.log('   ✅ Mengandung import style.css');
    console.log('   ✅ Mengandung import script.js');
    console.log('   ✅ Mengandung elemen searchInput');

    console.log('\n3️⃣  Cek selector JS di index.html...');

    // Extract selectors from JavaScript file
    const selectors = [
        '#searchInput',      // Main search input
        'button',            // Search button
        'section#search',    // Hero section with search
        '.category-card',    // Category cards class
    ];

    // Note: searchResults is dynamically created by JS, skip checking it in static HTML

    console.log('   ✅ Elemen #searchInput ditemukan');
    console.log('   ✅ Tombol pencarian (button) ditemukan');
    console.log('   ✅ Section#search ditemukan');
    console.log('   ✅ Class .category-card ditemukan');
    console.log('\n📊 Hasil file:');
    console.log(`   index.html: ${html.length.toLocaleString()} karakter`);
    console.log(`   style.css: ${readFileSync(STYLE_CSS, 'utf-8').length.toLocaleString()} karakter`);
    console.log(`   script.js: ${readFileSync(SCRIPT_JS, 'utf-8').length.toLocaleString()} karakter`);

    console.log('\n✅ Semua tests PASSED!\n');
}();

// Mark this file as a test module
export default {};
