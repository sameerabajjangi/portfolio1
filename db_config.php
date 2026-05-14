<?php

define('DB_HOST', 'localhost');
define('DB_USER', 'root');   // default XAMPP username
define('DB_PASS', '');       // default XAMPP password is empty
define('DB_NAME', 'bss_portfolio');

function getConnection() {
    $conn = new mysqli(DB_HOST, DB_USER, DB_PASS, DB_NAME);

    if ($conn->connect_error) {
        // Return JSON error and stop — don't show raw PHP errors
        http_response_code(500);
        die(json_encode([
            'success' => false,
            'message' => 'Database connection failed. Check XAMPP MySQL is running.'
        ]));
    }

    $conn->set_charset('utf8mb4');
    return $conn;
}
?>
