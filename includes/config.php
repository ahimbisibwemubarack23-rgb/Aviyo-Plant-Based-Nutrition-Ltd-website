<?php
/**
 * Aviyo Platform Configuration
 * Optimized for InfinityFree PHP 8.1+
 */

// Database Credentials
define('DB_HOST', 'sql203.infinityfree.com');
define('DB_NAME', 'if0_39491037_db');
define('DB_USER', 'if0_39491037');
define('DB_PASS', 'yZgMkdyUyftgzlq');

// Site Meta
define('SITE_URL', 'https://mubarack.wuaze.com/');
define('SITE_NAME', 'Aviyo Plant-Based Nutrition Ltd');
define('ADMIN_EMAIL', 'admin@aviyo.com');

// Session Security
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

// Global Timezone
date_default_timezone_set('Africa/Kampala');
?>