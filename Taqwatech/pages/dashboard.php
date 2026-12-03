<?php
$judul_halaman = 'Dashboard - Taqwatech';
include __DIR__ . '/../includes/header.php';
?>

    <div class="halaman">

        <!-- ===== 1. HERO: salam + tanggal Masehi & Hijriah ===== -->
        <section class="hero">
            <div>
                <h1>Assalamu'alaikum </h1>
                <p id="tanggalMasehi">Memuat tanggal...</p>
            </div>
            <div class="hero-hijriah">
                <b id="tanggalHijriah">...</b>
                <!-- <span class="arab" id="bulanHijriahArab"></span> -->
            </div>
        </section>

        <!-- ===== 2. BARIS 1: jadwal sholat + progres hari ini ===== -->
        <div class="row row-cols-1 md:row-cols-2 g-4 mb-4">

            <div class="col">
                <div class="card h-100">
                    <div class="card-body">
                        <h4 class="card-title">🕌 Jadwal Sholat Hari Ini</h4>
                        <p class="card-text" id="kotaJadwal">Memuat jadwal...</p>
                        <div class="jadwal" id="jadwalSholat"></div>
                        <p class="info-berikut" id="infoBerikut"></p>
                    </div>
                </div>
            </div>

            <!-- <div class="col">
                <div class="card h-100">
                    <div class="card-body">
                        <h4 class="card-title">✅ Progres Hari Ini</h4>
                        <div class="angka-progres" id="angkaProgres">- / -</div>
                        <p class="card-text" id="teksProgres">Memuat progres...</p>
                        <div class="progres"><i id="isiProgres"></i></div>
                        <a href="target.php" class="tombol mt-2">Isi Target</a>
                    </div>
                </div>
            </div> -->

        </div>

        <!-- ===== 3. AYAT HARI INI =====
        <div class="card mb-4">
            <div class="card-body">
                <h4 class="card-title">📖 Ayat Hari Ini</h4>
                <div class="ayat-harian arab" id="ayatArab"></div>
                <p class="card-text" id="ayatArti">Memuat ayat...</p>
                <p class="sumber-ayat" id="ayatSumber"></p>
                <a href="quran.php" class="tombol tombol-terang">Baca Al-Qur'an</a>
            </div>
        </div> -->

        <!-- ===== 4. MENU CEPAT ===== -->
        <h2 class="judul-bagian">Menu Cepat</h2>
        <div class="row row-cols-2 md:row-cols-3 g-3">

            <div class="col"><a href="quran.php" class="card h-100 menu-cepat"><div class="card-body">
                <div class="ikon"></div><h5 class="card-title">Al-Qur'an</h5><p class="card-text">Baca dan dengarkan</p></div></a></div>

            <div class="col"><a href="tasbih.php" class="card h-100 menu-cepat"><div class="card-body">
                <div class="ikon"></div><h5 class="card-title">Tasbih</h5><p class="card-text">Hitung dzikirmu</p></div></a></div>

            <div class="col"><a href="target.php" class="card h-100 menu-cepat"><div class="card-body">
                <div class="ikon"></div><h5 class="card-title">Target</h5><p class="card-text">Sholat &amp; amal harian</p></div></a></div>

            <div class="col"><a href="Catatan.php" class="card h-100 menu-cepat"><div class="card-body">
                <div class="ikon"></div><h5 class="card-title">Catatan</h5><p class="card-text">Refleksi &amp; syukur</p></div></a></div>

            <div class="col"><a href="kalenderhijri.php" class="card h-100 menu-cepat"><div class="card-body">
                <div class="ikon"></div><h5 class="card-title">Kalender</h5><p class="card-text">Hijriah &amp; hari besar</p></div></a></div>

            <div class="col"><a href="quote.php" class="card h-100 menu-cepat"><div class="card-body">
                <div class="ikon"></div><h5 class="card-title">Quote</h5><p class="card-text">Penyejuk hati</p></div></a></div>

        </div>
    </div>

<script src="/asset/js/api.js"></script>
<script src="/asset/js/dashboard.js"></script>
<?php include __DIR__ . '/../includes/footer.php'; ?>