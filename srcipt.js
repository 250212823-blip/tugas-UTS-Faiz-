// Menunggu seluruh elemen HTML selesai dimuat penuh oleh browser sebelum menjalankan skrip
document.addEventListener("DOMContentLoaded", () => {
  // 1. Aktifkan ikon Lucide di awal muat halaman
  // Memeriksa apakah library ikon 'lucide' sudah terpasang dan tersedia di global window
  if (typeof lucide !== "undefined") {
    // Mengubah elemen dengan atribut data-lucide menjadi grafik ikon SVG
    lucide.createIcons();
  } // Menutup blok pengecekan library lucide

  // 2. Fungsi untuk memuat halaman secara mulus (Smooth SPA-like transition)
  // Mengambil semua elemen link navigasi di navbar serta link pada brand logo
  const links = document.querySelectorAll(".navbar-nav a, .navbar-brand");
  // Mengambil elemen kontainer utama (<main>) yang isinya akan diganti secara dinamis
  const mainContent = document.querySelector("main");

  // Melakukan perulangan untuk memeriksa dan memasang event listener ke setiap link yang ditemukan
  links.forEach(link => {
    // Mendengarkan aksi klik dari pengguna pada masing-masing link navigasi
    link.addEventListener("click", (e) => {
      // Mengambil nilai atribut 'href' (alamat tujuan) dari link yang sedang diklik
      const href = link.getAttribute("href");

      // Pastikan hanya memproses link internal html (menghindari link kosong atau eksternal)
      if (href && href.endsWith(".html")) {
        // Mencegah aksi bawaan browser agar tidak melakukan reload/refresh halaman secara kasar
        e.preventDefault(); 

        // Efek transisi memudar sebelum ganti konten dengan mengatur durasi animasi CSS
        mainContent.style.transition = "opacity 0.15s ease";
        // Mengubah transparansi konten utama menjadi nol (menghilang/fade-out)
        mainContent.style.opacity = "0";

        // Menunda eksekusi kode di dalamnya selama 150 milidetik agar animasi fade-out selesai
        setTimeout(() => {
          // Ambil data dari halaman tujuan menggunakan Fetch API secara halus di latar belakang
          fetch(href)
            // Mengubah respon mentah dari server menjadi teks string HTML biasa
            .then(response => response.text())
            // Memproses string HTML yang berhasil diambil untuk dimasukkan ke halaman aktif
            .then(html => {
              // Ubah isi tag <main> dengan konten baru menggunakan bantuan dom parser
              // Membuat objek DOMParser baru untuk mengubah string teks menjadi struktur dokumen DOM
              const parser = new DOMParser();
              // Mengubah string HTML mentah menjadi dokumen HTML tiruan yang bisa dimanipulasi
              const doc = parser.parseFromString(html, "text/html");
              // Mengambil struktur bagian dalam (innerHTML) dari tag <main> milik halaman tujuan
              const newContent = doc.querySelector("main").innerHTML;
              
              // Mengganti konten elemen <main> di halaman saat ini dengan konten baru yang diambil
              mainContent.innerHTML = newContent;
              
              // Perbarui URL di address bar browser agar berubah sesuai halaman tujuan tanpa reload
              history.pushState(null, "", href);

              // Update status aktif menu navbar (biar yang aktif menyala putih)
              // Melakukan perulangan kembali ke semua link untuk mereset atau mengubah class aktif
              links.forEach(l => {
                // Memeriksa jika link di dalam perulangan adalah link yang barusan diklik user
                if (l.getAttribute("href") === href) {
                  // Menambahkan kelas warna putih, teks agak tebal, dan status aktif bawaan bootstrap
                  l.classList.add("text-white", "fw-semibold", "active");
                  // Menghapus kelas warna abu-abu transparan pada menu yang sedang aktif
                  l.classList.remove("text-white-50");
                // Memeriksa jika link bukan merupakan logo brand (agar warna logo tidak ikut rusak)
                } else if (!l.classList.contains("navbar-brand")) {
                  // Menghapus kelas aktif dan warna putih tegas dari menu-menu yang sedang tidak aktif
                  l.classList.remove("text-white", "fw-semibold", "active");
                  // Mengembalikan warna menu tidak aktif menjadi abu-abu transparan kembali
                  l.classList.add("text-white-50");
                } // Menutup kondisi pengecekan link aktif atau tidak
              }); // Menutup perulangan update status navbar

              // Render ulang ikon Lucide di halaman baru agar ikon pada konten anyar bisa muncul
              if (typeof lucide !== "undefined") {
                // Memanggil kembali fungsi pembuat ikon untuk memindai dokumen baru
                lucide.createIcons();
              } // Menutup pengecekan ulang lucide

              // Kembalikan opacity jadi terang lagi (efek fade-in smooth) ke angka maksimal
              mainContent.style.opacity = "1";
              // Mengembalikan posisi gulir (scroll) layar otomatis ke bagian paling atas halaman
              window.scrollTo(0, 0); 
            }) // Menutup blok penanganan data HTML fetch yang sukses
            // Menangkap segala bentuk kegagalan proses fetch (misal: file hilang atau jaringan putus)
            .catch(err => {
              // Jika gagal/error, fallback ke reload normal bawaan browser sebagai pengaman
              window.location.href = href;
            }); // Menutup blok catch penanganan error
        }, 150); // Menutup fungsi setTimeout dengan jeda waktu eksekusi 150ms
      } // Menutup kondisi pemeriksaan ekstensi link internal .html
    }); // Menutup event listener click pada masing-masing link
  }); // Menutup perulangan setting event listener untuk semua link

  // Menangani tombol back/forward di browser biar tetap smooth saat berpindah riwayat halaman
  window.addEventListener("popstate", () => {
    // Memaksa halaman memuat ulang secara bersih agar state konten sinkron dengan tombol navigasi browser
    window.location.reload();
  }); // Menutup event listener popstate
}); // Menutup event listener DOMContentLoaded utama