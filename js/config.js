/**
 * Konfigurasi Endpoint Backend Google Apps Script (GAS) & Display Global.
 * Sesuai aturan R11 (gas-rahasia-script-properties), file ini HANYA menyimpan GAS_URL dan default publik.
 * Nilai di bawah ini dapat diakses secara global oleh seluruh perangkat (PC, HP, Smart TV).
 */
window.APP_CONFIG = {
  GAS_URL: 'https://script.google.com/macros/s/AKfycbxyWLSgNAC7PHBpmX2LS12Yy500uwvPPQVW3tKf9zL0f0cgdsXpgGX1REaJI2sVRtw/exec',
  // Google OAuth 2.0 Client ID (Google Identity Services - Admin & Petugas)
  GOOGLE_CLIENT_ID: '163591966271-4savunnndm71mum2uebvhtt3fgochmub.apps.googleusercontent.com',
  // Video YouTube default untuk Kiosk & Display TV di seluruh perangkat & HP (Alur Perkara PTUN Palembang)
  DEFAULT_YT_ID: '8dup11sZtq8',
  // Teks pengumuman berjalan bawaan (Marquee / Running Text)
  DEFAULT_MARQUEE: 'Selamat Datang di Pengadilan Tata Usaha Negara Palembang • Pelayanan Terpadu Satu Pintu (PTSP) melayani dengan Tulus, Cepat, Akuntabel, dan Transparan • Seluruh layanan peradilan bebas dari pungutan liar, gratifikasi, dan korupsi.'
};
