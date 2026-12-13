<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="description" content="Portal resmi Fakultas Hukum Universitas Syiah Kuala (FH USK), Banda Aceh. Informasi akademik, profil pimpinan, program studi, berita, dan kemitraan.">
    <meta name="theme-color" content="#7f1d1d">
    <meta property="og:type" content="website">
    <meta property="og:site_name" content="Fakultas Hukum Universitas Syiah Kuala">
    <meta property="og:title" content="Fakultas Hukum Universitas Syiah Kuala — FH USK">
    <meta property="og:description" content="Portal resmi Fakultas Hukum Universitas Syiah Kuala (FH USK), Banda Aceh. Informasi akademik, profil pimpinan, program studi, berita, dan kemitraan.">
    <meta property="og:image" content="{{ asset('images/fh-building.webp') }}">
    <title>Fakultas Hukum Universitas Syiah Kuala — FH USK</title>
    <link rel="icon" type="image/png" href="/images/logo-fh-putih.png">
    <link rel="preconnect" href="https://fonts.bunny.net">
    <link href="https://fonts.bunny.net/css?family=inter:300,400,500,600,700,800|playfair-display:400,500,600,700,800,900" rel="stylesheet" />
    @viteReactRefresh
    @vite(['resources/css/app.css', 'resources/js/app.jsx'])
    @inertiaHead
</head>
<body class="font-sans antialiased bg-ivory text-primary-900">
    @inertia
</body>
</html>
