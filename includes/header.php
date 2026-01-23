<?php require_once 'database.php'; ?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?php echo getSetting('site_name', 'Aviyo'); ?> | Clinical Nutrition Uganda</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://unpkg.com/lucide@latest"></script>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Playfair+Display:ital,wght@0,700;0,900;1,700&display=swap" rel="stylesheet">
    <style>
        :root { --aviyo-green: #2D5A27; --aviyo-earth: #5D4037; --aviyo-cream: #F9F6F0; }
        body { font-family: 'Plus Jakarta Sans', sans-serif; scroll-behavior: smooth; }
        h1, h2, h3, .brand-font { font-family: 'Playfair Display', serif; }
        @keyframes fadeInUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fade-in-up { animation: fadeInUp 0.6s ease-out forwards; }
        .hover-lift:hover { transform: translateY(-5px); transition: all 0.3s ease; }
        .glass { background: rgba(255, 255, 255, 0.9); backdrop-filter: blur(10px); }
    </style>
</head>
<body class="bg-white text-slate-900 selection:bg-emerald-500 selection:text-white overflow-x-hidden">

<nav class="bg-white/95 backdrop-blur-md sticky top-0 z-50 border-b border-emerald-50 shadow-sm">
    <div class="max-w-7xl mx-auto px-4 lg:px-8 py-4 flex justify-between items-center">
        <a href="index.php" class="flex items-center gap-3 group">
            <div class="w-12 h-12 bg-[#2D5A27] rounded-xl flex items-center justify-center text-white font-black text-3xl shadow-lg">A</div>
            <div class="flex flex-col">
                <span class="text-2xl font-black brand-font text-[#2D5A27] leading-none">AVIYO</span>
                <span class="text-[9px] font-bold uppercase tracking-widest text-emerald-800/60 mt-1">Plant Nutrition</span>
            </div>
        </a>

        <div class="hidden lg:flex items-center gap-8 font-bold text-slate-500 text-sm">
            <a href="index.php" class="hover:text-emerald-700 transition-colors">Home</a>
            <a href="about.php" class="hover:text-emerald-700 transition-colors">About</a>
            <a href="products.php" class="hover:text-emerald-700 transition-colors">Innovation</a>
            <a href="blog.php" class="hover:text-emerald-700 transition-colors">Journal</a>
            <a href="partnerships.php" class="hover:text-emerald-700 transition-colors">Registry</a>
            <a href="contact.php" class="hover:text-emerald-700 transition-colors">Contact</a>
            <a href="partnerships.php" class="bg-[#2D5A27] text-white px-6 py-2 rounded-full hover:bg-emerald-800 transition-all shadow-lg">Partner Hub</a>
        </div>

        <button class="lg:hidden text-[#2D5A27]" onclick="document.getElementById('mobile-menu').classList.toggle('hidden')">
            <i data-lucide="menu"></i>
        </button>
    </div>
    
    <div id="mobile-menu" class="hidden lg:hidden bg-white border-t border-emerald-50 p-6 flex flex-col gap-4 font-bold">
        <a href="index.php">Home</a>
        <a href="about.php">About</a>
        <a href="products.php">Innovation</a>
        <a href="partnerships.php">Registry</a>
        <a href="contact.php" class="bg-[#2D5A27] text-white p-4 rounded-xl text-center">Contact Us</a>
    </div>
</nav>
