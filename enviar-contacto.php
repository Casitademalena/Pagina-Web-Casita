<?php
/**
 * Envio del formulario de contacto.
 * Destino: buzon Hostinger info@lacasitademalena.com.co
 *
 * De (From) = buzon del colegio (obligatorio para SPF/entregabilidad).
 * Responder a (Reply-To) = correo del visitante del formulario.
 */
declare(strict_types=1);

const TO_EMAIL   = 'info@lacasitademalena.com.co';
const TO_NAME    = 'Colegio La Casita de Malena';
const FROM_EMAIL = 'info@lacasitademalena.com.co';
const FROM_NAME  = 'Web La Casita de Malena';

function redirect_with(string $status): void {
    header('Location: contacto.html?estado=' . urlencode($status));
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    redirect_with('metodo');
}

if (!empty($_POST['empresa'] ?? '')) {
    redirect_with('ok');
}

$nombre   = trim((string)($_POST['nombre'] ?? ''));
$asunto   = trim((string)($_POST['asunto'] ?? ''));
$email    = trim((string)($_POST['email'] ?? ''));
$telefono = trim((string)($_POST['telefono'] ?? ''));
$mensaje  = trim((string)($_POST['mensaje'] ?? ''));
$acepto   = isset($_POST['acepto']);

if (
    $nombre === '' || $asunto === '' || $email === '' ||
    $telefono === '' || $mensaje === '' || !$acepto
) {
    redirect_with('faltan');
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    redirect_with('email');
}

if (mb_strlen($nombre) > 120 || mb_strlen($asunto) > 140 || mb_strlen($mensaje) > 2000) {
    redirect_with('largo');
}

$safeNombre   = str_replace(["\r", "\n"], '', $nombre);
$safeAsunto   = str_replace(["\r", "\n"], '', $asunto);
$safeTelefono = str_replace(["\r", "\n"], '', $telefono);

// Nombre visible en la bandeja: "Maria via formulario" (From sigue siendo info@)
$fromDisplay = $safeNombre !== ''
    ? ($safeNombre . ' via formulario web')
    : FROM_NAME;

$mailSubject = 'Contacto web: ' . $safeAsunto . ' — ' . $safeNombre;
$body = "Nuevo mensaje desde el formulario de lacasitademalena.com.co\n"
    . "--------------------------------------------------\n"
    . "Para responder, usa Responder en tu correo (Reply-To = visitante).\n\n"
    . "Nombre:   {$safeNombre}\n"
    . "Email:    {$email}\n"
    . "Telefono: {$safeTelefono}\n"
    . "Asunto:   {$safeAsunto}\n\n"
    . "Mensaje:\n{$mensaje}\n";

$encodedFrom = '=?UTF-8?B?' . base64_encode($fromDisplay) . '?=';
$encodedTo   = '=?UTF-8?B?' . base64_encode(TO_NAME) . '?=';

$headers = [
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'From: ' . $encodedFrom . ' <' . FROM_EMAIL . '>',
    'Reply-To: ' . $safeNombre . ' <' . $email . '>',
    'X-Mailer: PHP/' . phpversion(),
];

$ok = @mail(
    $encodedTo . ' <' . TO_EMAIL . '>',
    '=?UTF-8?B?' . base64_encode($mailSubject) . '?=',
    $body,
    implode("\r\n", $headers)
);

redirect_with($ok ? 'ok' : 'error');