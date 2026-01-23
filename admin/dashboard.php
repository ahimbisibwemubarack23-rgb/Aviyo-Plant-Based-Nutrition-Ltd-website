<?php
require_once '../includes/database.php';
if (!isset($_SESSION['admin_id'])) { header('Location: login.php'); exit; }

$db = getDB();
$submissions = $db->query("SELECT * FROM submissions ORDER BY created_at DESC")->fetchAll();
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Aviyo | Dashboard</title>
    <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-slate-50 min-h-screen font-sans">
    <div class="flex">
        <!-- Sidebar -->
        <div class="w-64 bg-[#1a3316] min-h-screen text-white p-8">
            <div class="text-2xl font-black mb-12">AVIYO CMS</div>
            <nav class="space-y-4 font-bold text-emerald-100/60 text-sm">
                <a href="dashboard.php" class="block text-white">Inbox</a>
                <a href="settings.php" class="block hover:text-white">Site Content</a>
                <a href="logout.php" class="block hover:text-white pt-8">Logout</a>
            </nav>
        </div>

        <!-- Main -->
        <div class="flex-grow p-12">
            <h1 class="text-4xl font-black mb-12">Inquiry Registry</h1>
            
            <div class="bg-white rounded-[2rem] shadow-xl overflow-hidden border border-slate-200">
                <table class="w-full text-left">
                    <thead class="bg-slate-50">
                        <tr class="text-[10px] font-black uppercase text-slate-400">
                            <th class="px-8 py-6">Sender</th>
                            <th class="px-8 py-6">Type</th>
                            <th class="px-8 py-6">Message</th>
                            <th class="px-8 py-6">Date</th>
                        </tr>
                    </thead>
                    <tbody>
                        <?php foreach($submissions as $s): ?>
                        <tr class="border-t border-slate-50 hover:bg-slate-50 transition-all">
                            <td class="px-8 py-6 font-bold"><?php echo htmlspecialchars($s['name']); ?><br><span class="text-xs font-normal text-slate-400"><?php echo htmlspecialchars($s['email']); ?></span></td>
                            <td class="px-8 py-6"><span class="px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full text-[10px] font-black uppercase"><?php echo $s['type']; ?></span></td>
                            <td class="px-8 py-6 text-sm text-slate-500 italic">"<?php echo htmlspecialchars($s['message']); ?>"</td>
                            <td class="px-8 py-6 text-xs text-slate-400"><?php echo $s['created_at']; ?></td>
                        </tr>
                        <?php endforeach; ?>
                    </tbody>
                </table>
            </div>
        </div>
    </div>
</body>
</html>