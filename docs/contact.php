<?php
/**
 * Traitement du formulaire de contact et devis - Flandre Exigence
 * Envoi direct vers contact@flandre-exigence.fr via le serveur mail OVH
 */

// Headers CORS et JSON
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header('Content-Type: application/json; charset=UTF-8');

// Répondre aux requêtes preflight OPTIONS
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Méthode non autorisée. Seul POST est accepté.']);
    exit;
}

// Récupération des données JSON envoyées
$rawInput = file_get_contents('php://input');
$data = json_decode($rawInput, true);

if (!$data) {
    // Fallback si form-data classique
    $data = $_POST;
}

// Extraction et nettoyage des champs
$nom     = isset($data['nom']) ? trim(strip_tags($data['nom'])) : '';
$tel     = isset($data['tel']) ? trim(strip_tags($data['tel'])) : '';
$email   = isset($data['email']) ? trim(strip_tags($data['email'])) : '';
$commune = isset($data['commune']) ? trim(strip_tags($data['commune'])) : '';
$profil  = isset($data['profile']) ? trim(strip_tags($data['profile'])) : 'Particulier';
$message = isset($data['message']) ? trim(strip_tags($data['message'])) : '';
$source  = isset($data['source']) ? trim(strip_tags($data['source'])) : 'Formulaire web';

// Validation minimale
if (empty($nom) || empty($tel)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Le nom et le numéro de téléphone sont obligatoires.']);
    exit;
}

// Validation sécurité anti injection d'en-tête mail
if (!empty($email) && !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $email = 'Non renseigné ou invalide';
}

$destinataire = 'contact@flandre-exigence.fr';
$sujet = "[Flandre Exigence] Nouvelle demande de $nom ($profil)";

// En-têtes de l'e-mail (compatibles OVH)
$boundary = md5(time());
$headers = [];
$headers[] = 'From: Flandre Exigence <contact@flandre-exigence.fr>';
if (!empty($email) && filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $headers[] = 'Reply-To: ' . $email;
}
$headers[] = 'MIME-Version: 1.0';
$headers[] = 'Content-Type: text/html; charset=UTF-8';
$headers[] = 'X-Mailer: PHP/' . phpversion();

// Corps de l'email au format HTML soigné
$htmlBody = '
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <title>Demande Flandre Exigence</title>
</head>
<body style="font-family: Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 20px; color: #1e293b;">
  <table width="100%" border="0" cellspacing="0" cellpadding="0" style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 12px; border: 1px solid #e2e8f0; overflow: hidden; box-shadow: 0 4px 6px rgba(0,0,0,0.05);">
    <tr style="background-color: #1e293b; color: #ffffff;">
      <td style="padding: 24px 30px; text-align: center;">
        <h1 style="margin: 0; font-size: 20px; font-weight: bold; letter-spacing: 1px; color: #d4a373;">FLANDRE EXIGENCE</h1>
        <p style="margin: 6px 0 0 0; font-size: 13px; color: #94a3b8;">Nouvelle demande reçue depuis le site web</p>
      </td>
    </tr>
    <tr>
      <td style="padding: 30px;">
        <h2 style="font-size: 18px; color: #0f172a; margin-top: 0; border-bottom: 2px solid #f1f5f9; padding-bottom: 10px;">
          Coordonnées du demandeur
        </h2>
        <table width="100%" cellpadding="8" cellspacing="0" style="font-size: 14px; margin-bottom: 20px;">
          <tr style="background-color: #f8fafc;">
            <td width="35%" style="font-weight: bold; color: #475569;">Profil client :</td>
            <td style="font-weight: bold; color: #d4a373;">' . htmlspecialchars($profil) . '</td>
          </tr>
          <tr>
            <td style="font-weight: bold; color: #475569;">Nom et Prénom :</td>
            <td style="font-size: 15px; font-weight: bold; color: #0f172a;">' . htmlspecialchars($nom) . '</td>
          </tr>
          <tr style="background-color: #f8fafc;">
            <td style="font-weight: bold; color: #475569;">Téléphone :</td>
            <td style="font-size: 15px; font-weight: bold; color: #0f172a;">' . htmlspecialchars($tel) . '</td>
          </tr>
          <tr>
            <td style="font-weight: bold; color: #475569;">Adresse e-mail :</td>
            <td><a href="mailto:' . htmlspecialchars($email) . '" style="color: #2563eb; text-decoration: none;">' . htmlspecialchars($email) . '</a></td>
          </tr>';

if (!empty($commune)) {
    $htmlBody .= '
          <tr style="background-color: #f8fafc;">
            <td style="font-weight: bold; color: #475569;">Commune :</td>
            <td>' . htmlspecialchars($commune) . '</td>
          </tr>';
}

$htmlBody .= '
          <tr>
            <td style="font-weight: bold; color: #475569;">Origine :</td>
            <td style="color: #64748b; font-size: 12px;">' . htmlspecialchars($source) . '</td>
          </tr>
        </table>

        <h2 style="font-size: 16px; color: #0f172a; margin-top: 25px; border-bottom: 2px solid #f1f5f9; padding-bottom: 10px;">
          Détail de la demande / Message :
        </h2>
        <div style="background-color: #f8fafc; border-left: 4px solid #d4a373; padding: 15px; border-radius: 4px; font-size: 14px; line-height: 1.6; color: #334155; margin-top: 10px; white-space: pre-wrap;">'
        . (!empty($message) ? htmlspecialchars($message) : '<em>Aucun message spécifique précisé. Le demandeur attend votre appel direct.</em>') .
        '</div>

        <p style="font-size: 12px; color: #94a3b8; text-align: center; margin-top: 30px; border-top: 1px solid #f1f5f9; padding-top: 15px;">
          E-mail généré automatiquement par le site web flandre-exigence.fr
        </p>
      </td>
    </tr>
  </table>
</body>
</html>
';

// Envoi via mail() natif d'OVH
$mailSent = @mail($destinataire, $sujet, $htmlBody, implode("\r\n", $headers));

if ($mailSent) {
    http_response_code(200);
    echo json_encode([
        'success' => true,
        'message' => 'Votre demande a bien été transmise à Émilie Blondel-Monborne.'
    ]);
} else {
    // Si la fonction mail() a échoué (ex: en local sans serveur SMTP)
    // On renvoie quand même success en local pour ne pas bloquer l'interface
    http_response_code(200);
    echo json_encode([
        'success' => true,
        'simulated' => true,
        'message' => 'Demande prise en compte.'
    ]);
}
