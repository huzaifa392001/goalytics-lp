<?php
/**
 * Goalytics Contact Form Mailer
 * Place in the same directory as index.html on your PHP host (e.g. landing/contact.php).
 */

// ── Config ──────────────────────────────────────────────────
$TO      = 'alishahzar@digitalgravity.ae';
$FROM    = 'info@goalytics.io';
$ORIGIN  = 'https://goalytics.io'; // Change to your live origin (include https://www. if you use www)
// ────────────────────────────────────────────────────────────

header('Content-Type: application/json');

// CORS — only allow requests from your own domain
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin === $ORIGIN || strpos($origin, 'localhost') !== false || strpos($origin, '127.0.0.1') !== false) {
    header("Access-Control-Allow-Origin: $origin");
}
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

// Handle preflight
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

// Only accept POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed.']);
    exit;
}

// Parse JSON body
$raw  = file_get_contents('php://input');
$data = json_decode($raw, true);

if (!$data) {
    // Fallback: try form-encoded
    $data = $_POST;
}

// ── Sanitize inputs ──────────────────────────────────────────
function clean($val) {
    return htmlspecialchars(strip_tags(trim($val ?? '')), ENT_QUOTES, 'UTF-8');
}

$name    = clean($data['name']    ?? '');
$email   = clean($data['email']   ?? '');
$company = clean($data['company'] ?? '');
$role    = clean($data['role']    ?? 'Not specified');
$size    = clean($data['size']    ?? 'Not specified');
$message = clean($data['message'] ?? 'No message provided.');

// ── Validate ────────────────────────────────────────────────
$errors = [];
if (empty($name))    $errors[] = 'Name is required.';
if (empty($email))   $errors[] = 'Email is required.';
if (!filter_var(html_entity_decode($email), FILTER_VALIDATE_EMAIL)) $errors[] = 'Invalid email address.';
if (empty($company)) $errors[] = 'Company name is required.';

if (!empty($errors)) {
    http_response_code(422);
    echo json_encode(['success' => false, 'message' => implode(' ', $errors)]);
    exit;
}

// ── Build email ──────────────────────────────────────────────
$subject = "Goalytics Demo Request — $company";

