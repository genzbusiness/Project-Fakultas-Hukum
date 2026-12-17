<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AdminAuthController;
use App\Http\Controllers\AdminController;
use App\Http\Controllers\PageController;

// Beranda (Homepage)
Route::get('/', [PageController::class, 'beranda'])->name('beranda');

// Tentang Kami
Route::prefix('tentang')->group(function () {
    Route::get('/sejarah', [PageController::class, 'sejarah'])->name('tentang.sejarah');
    Route::get('/profil-pimpinan', [PageController::class, 'profilPimpinan'])->name('tentang.profil-pimpinan');
    Route::get('/struktur-organisasi', [PageController::class, 'strukturOrganisasi'])->name('tentang.struktur-organisasi');
    Route::get('/akreditasi', [PageController::class, 'akreditasi'])->name('tentang.akreditasi');
});

// Akademik
Route::prefix('akademik')->group(function () {
    Route::get('/jadwal-kuliah', [PageController::class, 'jadwalKuliah'])->name('akademik.jadwal-kuliah');
    Route::get('/daftar-pembimbing', [PageController::class, 'daftarPembimbing'])->name('akademik.daftar-pembimbing');
    Route::get('/seminar-proposal', [PageController::class, 'seminarProposal'])->name('akademik.seminar-proposal');
    Route::get('/sidang-akhir', [PageController::class, 'sidangAkhir'])->name('akademik.sidang-akhir');
    Route::get('/kalender-akademik', [PageController::class, 'kalenderAkademik'])->name('akademik.kalender-akademik');
});

// Departemen / Bagian
Route::get('/departemen', [PageController::class, 'departemenIndex'])->name('departemen.index');
Route::get('/departemen/{slug}', [PageController::class, 'departemenShow'])->name('departemen.show');

// Berita & Pengumuman
Route::get('/berita', [PageController::class, 'beritaIndex'])->name('berita.index');
Route::get('/berita/{slug}', [PageController::class, 'beritaShow'])->name('berita.show');
Route::get('/pengumuman', [PageController::class, 'pengumuman'])->name('pengumuman');

// Dosen / Direktori Dosen
Route::get('/direktori-dosen', [PageController::class, 'dosenIndex'])->name('dosen.index');
Route::get('/dosen', [PageController::class, 'dosenIndex']); // Alias

// Kelas Internasional
Route::get('/kelas-internasional', [PageController::class, 'kelasInternasional'])->name('kelas-internasional');

// Karya & Prestasi
Route::get('/karya-prestasi', [PageController::class, 'karyaPrestasi'])->name('karya-prestasi');

// Unduh Dokumen (PDF)
Route::get('/dokumen', [PageController::class, 'dokumen'])->name('dokumen');

// Kontak
Route::get('/kontak', [PageController::class, 'kontak'])->name('kontak');

// Admin Authentication & Panel
Route::prefix('admin')->name('admin.')->group(function () {
    Route::get('/login', [AdminAuthController::class, 'showLogin'])->name('login');
    Route::post('/login', [AdminAuthController::class, 'login'])->name('login.post');
    Route::post('/logout', [AdminAuthController::class, 'logout'])->name('logout');

    Route::middleware('auth')->group(function () {
        Route::get('/', fn () => redirect()->route('admin.dashboard'));
        Route::get('/dashboard', [AdminController::class, 'dashboard'])->name('dashboard');
        Route::get('/profil', [AdminController::class, 'profil'])->name('profil');
        Route::get('/akademik', [AdminController::class, 'akademik'])->name('akademik');
        Route::get('/bagian', [AdminController::class, 'bagian'])->name('bagian');
        Route::get('/informasi', [AdminController::class, 'informasi'])->name('informasi');
        Route::get('/pengumuman', [AdminController::class, 'pengumuman'])->name('pengumuman');
        Route::get('/karya-prestasi', [AdminController::class, 'karyaPrestasi'])->name('karya-prestasi');
        Route::get('/dosen', [AdminController::class, 'dosen'])->name('dosen');
        Route::get('/dokumen', [AdminController::class, 'dokumen'])->name('dokumen');
        Route::get('/pesan', [AdminController::class, 'pesan'])->name('pesan');
    });
});
