<?php
require_once 'includes/header.php';
$db = getDB();

$heroTitle = getSetting('hero_title', 'Plant-Based Milk Built for Africa');
$heroSubtitle = getSetting('hero_subtitle', 'Aviyo is revolutionizing Ugandan food systems through sustainable, enzyme-enhanced nutrition.');
$products = $db->query("SELECT * FROM products ORDER BY sort_order LIMIT 3")->fetchAll();
?>

<!-- Hero -->
<section class="relative h-[90vh] flex items-center overflow-hidden">
    <div class="absolute inset-0 z-0">
        <img src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=2000" class="w-full h-full object-cover" alt="Hero">
        <div class="absolute inset-0 bg-gradient-to-r from-emerald-950/80 to-transparent"></div>
    </div>
    <div class="max-w-7xl mx-auto px-4 lg:px-8 relative z-10 text-white animate-fade-in-up">
        <div class="max-w-2xl">
            <h1 class="text-6xl lg:text-8xl font-black brand-font mb-8 leading-tight"><?php echo htmlspecialchars($heroTitle); ?></h1>
            <p class="text-xl lg:text-2xl font-medium mb-12 opacity-90 leading-relaxed"><?php echo htmlspecialchars($heroSubtitle); ?></p>
            <div class="flex flex-wrap gap-6">
                <a href="products.php" class="bg-white text-[#2D5A27] px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-sm hover:scale-105 transition-all shadow-2xl">Explore Innovation</a>
                <a href="partnerships.php" class="bg-emerald-600/20 backdrop-blur border border-white/20 px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-sm hover:bg-emerald-600 transition-all">Join Registry</a>
            </div>
        </div>
    </div>
</section>

<!-- Impact Stats -->
<section class="py-24 bg-white">
    <div class="max-w-7xl mx-auto px-4 grid grid-cols-2 lg:grid-cols-4 gap-12 text-center">
        <div>
            <div class="text-5xl font-black text-[#2D5A27] brand-font mb-2">100K+</div>
            <div class="text-[10px] font-bold uppercase tracking-widest text-slate-400">Consumers Targeted</div>
        </div>
        <div>
            <div class="text-5xl font-black text-[#2D5A27] brand-font mb-2">850+</div>
            <div class="text-[10px] font-bold uppercase tracking-widest text-slate-400">Farmers Trained</div>
        </div>
        <div>
            <div class="text-5xl font-black text-[#2D5A27] brand-font mb-2">12Mo</div>
            <div class="text-[10px] font-bold uppercase tracking-widest text-slate-400">Shelf Stability</div>
        </div>
        <div>
            <div class="text-5xl font-black text-[#2D5A27] brand-font mb-2">30%</div>
            <div class="text-[10px] font-bold uppercase tracking-widest text-slate-400">CO2 Reduction</div>
        </div>
    </div>
</section>

<!-- Featured Catalog -->
<section class="py-32 bg-[#F9F6F0]">
    <div class="max-w-7xl mx-auto px-4">
        <h2 class="text-4xl lg:text-6xl font-black brand-font text-slate-900 mb-20">Clinical Innovations</h2>
        <div class="grid md:grid-cols-3 gap-12">
            <?php if (empty($products)): ?>
                <div class="col-span-3 text-center py-20 bg-white rounded-3xl border border-dashed text-slate-400">Initialize catalog in admin.</div>
            <?php else: ?>
                <?php foreach($products as $p): ?>
                <div class="bg-white rounded-[3rem] overflow-hidden shadow-xl border border-emerald-50 group hover-lift animate-fade-in-up">
                    <img src="<?php echo htmlspecialchars($p['image_url']); ?>" class="w-full h-80 object-cover" alt="Product">
                    <div class="p-10">
                        <span class="text-[10px] font-black uppercase text-emerald-600 tracking-widest"><?php echo htmlspecialchars($p['category']); ?></span>
                        <h3 class="text-2xl font-black text-slate-900 mt-2 mb-4"><?php echo htmlspecialchars($p['name']); ?></h3>
                        <p class="text-slate-500 text-sm font-medium leading-relaxed"><?php echo htmlspecialchars($p['description']); ?></p>
                    </div>
                </div>
                <?php endforeach; ?>
            <?php endif; ?>
        </div>
    </div>
</section>

<?php require_once 'includes/footer.php'; ?>