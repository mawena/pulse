<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <meta name="theme-color" content="#F7F7F8" media="(prefers-color-scheme: light)">
    <meta name="theme-color" content="#0E0E10" media="(prefers-color-scheme: dark)">
    <meta name="description" content="MawenaPulse : les signes vitaux de votre serveur, en direct. Accès réservé.">
    <meta name="robots" content="noindex, nofollow">

    <title>{{ config('app.name', 'MawenaPulse') }}</title>

    <link rel="icon" type="image/svg+xml" href="/favicon.svg">
    <link rel="icon" href="/favicon.ico" sizes="48x48">
    <link rel="apple-touch-icon" href="/apple-touch-icon.png">
    <link rel="manifest" href="/manifest.webmanifest">

    <meta property="og:type" content="website">
    <meta property="og:site_name" content="MawenaPulse">
    <meta property="og:title" content="MawenaPulse">
    <meta property="og:description" content="Les signes vitaux de votre serveur, en direct. Accès réservé.">
    <meta property="og:image" content="{{ url('/og.png') }}">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="MawenaPulse">
    <meta name="twitter:description" content="Les signes vitaux de votre serveur, en direct. Accès réservé.">
    <meta name="twitter:image" content="{{ url('/og.png') }}">

    <script>window.portierActif = @json((bool) config('services.portier.actif'))</script>
    @vite(['resources/js/app.js'])
</head>
<body>
    <div id="app"></div>
</body>
</html>