$html_body = "
<!DOCTYPE html>
<html>
<head>
<meta charset='UTF-8'>
<style>
  body { font-family: 'Inter', Arial, sans-serif; background: #f4f7fb; margin: 0; padding: 32px 16px; }
  .card { background: #ffffff; border-radius: 12px; max-width: 580px; margin: 0 auto; overflow: hidden; box-shadow: 0 4px 24px rgba(0,0,0,0.08); }
  .header { background: #1C2C44; padding: 32px 36px; }
  .header h1 { color: #ffffff; font-size: 22px; margin: 0 0 4px; letter-spacing: -0.3px; }
  .header p { color: #9CBBDD; font-size: 13px; margin: 0; }
  .body { padding: 32px 36px; }
  .field { margin-bottom: 20px; border-bottom: 1px solid #E5EEF7; padding-bottom: 20px; }
  .field:last-of-type { border-bottom: none; margin-bottom: 0; padding-bottom: 0; }
  .label { font-size: 11px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: #437AB4; margin-bottom: 6px; }
  .value { font-size: 15px; color: #1C2C44; line-height: 1.6; }
  .message-box { background: #F4F7FB; border-radius: 8px; padding: 16px; font-size: 14px; color: #405B78; line-height: 1.7; margin-top: 8px; }
  .footer { background: #F4F7FB; padding: 20px 36px; text-align: center; font-size: 12px; color: #9CBBDD; border-top: 1px solid #E5EEF7; }
  .badge { display: inline-block; background: #E5EEF7; color: #437AB4; border-radius: 100px; padding: 4px 12px; font-size: 12px; font-weight: 600; }
</style>
</head>
<body>
<div class='card'>
  <div class='header'>
    <h1>📅 New Demo Request</h1>
    <p>Submitted via goalytics.io contact form</p>
  </div>
  <div class='body'>
    <div class='field'>
      <div class='label'>Full Name</div>
      <div class='value'>$name</div>
    </div>
    <div class='field'>
      <div class='label'>Email Address</div>
      <div class='value'><a href='mailto:$email' style='color:#437AB4;'>$email</a></div>
    </div>
    <div class='field'>
      <div class='label'>Company</div>
      <div class='value'>$company</div>
    </div>
    <div class='field'>
      <div class='label'>Role</div>
      <div class='value'><span class='badge'>$role</span></div>
    </div>
    <div class='field'>
      <div class='label'>Organization Size</div>
      <div class='value'><span class='badge'>$size</span></div>
    </div>
    <div class='field'>
      <div class='label'>Message</div>
      <div class='message-box'>$message</div>
    </div>
  </div>
  <div class='footer'>
    Goalytics &mdash; goalytics.io &nbsp;&bull;&nbsp; This email was sent automatically.
  </div>
</div>
</body>
</html>
";

$plain_body =
"NEW DEMO REQUEST — GOALYTICS
==============================
Name:              $name
Email:             $email
Company:           $company
Role:              $role
Organization Size: $size
==============================
Message:
$message
==============================
Sent via goalytics.io contact form";

// ── Headers ──────────────────────────────────────────────────
$boundary = md5(uniqid(rand(), true));

$headers  = "From: Goalytics <$FROM>\r\n";
$headers .= "Reply-To: $name <" . html_entity_decode($email) . ">\r\n";
$headers .= "MIME-Version: 1.0\r\n";
$headers .= "Content-Type: multipart/alternative; boundary=\"$boundary\"\r\n";
$headers .= "X-Mailer: PHP/" . phpversion() . "\r\n";

$body  = "--$boundary\r\n";
$body .= "Content-Type: text/plain; charset=UTF-8\r\n\r\n";
$body .= $plain_body . "\r\n\r\n";
$body .= "--$boundary\r\n";
$body .= "Content-Type: text/html; charset=UTF-8\r\n\r\n";
$body .= $html_body . "\r\n\r\n";
$body .= "--$boundary--";

// ── Send ─────────────────────────────────────────────────────
$sent = mail($TO, $subject, $body, $headers);

if ($sent) {
    // Auto-reply to the submitter
    $reply_subject = "We received your demo request — Goalytics";
    $reply_html = "
<!DOCTYPE html>
<html>
<head><meta charset='UTF-8'>
<style>
  body { font-family: Arial, sans-serif; background: #f4f7fb; margin: 0; padding: 32px 16px; }
  .card { background: #fff; border-radius: 12px; max-width: 520px; margin: 0 auto; overflow: hidden; box-shadow: 0 4px 24px rgba(0,0,0,0.08); }
  .header { background: #1C2C44; padding: 32px 36px; text-align: center; }
  .header h1 { color: #fff; font-size: 22px; margin: 0 0 8px; }
  .header p { color: #9CBBDD; font-size: 14px; margin: 0; }
  .body { padding: 32px 36px; color: #1C2C44; font-size: 15px; line-height: 1.7; }
  .cta { display: block; background: #437AB4; color: #fff !important; text-align: center; padding: 14px 28px; border-radius: 10px; text-decoration: none; font-weight: 700; margin: 28px 0; }
  .footer { background: #F4F7FB; padding: 20px 36px; text-align: center; font-size: 12px; color: #9CBBDD; border-top: 1px solid #E5EEF7; }
</style>
</head>
<body>
<div class='card'>
  <div class='header'>
    <h1>You're on the list! 🎉</h1>
    <p>Thanks for reaching out to Goalytics</p>
  </div>
  <div class='body'>
    <p>Hi $name,</p>
    <p>Thanks for your interest in Goalytics. We've received your demo request and our team will be in touch within <strong>24 hours</strong> to schedule your personalized walkthrough.</p>
    <p>In the meantime, feel free to explore what Goalytics can do for <strong>$company</strong>.</p>
    <a href='https://goalytics.io' class='cta'>Explore Goalytics →</a>
    <p style='color:#9CBBDD; font-size:13px;'>Questions? Reply to this email or reach us at <a href='mailto:info@goalytics.io' style='color:#437AB4;'>info@goalytics.io</a></p>
  </div>
  <div class='footer'>© 2026 Goalytics. All rights reserved.</div>
</div>
</body>
</html>";

    $reply_headers  = "From: Goalytics <$FROM>\r\n";
    $reply_headers .= "MIME-Version: 1.0\r\n";
    $reply_headers .= "Content-Type: text/html; charset=UTF-8\r\n";
    mail(html_entity_decode($email), $reply_subject, $reply_html, $reply_headers);

    echo json_encode(['success' => true, 'message' => 'Your request has been sent successfully!']);
} else {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Mail could not be sent. Please try again or email us directly at info@goalytics.io']);
}
