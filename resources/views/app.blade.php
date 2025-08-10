<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">

        <!-- Meta tags -->
        <meta property="title" content="{{ (isset($page['props']['event']['title'])) ? ($page['props']['event']['title']) : 'Cyclish - Shop custom sports jerseys at Cyclish' }}"/>
        <meta property="description" content="{{ (isset($page['props']['event']['description'])) ? $page['props']['event']['description'] : 'Shop at Cyclish for top-quality, personalized football jerseys in Nairobi, Mombasa, Kisumu, Kenya. Buy anime football jerseys at the best jersey shop in Kenya and Africa. Fast delivery. We have cotton custom anime jerseys that will suit your style. The best jersey store in Nairobi, Kenya' }}"/>
        <meta name="google-adsense-account" content="ca-pub-8844802609039472">
        <meta name="author" content="author name"/>
            @if(isset($page['props']['event']))
            <!-- twitter -->
                <meta name="twitter:card"
                    content="{{ (isset($page['props']['event']['card'])) ? $page['props']['event']['card'] : 'summary' }}"/>
                <meta name="twitter:site" content="@sitename"/>
            <!-- FB -->
                <meta property="og:title"
                    content="{{ (isset($page['props']['event']['title'])) ? ($page['props']['event']['title']) : 'Cyclish - Shop custom anime jerseys in Nairobi, Kenya' }}"/>
                <meta property="og:description"
                    content="{{ (isset($page['props']['event']['description'])) ? $page['props']['event']['description'] : 'Shop at Cyclish for top-quality, personalized football jerseys in Nairobi, Mombasa, Kisumu, Kenya. Buy anime football jerseys at the best jersey shop in Kenya and Africa. Fast delivery. We have cotton custom anime jerseys that will suit your style. The best jersey store in Nairobi, Kenya' }}"/>
                <meta property="og:image"
                    content="{{  (isset($page['props']['event']['image'])) ? $page['props']['event']['image'] : asset('custom-jerseys-og-image.png') }}"/>
            @endif
        <meta property="og:url" content="{{ url()->current() }}"/>


        <!-- Fonts -->
        <link rel="preconnect" href="https://fonts.bunny.net">
        <link href="https://fonts.bunny.net/css?family=figtree:400,500,600&display=swap" rel="stylesheet" />
        <link rel="preconnect" href="https://fonts.googleapis.com">
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
        <link href="https://fonts.googleapis.com/css2?family=Exo+2:ital,wght@0,100..900;1,100..900&display=swap" rel="stylesheet">
        <!-- Scripts -->
        @routes
        @viteReactRefresh
        @vite(['resources/js/app.jsx', "resources/js/Pages/{$page['component']}.jsx"])
        @inertiaHead
    </head>
    <body class="">
        @inertia
    </body>
</html>
