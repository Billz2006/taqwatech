// tema-mode.js - mode terang / gelap
// Dimuat di <head> (lewat includes/header.php) supaya tema terpasang SEBELUM halaman tampil (tidak berkedip).
// Bawaan: TERANG. Pilihan pengguna disimpan di localStorage dengan kunci "taqwatech_tema": terang | gelap
// Hasilnya dipasang sebagai atribut data-tema="terang" / "gelap" di tag <html>, dibaca oleh css/tema.css.
// Tombol bulat (id="tombolTema") ada di dalam menu navbar (includes/navbar.php).
// Ikon pada tombol menunjukkan tema yang sedang dipakai: ☀️ = terang, 🌙 = gelap.

var KUNCI_TEMA = 'taqwatech_tema';
var IKON_TEMA = { terang: '☀️', gelap: '🌙' };
var LABEL_TEMA = { terang: 'Mode terang', gelap: 'Mode gelap' };

// 1. Baca & simpan pilihan (selain "gelap" dianggap "terang")
function bacaPilihan() {
  try { return localStorage.getItem(KUNCI_TEMA) === 'gelap' ? 'gelap' : 'terang'; } catch (e) { return 'terang'; }
}
function simpanPilihan(pilihan) {
  try { localStorage.setItem(KUNCI_TEMA, pilihan); } catch (e) {}
}

// 2. Pasang tema ke halaman & perbarui ikon tombol
function terapkanTema(pilihan) {
  document.documentElement.setAttribute('data-tema', pilihan);

  var tombol = document.getElementById('tombolTema');
  var label = document.getElementById('labelTema');
  if (tombol) {
    tombol.textContent = IKON_TEMA[pilihan];
    tombol.setAttribute('aria-label', 'Ganti tema (sekarang: ' + LABEL_TEMA[pilihan] + ')');
    tombol.title = 'Klik untuk mengganti tema';
  }
  if (label) label.textContent = LABEL_TEMA[pilihan];
}

// 3. Langsung dijalankan saat file dimuat
terapkanTema(bacaPilihan());

// 4. Setelah halaman siap: klik tombol = ganti terang <-> gelap
document.addEventListener('DOMContentLoaded', function () {
  terapkanTema(bacaPilihan());

  var tombol = document.getElementById('tombolTema');
  if (!tombol) return;

  tombol.addEventListener('click', function () {
    var berikut = bacaPilihan() === 'terang' ? 'gelap' : 'terang';
    simpanPilihan(berikut);
    terapkanTema(berikut);
  });
});
