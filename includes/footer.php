<footer class="bg-[#1a3316] text-white pt-32 pb-16">
    <div class="max-w-7xl mx-auto px-4">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-20 mb-20">
            <div class="space-y-8">
                <div class="flex items-center gap-4">
                    <div class="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-[#2D5A27] font-black text-3xl">A</div>
                    <div class="flex flex-col">
                        <span class="text-3xl font-black brand-font leading-none">AVIYO</span>
                        <span class="text-[8px] font-black uppercase tracking-widest text-emerald-300/60 mt-1">Sustainable Growth</span>
                    </div>
                </div>
                <p class="text-emerald-100/60 text-sm leading-relaxed">Scaling clinical plant-based nutrition for a healthy East Africa through enzyme-enhanced innovation.</p>
            </div>
            
            <div>
                <h4 class="font-black brand-font text-xl mb-8">Navigation</h4>
                <ul class="space-y-4 text-sm font-bold text-emerald-100/40 uppercase tracking-widest">
                    <li><a href="about.php" class="hover:text-white transition-colors">Our Story</a></li>
                    <li><a href="products.php" class="hover:text-white transition-colors">Catalog</a></li>
                    <li><a href="partnerships.php" class="hover:text-white transition-colors">Registry</a></li>
                    <li><a href="admin/login.php" class="hover:text-white transition-colors">Staff Gateway</a></li>
                </ul>
            </div>

            <div>
                <h4 class="font-black brand-font text-xl mb-8">Contact</h4>
                <ul class="space-y-6 text-sm text-emerald-100/60">
                    <li class="flex gap-4"><i data-lucide="map-pin" size="18" class="text-emerald-400"></i> <?php echo htmlspecialchars(getSetting('contact_address')); ?></li>
                    <li class="flex gap-4"><i data-lucide="phone" size="18" class="text-emerald-400"></i> <?php echo htmlspecialchars(getSetting('contact_phone')); ?></li>
                    <li class="flex gap-4"><i data-lucide="mail" size="18" class="text-emerald-400"></i> <?php echo htmlspecialchars(getSetting('contact_email')); ?></li>
                </ul>
            </div>

            <div class="bg-emerald-950/40 p-10 rounded-[3rem] border border-white/5">
                <h4 class="font-black brand-font text-xl mb-4">Newsletter</h4>
                <p class="text-xs text-emerald-100/40 mb-6">Stay updated on clinical research and product launches.</p>
                <form class="flex gap-2">
                    <input class="bg-white/5 border border-white/10 rounded-xl px-4 py-2 w-full text-sm outline-none" placeholder="Email">
                    <button class="bg-white text-[#2D5A27] px-4 py-2 rounded-xl font-bold"><i data-lucide="send" size="16"></i></button>
                </form>
            </div>
        </div>
        <div class="pt-12 border-t border-white/5 text-[10px] font-bold uppercase tracking-widest text-emerald-100/20 text-center md:text-left flex flex-col md:flex-row justify-between">
            <span>&copy; <?php echo date('Y'); ?> Aviyo Plant-Based Nutrition Ltd.</span>
            <div class="flex gap-6 mt-4 md:mt-0">
                <a href="#">Privacy</a>
                <a href="#">Terms</a>
            </div>
        </div>
    </div>
</footer>

<!-- Aviyo Brain Chatbot UI -->
<div id="chatbot-container" class="fixed bottom-8 right-8 z-[100] flex flex-col items-end">
    <div id="chatbot-window" class="hidden bg-white w-[380px] h-[550px] rounded-[2.5rem] shadow-2xl border border-emerald-50 mb-4 overflow-hidden flex-col animate-fade-in-up">
        <div class="bg-[#2D5A27] p-6 text-white flex justify-between items-center">
            <div class="flex items-center gap-3">
                <div class="bg-white/20 p-2 rounded-xl"><i data-lucide="sparkles"></i></div>
                <div>
                    <h4 class="font-black text-sm uppercase">Aviyo Brain</h4>
                    <span class="text-[10px] opacity-60">Clinical Intelligence</span>
                </div>
            </div>
            <button id="chatbot-close"><i data-lucide="x"></i></button>
        </div>
        <div id="chatbot-messages" class="flex-grow p-6 overflow-y-auto space-y-4 bg-slate-50/50">
            <div class="flex justify-start">
                <div class="bg-white p-4 rounded-2xl text-sm font-medium border border-slate-100">Hello! Ask me about clinical diets for diabetes or plant-based milk technology.</div>
            </div>
        </div>
        <form id="chatbot-form" class="p-4 bg-white border-t border-slate-100 flex gap-3">
            <input id="chatbot-input" class="flex-grow bg-slate-50 px-4 py-3 rounded-xl outline-none text-sm font-medium focus:ring-2 focus:ring-emerald-500/20" placeholder="Ask Aviyo Brain...">
            <button class="bg-[#2D5A27] text-white p-3 rounded-xl"><i data-lucide="send" size="18"></i></button>
        </form>
    </div>
    <button id="chatbot-toggle" class="w-16 h-16 bg-[#2D5A27] text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-all border-4 border-white">
        <i data-lucide="sparkles"></i>
    </button>
</div>

<script type="module" src="assets/js/main.js"></script>
<script>
    // Lucide initialization
    lucide.createIcons();
    
    const toggle = document.getElementById('chatbot-toggle');
    const windowEl = document.getElementById('chatbot-window');
    const close = document.getElementById('chatbot-close');
    
    toggle.onclick = () => windowEl.classList.toggle('hidden');
    close.onclick = () => windowEl.classList.add('hidden');
</script>
</body>
</html>