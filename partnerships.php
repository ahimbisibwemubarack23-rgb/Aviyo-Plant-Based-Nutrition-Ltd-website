<?php
require_once 'includes/header.php';
$msg = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $db = getDB();
    $stmt = $db->prepare("INSERT INTO submissions (name, email, type, message) VALUES (?, ?, 'Partnership', ?)");
    if ($stmt->execute([$_POST['org_name'], $_POST['email'], $_POST['synergy']])) {
        $msg = 'Successfully submitted to the registry.';
    }
}
?>

<div class="min-h-screen bg-white">
    <section class="bg-[#2D5A27] py-32 lg:py-52 text-white relative overflow-hidden">
        <div class="absolute inset-0 opacity-10">
            <img src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&q=80&w=2000" class="w-full h-full object-cover" alt="Network">
        </div>
        <div class="max-w-7xl mx-auto px-4 relative z-10 text-center animate-fade-in-up">
            <h1 class="text-6xl lg:text-8xl font-black brand-font mb-8"><?php echo htmlspecialchars(getSetting('partnership_title')); ?></h1>
            <p class="text-xl lg:text-2xl max-w-3xl mx-auto font-medium text-emerald-100/80 mb-12"><?php echo htmlspecialchars(getSetting('partnership_subtitle')); ?></p>
        </div>
    </section>

    <section class="py-32 bg-[#F9F6F0]">
        <div class="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-20 items-center">
            <div>
                <h2 class="text-4xl lg:text-6xl font-black brand-font text-slate-900 mb-8">Join the Registry</h2>
                <p class="text-xl text-slate-600 leading-relaxed mb-10">Scale sustainable nutrition across East Africa by joining our network of clinical partners and investors.</p>
                <div class="space-y-6">
                    <div class="flex items-center gap-4 text-emerald-700 font-bold"><i data-lucide="check-circle"></i> NGO Outreach Synergy</div>
                    <div class="flex items-center gap-4 text-emerald-700 font-bold"><i data-lucide="check-circle"></i> Clinical Trial Collaboration</div>
                    <div class="flex items-center gap-4 text-emerald-700 font-bold"><i data-lucide="check-circle"></i> Regional Logistics Hubs</div>
                </div>
            </div>
            
            <div class="bg-white p-12 rounded-[3.5rem] shadow-2xl border border-emerald-50">
                <?php if($msg): ?>
                    <div class="bg-emerald-50 text-emerald-600 p-6 rounded-2xl mb-8 font-bold"><?php echo $msg; ?></div>
                <?php endif; ?>
                <form action="partnerships.php" method="POST" class="space-y-8">
                    <div class="grid md:grid-cols-2 gap-8">
                        <input name="org_name" required placeholder="Org Name" class="w-full bg-slate-50 border border-slate-200 p-6 rounded-2xl outline-none focus:ring-4 focus:ring-emerald-500/10 font-bold">
                        <input name="email" type="email" required placeholder="Official Email" class="w-full bg-slate-50 border border-slate-200 p-6 rounded-2xl outline-none focus:ring-4 focus:ring-emerald-500/10 font-bold">
                    </div>
                    <textarea name="synergy" required placeholder="Collaboration Vision" class="w-full bg-slate-50 border border-slate-200 p-6 rounded-2xl h-40 outline-none focus:ring-4 focus:ring-emerald-500/10"></textarea>
                    <button type="submit" class="w-full bg-[#2D5A27] text-white py-6 rounded-2xl font-black text-xl hover:bg-emerald-900 transition-all shadow-xl">Apply to Registry</button>
                </form>
            </div>
        </div>
    </section>
</div>

<?php require_once 'includes/footer.php'; ?>