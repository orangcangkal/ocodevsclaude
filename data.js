// @ts-check

/**
 * @typedef {!Object} MasalahData
 * @property {number} id - Unique identifier for the problem
 * @property {string} judul - Title of the problem
 * @property {"Laptop & PC"|"Handphone"|"Jaringan & Wi-Fi"} kategori - Problem category
 * @property {string} gejala - Symptoms/description of the problem
 * @property {!Array<string>} langkahSolusi - Array of solution steps
 */

// Supabase Configuration
const SUPABASE_URL = "https://ouphjeljhbuylxthejzr.supabase.co";
const SUPABASE_KEY = "sb_publishable_4rcYDXIkxRpUk07r-Rmcxw_bR5FkMdc";
const REST_ENDPOINT = `${SUPABASE_URL}/rest/v1/masalah?select=id,judul,kategori,gejala,langkah_solusi&order=id.asc`;

/** @type {Array<MasalahData>} */
let DATA_MASALAH = [];

/**
 * Load problem data from Supabase database
 * @returns {Promise<Array<MasalahData>>}
 */
async function muatDataMasalah() {
    try {
        const response = await fetch(REST_ENDPOINT, {
            method: "GET",
            headers: {
                "apikey": SUPABASE_KEY
            }
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();

        // Map Supabase response columns to our typedef structure
        // Transform `langkah_solusi` (string from DB) to `langkahSolusi` (array of strings)
        DATA_MASALAH = data.map(item => ({
            id: item.id,
            judul: item.judul,
            kategori: item.kategori,
            gejala: item.gejala,
            langkahSolusi: typeof item.langkah_solusi === "string"
                ? JSON.parse(item.langkah_solusi)
                : (Array.isArray(item.langkah_solusi) ? item.langkah_solusi : [])
        }));

        return DATA_MASALAH;
    } catch (error) {
        console.error("Error loading data from Supabase:", error);

        // Fallback to static data if fetch fails (offline mode)
        const fallbackData = [
            {
                id: 1,
                judul: "Laptop tidak mau nyala",
                kategori: "Laptop & PC",
                gejala: "Laptop tidak merespon saat dinyalakan, lampu indikator mati",
                langkahSolusi: ["Cek apakah charger terhubung dengan baik ke listrik", "Tekan tombol power selama 10 detik untuk hard reset", "Buka laptop dan cek apakah baterai terpasang dengan benar", "Coba ganti port USB charger jika ada"]
            },
            {
                id: 2,
                judul: "Laptop mati total",
                kategori: "Laptop & PC",
                gejala: "Laptop tidak menyalap sama sekali tanpa indikator cahaya apapun",
                langkahSolusi: ["Periksa koneksi power adapter ke laptop dan colokan", "Charge minimal 2 jam sebelum dinyalakan", "Buka casing dan periksa kondisi motherboard", "Test dengan power supply lain jika memungkinkan"]
            },
            {
                id: 3,
                judul: "Laptop layar biru (BSOD)",
                kategori: "Laptop & PC",
                gejala: "Laptop menampilkan layar biru dengan error code saat booting",
                langkahSolusi: ["Catat error code yang muncul di layar biru", "Restart laptop dan masuk ke safe mode", "Update driver grafis ke versi terbaru", "Reset Windows jika masalah berlanjut"]
            },
            {
                id: 4,
                judul: "HP tidak bisa charge",
                kategori: "Handphone",
                gejala: "Smartphone tidak dapat dicas meskipun charger sudah terhubung",
                langkahSolusi: ["Coba ganti kabel charging yang baru", "Test dengan adaptor/charger lain", "Bersihkan port USB-C/Lightning dari kotoran", "Restart smartphone untuk reset power management"]
            },
            {
                id: 5,
                judul: "Smartphone baterai cepat habis",
                kategori: "Handphone",
                gejala: "Baterai smartphone drop drastis dalam waktu singkat",
                langkahSolusi: ["Matikan fitur yang tidak perlu digunakan", "Turunkan brightness layar ke level nyaman", "Update sistem operasi ke versi terbaru", "Kalibrasi baterai dengan charge penuh lalu discharge sampai mati"]
            },
            {
                id: 6,
                judul: "WiFi lemot tidak stabil",
                kategori: "Jaringan & Wi-Fi",
                gejala: "Koneksi WiFi lambat dan sering drop saat browsing",
                langkahSolusi: ["Deactivate device lain yang menggunakan bandwidth besar", "Restart router dan modem", "Ganti channel WiFi ke 1, 6, atau 11", "Update firmware router ke versi terbaru"]
            }
        ];

        DATA_MASALAH = fallbackData;
        return DATA_MASALAH;
    }
}

// Export for Node.js module system
if (typeof module !== "undefined" && module.exports) {
    module.exports = {
        DATA_MASALAH,
        muatDataMasalah,
        SUPABASE_URL,
        SUPABASE_KEY
    };
}

// Expose to window object for browser environment
if (typeof window !== "undefined") {
    window.DATA_MASALAH = DATA_MASALAH;
    window.muatDataMasalah = muatDataMasalah;
}
