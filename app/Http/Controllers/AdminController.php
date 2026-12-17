<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use Inertia\Response;

class AdminController extends Controller
{
    public function dashboard(): Response
    {
        return Inertia::render('Admin/Dashboard');
    }

    public function profil(): Response
    {
        return Inertia::render('Admin/Profil');
    }

    public function akademik(): Response
    {
        return Inertia::render('Admin/Section', ['section' => 'akademik']);
    }

    public function bagian(): Response
    {
        return Inertia::render('Admin/Section', ['section' => 'bagian']);
    }

    public function informasi(): Response
    {
        return Inertia::render('Admin/Section', ['section' => 'informasi']);
    }

    public function pengumuman(): Response
    {
        return Inertia::render('Admin/Section', ['section' => 'pengumuman']);
    }

    public function karyaPrestasi(): Response
    {
        return Inertia::render('Admin/Section', ['section' => 'karya-prestasi']);
    }

    public function dosen(): Response
    {
        return Inertia::render('Admin/Section', ['section' => 'dosen']);
    }

    public function dokumen(): Response
    {
        return Inertia::render('Admin/Section', ['section' => 'dokumen']);
    }

    public function pesan(): Response
    {
        return Inertia::render('Admin/Section', ['section' => 'pesan']);
    }
}
