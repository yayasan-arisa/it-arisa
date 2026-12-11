/* ==========================================================
   KONFIGURASI AKUN IT ARISA
   ----------------------------------------------------------
   Hapus baris "const firebaseConfig = {
  apiKey: "AIzaSyC1tlTb4MgS9xIUWgvxP7vUhjbLoTLx6jQ",
  authDomain: "it-arisa.firebaseapp.com",
  projectId: "it-arisa",
  storageBucket: "it-arisa.firebasestorage.app",
  messagingSenderId: "304100436294",
  appId: "1:304100436294:web:9e210dd14cf257ce871d47"
};" di bawah, lalu
   TEMPEL blok "const firebaseConfig = { ... };" yang disalin
   dari Firebase Console (Setelan proyek > Aplikasi web).
   Yang ditempel HANYA blok const firebaseConfig, bukan baris
   "import ..." atau "initializeApp".
   Admin dikenali dari aturan Firestore (Rules), jadi email
   admin TIDAK perlu ditulis di sini.
   Selama firebaseConfig masih null, aplikasi terbuka tanpa login.
   ========================================================== */

const firebaseConfig = {
  apiKey: "AIzaSyC1tlTb4MgS9xIUWgvxP7vUhjbLoTLx6jQ",
  authDomain: "it-arisa.firebaseapp.com",
  projectId: "it-arisa",
  storageBucket: "it-arisa.firebasestorage.app",
  messagingSenderId: "304100436294",
  appId: "1:304100436294:web:9e210dd14cf257ce871d47"
};
