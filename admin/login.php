<?php
require_once '../includes/database.php';
$error = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $db = getDB();
    $stmt = $db->prepare("SELECT * FROM users WHERE username = ?");
    $stmt->execute([$_POST['username']]);
    $user = $stmt->fetch();

    if ($user && password_verify($_POST['password'], $user['password'])) {
        $_SESSION['admin_id'] = $user['id'];
        header('Location: dashboard.php');
        exit;
    } else {
        $error = 'Invalid credentials.';
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Staff Gateway | Aviyo</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@700;800&display=swap" rel="stylesheet">
    <style>body { font-family: 'Plus Jakarta Sans', sans-serif; }</style>
</head>
<body class="bg-[#F9F6F0] min-h-screen flex items-center justify-center p-4">
    <div class="bg-white p-12 lg:p-16 rounded-[3rem] shadow-2xl border border-emerald-50 max-w-lg w-full">
        <div class="text-center mb-10">
            <div class="w-16 h-16 bg-[#2D5A27] text-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl">A</div>
            <h1 class="text-3xl font-black text-slate-900">CMS Gateway</h1>
        </div>
        
        <?php if($error): ?>
            <div class="bg-red-50 text-red-600 p-4 rounded-xl text-xs font-bold mb-8"><?php echo $error; ?></div>
        <?php endif; ?>

        <form action="login.php" method="POST" class="space-y-6">
            <input name="username" required placeholder="Staff ID" class="w-full bg-slate-50 border border-slate-200 p-6 rounded-2xl outline-none focus:ring-4 focus:ring-emerald-500/10 font-bold">
            <input name="password" type="password" required placeholder="Security Key" class="w-full bg-slate-50 border border-slate-200 p-6 rounded-2xl outline-none focus:ring-4 focus:ring-emerald-500/10 font-bold">
            <button type="submit" class="w-full bg-[#2D5A27] text-white py-6 rounded-2xl font-black text-xl hover:bg-emerald-900 transition-all shadow-xl">Initialize Access</button>
        </form>
        
        <p class="text-center mt-10 text-[10px] font-bold text-slate-300 uppercase tracking-widest">&copy; Aviyo Infrastructure Registry</p>
    </div>
</body>
</html>