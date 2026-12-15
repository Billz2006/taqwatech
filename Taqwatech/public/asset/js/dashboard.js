// dashboard.js - logika halaman dashboard.php
// Sumber data:
//   Tanggal Hijriah & jadwal sholat : Aladhan API (https://aladhan.com/prayer-times-api)
//   Ayat hari ini                   : Al Quran Cloud API (https://alquran.cloud/api)
//   Progres target                  : database kita sendiri lewat proses_target.php

// ---------- PENGATURAN (ubah di sini) ----------
var KOTA = 'Salatiga';
var NEGARA = 'Indonesia';
var METODE = 20;          // 20 = Kementerian Agama RI
var TOTAL_TARGET = 9;     // 5 sholat + 4 tantangan amal (sama dengan target.php)

// Nama kunci Aladhan -> nama yang ditampilkan
var DAFTAR_SHOLAT = [
  ['Fajr', 'Subuh'], ['Dhuhr', 'Dzuhur'], ['Asr', 'Ashar'], ['Maghrib', 'Magrib'], ['Isha', 'Isya']
];
var waktuSholat = [];     // diisi setelah data jadwal datang: [{ nama, jam }]

function ambil(id) { return document.getElementById(id); }
function dua(n) { return String(n).padStart(2, '0'); }
function amankan(teks) {
  return String(teks).replace(/[&<>'"]/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[c];
  });
}

// =====================================================
// 1. HERO: tanggal Masehi & Hijriah
// =====================================================
var sekarang = new Date();
ambil('tanggalMasehi').textContent =
  sekarang.toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

fetch('https://api.aladhan.com/v1/gToH/' + dua(sekarang.getDate()) + '-' + dua(sekarang.getMonth() + 1) + '-' + sekarang.getFullYear())
  .then(function (res) { return res.json(); })
  .then(function (hasil) {
    var h = hasil.data.hijri;
    ambil('tanggalHijriah').textContent = parseInt(h.day) + ' ' + h.month.en + ' ' + h.year + ' H';
    ambil('bulanHijriahArab').textContent = h.month.ar;
  })
  .catch(function () { ambil('tanggalHijriah').textContent = 'Tanggal Hijriah tidak tersedia'; });

// =====================================================
// 2. JADWAL SHOLAT + HITUNG MUNDUR
// =====================================================
function keMenit(jam) {
  var bagian = jam.split(':');
  return Number(bagian[0]) * 60 + Number(bagian[1]);
}

function formatSelisih(menit) {
  var jam = Math.floor(menit / 60);
  return (jam > 0 ? jam + ' jam ' : '') + (menit % 60) + ' menit';
}

// Tandai sholat berikutnya dan hitung sisa waktunya
function tandaiBerikut() {
  if (waktuSholat.length === 0) return;

  var n = new Date();
  var menitSekarang = n.getHours() * 60 + n.getMinutes();
  var urutan = -1;

  for (var i = 0; i < waktuSholat.length; i++) {
    if (keMenit(waktuSholat[i].jam) > menitSekarang) { urutan = i; break; }
  }

  var besok = false;
  var selisih;
  if (urutan === -1) {                     // semua waktu hari ini sudah lewat -> Subuh besok
    urutan = 0;
    besok = true;
    selisih = keMenit(waktuSholat[0].jam) + 1440 - menitSekarang;
  } else {
    selisih = keMenit(waktuSholat[urutan].jam) - menitSekarang;
  }

  document.querySelectorAll('.waktu').forEach(function (el, i) {
    el.classList.toggle('berikut', i === urutan);
  });
  ambil('infoBerikut').textContent = 'Berikutnya: ' + waktuSholat[urutan].nama + (besok ? ' (besok)' : '') +
    ' pukul ' + waktuSholat[urutan].jam + ' · ' + formatSelisih(selisih) + ' lagi';
}

fetch('https://api.aladhan.com/v1/timingsByCity?city=' + encodeURIComponent(KOTA) +
      '&country=' + encodeURIComponent(NEGARA) + '&method=' + METODE)
  .then(function (res) { return res.json(); })
  .then(function (hasil) {
    var jadwal = hasil.data.timings;
    var html = '';

    DAFTAR_SHOLAT.forEach(function (s) {
      var jam = jadwal[s[0]].slice(0, 5);   // "04:10 (WIB)" -> "04:10"
      waktuSholat.push({ nama: s[1], jam: jam });
      html += '<div class="waktu"><span>' + s[1] + '</span><b>' + jam + '</b></div>';
    });

    ambil('jadwalSholat').innerHTML = html;
    ambil('kotaJadwal').textContent = 'Kota ' + KOTA + ' (metode Kemenag RI)';
    tandaiBerikut();
    setInterval(tandaiBerikut, 30000);      // perbarui tiap 30 detik
  })
  .catch(function () {
    ambil('kotaJadwal').textContent = 'Jadwal sholat gagal dimuat. Periksa koneksi internet.';
  });

// =====================================================
// 3. PROGRES TARGET HARI INI (dari database)
// =====================================================
ambilData('proses_target.php')
  .then(function (hasil) {
    var selesai = hasil.selesai.length;
    ambil('angkaProgres').textContent = selesai + ' / ' + TOTAL_TARGET;
    ambil('isiProgres').style.width = Math.min(100, selesai / TOTAL_TARGET * 100) + '%';
    ambil('teksProgres').textContent = selesai === TOTAL_TARGET
      ? 'Masya Allah, semua target hari ini selesai!'
      : (TOTAL_TARGET - selesai) + ' target lagi untuk hari ini.';
  })
  .catch(function () {
    ambil('teksProgres').textContent = 'Progres belum bisa dimuat.';
  });

// =====================================================
// 4. AYAT HARI INI (berganti tiap hari, sama untuk semua orang)
// =====================================================
var awalTahun = new Date(sekarang.getFullYear(), 0, 0);
var hariKe = Math.floor((sekarang - awalTahun) / 86400000);
var nomorAyat = ((sekarang.getFullYear() * 37 + hariKe * 97) % 6236) + 1;   // 6236 = jumlah seluruh ayat

// Ayat pertama hampir semua surah diawali Basmalah di data API; kita buang supaya yang tampil ayatnya saja
function tanpaHarakat(teks) {
  return teks.replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED]/g, '');
}
function bersihkanBasmalah(teks, nomorSurah, nomorAyatDiSurah) {
  var kata = teks.split(' ');
  if (nomorAyatDiSurah === 1 && nomorSurah !== 1 && nomorSurah !== 9 && tanpaHarakat(kata[0]) === 'بسم') {
    return kata.slice(4).join(' ');
  }
  return teks;
}

fetch('https://api.alquran.cloud/v1/ayah/' + nomorAyat + '/editions/quran-uthmani,id.indonesian')
  .then(function (res) { return res.json(); })
  .then(function (hasil) {
    var arab = hasil.data[0], indo = hasil.data[1];
    ambil('ayatArab').textContent = bersihkanBasmalah(arab.text, arab.surah.number, arab.numberInSurah);
    ambil('ayatArti').textContent = indo.text;
    ambil('ayatSumber').textContent = 'QS. ' + arab.surah.englishName + ': ' + arab.numberInSurah;
  })
  .catch(function () {
    ambil('ayatArti').textContent = 'Ayat hari ini gagal dimuat. Periksa koneksi internet.';
  });