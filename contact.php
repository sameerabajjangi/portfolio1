<?php


header('Content-Type: application/json');


require_once 'db_config.php';

// ── 1. Only allow POST ──────────────────────────────────────
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(['success' => false, 'message' => 'Invalid request method.']);
    exit;
}

// ── 2. Get & sanitize inputs ────────────────────────────────
$name    = trim(htmlspecialchars($_POST['name']    ?? '', ENT_QUOTES, 'UTF-8'));
$email   = trim(htmlspecialchars($_POST['email']   ?? '', ENT_QUOTES, 'UTF-8'));
$message = trim(htmlspecialchars($_POST['message'] ?? '', ENT_QUOTES, 'UTF-8'));

// ── 3. Server-side validation ───────────────────────────────
if (empty($name)) {
    echo json_encode(['success' => false, 'message' => 'Name is required.']);
    exit;
}
if (strlen($name) > 100) {
    echo json_encode(['success' => false, 'message' => 'Name is too long (max 100 characters).']);
    exit;
}
if (empty($email)) {
    echo json_encode(['success' => false, 'message' => 'Email is required.']);
    exit;
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    echo json_encode(['success' => false, 'message' => 'Please enter a valid email address.']);
    exit;
}
if (empty($message)) {
    echo json_encode(['success' => false, 'message' => 'Message is required.']);
    exit;
}
if (strlen($message) < 10) {
    echo json_encode(['success' => false, 'message' => 'Message must be at least 10 characters.']);
    exit;
}

$conn = getConnection();

$stmt = $conn->prepare(
    "INSERT INTO messages (name, email, message, sent_at)
     VALUES (?, ?, ?, NOW())"
);

if (!$stmt) {
    echo json_encode(['success' => false, 'message' => 'Server error. Please try again later.']);
    $conn->close();
    exit;
}

// Bind parameters: s = string
$stmt->bind_param('sss', $name, $email, $message);

if ($stmt->execute()) {
    // ✅ Success
    echo json_encode([
        'success' => true,
        'message' => "Message received, {$name}! I'll get back to you soon."
    ]);
} else {
    // ❌ DB insert failed
    echo json_encode([
        'success' => false,
        'message' => 'Failed to save your message. Please try again.'
    ]);
}

$stmt->close();
$conn->close();
?>
