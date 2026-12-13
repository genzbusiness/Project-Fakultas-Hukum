<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;

class PageController extends Controller
{
    public function beranda()
    {
        return Inertia::render('Beranda');
    }

    public function sejarah()
    {
        return Inertia::render('Tentang/Sejarah');
    }

    public function profilPimpinan()
    {
        return Inertia::render('Tentang/ProfilPimpinan');
    }

    public function strukturOrganisasi()
    {
        return Inertia::render('Tentang/StrukturOrganisasi');
    }

    public function akreditasi()
    {
        return Inertia::render('Tentang/Akreditasi');
    }

    public function jadwalKuliah()
    {
        return Inertia::render('Akademik/JadwalKuliah');
    }

    public function daftarPembimbing()
    {
        return Inertia::render('Akademik/DaftarPembimbing');
    }

    public function seminarProposal()
    {
        return Inertia::render('Akademik/SeminarProposal');
    }

    public function sidangAkhir()
    {
        return Inertia::render('Akademik/SidangAkhir');
    }

    public function kalenderAkademik()
    {
        return Inertia::render('Akademik/KalenderAkademik');
    }

    public function departemenIndex()
    {
        return Inertia::render('Departemen/Index');
    }

    public function departemenShow($slug)
    {
        return Inertia::render('Departemen/Show', [
            'slug' => $slug,
        ]);
    }

    public function beritaIndex()
    {
        return Inertia::render('Berita/Index');
    }

    public function beritaShow($slug)
    {
        return Inertia::render('Berita/Show', [
            'slug' => $slug,
        ]);
    }

    public function dosenIndex()
    {
        return Inertia::render('Dosen/Index');
    }

    public function kelasInternasional()
    {
        return Inertia::render('KelasInternasional');
    }

    public function karyaPrestasi()
    {
        return Inertia::render('KaryaPrestasi');
    }

    public function pengumuman()
    {
        return Inertia::render('Pengumuman');
    }

    public function dokumen()
    {
        return Inertia::render('Dokumen');
    }

    public function kontak()
    {
        return Inertia::render('Kontak');
    }
}
