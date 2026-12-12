<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;

class PageController extends Controller
{
    public function beranda()
    {
        return Inertia::render('Beranda', [
            'stats' => [
                ['number' => '2.500+', 'label' => 'Mahasiswa Aktif', 'icon' => 'users'],
                ['number' => '85+', 'label' => 'Dosen Berkualitas', 'icon' => 'academic'],
                ['number' => '3', 'label' => 'Jenjang Studi (S1, S2, S3)', 'icon' => 'degree'],
                ['number' => 'Unggul', 'label' => 'Akreditasi BAN-PT', 'icon' => 'badge'],
            ],
            'berita' => [
                [
                    'id' => 1,
                    'title' => 'Fakultas Hukum USK Jalin Kerjasama Strategis dengan Mahkamah Konstitusi RI',
                    'slug' => 'kerjasama-strategis-mahkamah-konstitusi-ri',
                    'excerpt' => 'Kolaborasi peningkatan riset konstitusi, peradilan semu (moot court), dan kuliah umum berkala bagi mahasiswa FH USK.',
                    'date' => '20 November 2026',
                    'category' => 'Akademik',
                    'author' => 'Humas FH USK',
                ],
                [
                    'id' => 2,
                    'title' => 'Delegasi FH USK Raih Juara 1 National Moot Court Competition 2026',
                    'slug' => 'delegasi-fh-usk-raih-juara-1-nmcc-2026',
                    'excerpt' => 'Tim mahasiswa Fakultas Hukum Universitas Syiah Kuala berhasil menorehkan prestasi gemilang di tingkat nasional.',
                    'date' => '15 November 2026',
                    'category' => 'Prestasi',
                    'author' => 'BEM FH USK',
                ],
                [
                    'id' => 3,
                    'title' => 'Kuliah Umum Internasional: Perkembangan Hukum Laut Internasional di Kawasan Malaka',
                    'slug' => 'kuliah-umum-hukum-laut-internasional',
                    'excerpt' => 'Menghadirkan pakar maritim dari National University of Singapore untuk mahasiswa Kelas Internasional FH USK.',
                    'date' => '10 November 2026',
                    'category' => 'Kelas Internasional',
                    'author' => 'Prodi Ilmu Hukum',
                ],
                [
                    'id' => 4,
                    'title' => 'Sosialisasi Pencegahan Tindak Pidana Korupsi bersama KPK RI di AAC Dayan Dawood',
                    'slug' => 'sosialisasi-pencegahan-tipikor-kpk-ri',
                    'excerpt' => 'Edukasi integritas dan budaya antikorupsi bagi seluruh civitas akademika dan mahasiswa baru.',
                    'date' => '5 November 2026',
                    'category' => 'Kemahasiswaan',
                    'author' => 'Humas FH USK',
                ],
                [
                    'id' => 5,
                    'title' => 'Pendaftaran Program Pertukaran Mahasiswa Merdeka (PMM) Semester Genap Dibuka',
                    'slug' => 'pendaftaran-pmm-semester-genap',
                    'excerpt' => 'Bagi mahasiswa semester 4 dan 6 yang berminat mengikuti perkuliahan di fakultas hukum mitra se-Indonesia.',
                    'date' => '1 November 2026',
                    'category' => 'Pengumuman',
                    'author' => 'Subbag Pendidikan',
                ],
                [
                    'id' => 6,
                    'title' => 'Pelatihan Legal Drafting dan Advokasi Hukum bagi Mahasiswa Tingkat Akhir',
                    'slug' => 'pelatihan-legal-drafting-advokasi-hukum',
                    'excerpt' => 'Mempersiapkan lulusan yang cakap dalam penyusunan kontrak perdata dan regulasi pemerintahan.',
                    'date' => '28 Oktober 2026',
                    'category' => 'Pelatihan',
                    'author' => 'Laboratorium Hukum',
                ],
            ],
            'testimoni' => [
                [
                    'id' => 1,
                    'name' => 'Cut Nanda Soraya, S.H., LL.M.',
                    'angkatan' => 'Alumni 2017',
                    'jabatan' => 'Diplomat Muda di Kementerian Luar Negeri RI',
                    'quote' => 'Kuliah di FH USK membuka wawasan hukum global dan memberikan dasar analitis yang kuat untuk berkiprah di panggung diplomasi internasional.',
                ],
                [
                    'id' => 2,
                    'name' => 'M. Rizky Alamsyah, S.H.',
                    'angkatan' => 'Alumni 2019',
                    'jabatan' => 'Hakim Pengadilan Negeri',
                    'quote' => 'Nilai integritas, dedikasi dosen, serta fasilitas peradilan semu di FH USK sangat membantu membentuk karakter penegak hukum yang adil.',
                ],
                [
                    'id' => 3,
                    'name' => 'Rahmatul Husna, S.H.',
                    'angkatan' => 'Alumni 2020',
                    'jabatan' => 'Senior Associate Legal Counsel di BUMN Energi',
                    'quote' => 'Pendidikan hukum di USK mengajarkan kita tidak hanya teori teks pasal, tetapi bagaimana hukum hidup dan membawa keadilan bagi masyarakat.',
                ],
            ]
        ]);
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
