// Konfigurasi Chatbot NARA
// Mode Demo Gratis - Tidak perlu API key!

const ANTHROPIC_API_KEY = 'demo-mode'; // Mode demo - tidak perlu API key
const BACKEND_URL = ''; // Kosongkan untuk mode demo

// Catatan:
// 1. Mode demo gratis menggunakan respons mock yang berguna
// 2. Untuk production, ganti ANTHROPIC_API_KEY dengan API key nyata
// 3. Atau isi BACKEND_URL dengan URL backend Anda
// 4. Jangan commit file ini ke repository publik jika berisi kredensial

// Exposed as globals for the HTML script
window.ANTHROPIC_API_KEY = ANTHROPIC_API_KEY;
window.BACKEND_URL = BACKEND_URL;
