<?php
declare(strict_types=1);

function clean(string $value): string
{
    return htmlspecialchars(trim($value), ENT_QUOTES, 'UTF-8');
}

$isPost = ($_SERVER['REQUEST_METHOD'] === 'POST');
$errors = [];

if ($isPost) {
    $fullName      = clean($_POST['fullName'] ?? '');
    $email         = clean($_POST['email'] ?? '');
    $phone         = clean($_POST['phone'] ?? '');
    $dob           = clean($_POST['dob'] ?? '');
    $gender        = clean($_POST['gender'] ?? '');
    $program       = clean($_POST['program'] ?? '');
    $qualification = clean($_POST['qualification'] ?? '');
    $address       = clean($_POST['address'] ?? '');
    $statement     = clean($_POST['statement'] ?? '');
    $agreeTerms    = isset($_POST['agreeTerms']);

    $rawSkills = $_POST['skills'] ?? [];
    $skills = [];
    if (is_array($rawSkills)) {
        foreach ($rawSkills as $skill) {
            $cleaned = clean((string) $skill);
            if ($cleaned !== '') {
                $skills[] = $cleaned;
            }
        }
    }

    if (strlen($fullName) < 3) {
        $errors[] = 'Full Name is required (minimum 3 characters).';
    }
    if (!filter_var($_POST['email'] ?? '', FILTER_VALIDATE_EMAIL)) {
        $errors[] = 'A valid Email Address is required.';
    }
    if ($phone === '' || strlen(preg_replace('/\D/', '', $phone)) < 10) {
        $errors[] = 'A valid Phone Number (at least 10 digits) is required.';
    }
    if ($dob === '') {
        $errors[] = 'Date of Birth is required.';
    }
    if ($gender === '') {
        $errors[] = 'Gender selection is required.';
    }
    if ($program === '') {
        $errors[] = 'Program selection is required.';
    }
    if ($qualification === '') {
        $errors[] = 'Highest Qualification is required.';
    }
    if (strlen($address) < 10) {
        $errors[] = 'Complete Residential Address is required.';
    }
    if (!$agreeTerms) {
        $errors[] = 'You must accept the declaration.';
    }

    $applicationId = 'APP-' . date('Y') . '-' . strtoupper(substr(bin2hex(random_bytes(3)), 0, 6));
    $submittedAt   = date('d M Y, h:i A');
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Application Confirmation | Registration Portal</title>
  <link rel="stylesheet" href="css/styles.css" />
</head>
<body>
  <div class="page-container">
    <header class="app-header">
      <span class="eyebrow">Registration Receipt</span>
      <h1>Online Application Confirmation</h1>
      <p>Server-processed registration summary generated via PHP</p>
    </header>

    <main class="card-body">
      <?php if (!$isPost): ?>
        <div class="alert-banner" style="display:block;">
          No application data was submitted. Please fill out the registration form first.
        </div>
        <div class="form-actions">
          <a class="btn btn-primary" href="index.html">Go to Registration Form</a>
        </div>

      <?php elseif (!empty($errors)): ?>
        <div class="alert-banner" style="display:block;">
          <strong>Submission Failed:</strong>
          <ul style="margin:0.5rem 0 0;padding-left:1.25rem;">
            <?php foreach ($errors as $err): ?>
              <li><?= $err ?></li>
            <?php endforeach; ?>
          </ul>
        </div>
        <div class="form-actions">
          <a class="btn btn-primary" href="index.html">&larr; Back to Form</a>
        </div>

      <?php else: ?>
        <div class="success-banner">
          <div>
            <strong>Application Submitted Successfully!</strong><br />
            <span>Reference ID: <strong><?= $applicationId ?></strong> &bull; Submitted on <?= $submittedAt ?></span>
          </div>
          <span class="status-pill">VERIFIED &amp; RECORDED</span>
        </div>

        <h2 class="form-section-title">Applicant Details</h2>
        <table class="summary-table">
          <tbody>
            <tr>
              <th>Application Reference ID</th>
              <td><strong><?= $applicationId ?></strong></td>
            </tr>
            <tr>
              <th>Full Name</th>
              <td><?= $fullName ?></td>
            </tr>
            <tr>
              <th>Email Address</th>
              <td><?= $email ?></td>
            </tr>
            <tr>
              <th>Phone Number</th>
              <td><?= $phone ?></td>
            </tr>
            <tr>
              <th>Date of Birth</th>
              <td><?= $dob ?></td>
            </tr>
            <tr>
              <th>Gender</th>
              <td><?= $gender ?></td>
            </tr>
            <tr>
              <th>Program Applied For</th>
              <td><strong><?= $program ?></strong></td>
            </tr>
            <tr>
              <th>Highest Qualification</th>
              <td><?= $qualification ?></td>
            </tr>
            <tr>
              <th>Technical Skills</th>
              <td>
                <?php if (!empty($skills)): ?>
                  <div class="badge-list">
                    <?php foreach ($skills as $skill): ?>
                      <span class="badge"><?= $skill ?></span>
                    <?php endforeach; ?>
                  </div>
                <?php else: ?>
                  <span style="color:#64748b;">None selected</span>
                <?php endif; ?>
              </td>
            </tr>
            <tr>
              <th>Residential Address</th>
              <td><?= nl2br($address) ?></td>
            </tr>
            <tr>
              <th>Statement of Purpose</th>
              <td><?= $statement !== '' ? nl2br($statement) : '<span style="color:#64748b;">Not provided</span>' ?></td>
            </tr>
          </tbody>
        </table>

        <div class="form-actions no-print">
          <button class="btn btn-primary" type="button" onclick="window.print()">Print / Save PDF</button>
          <a class="btn btn-secondary" href="index.html">Submit Another Application</a>
        </div>
      <?php endif; ?>
    </main>
  </div>
</body>
</html>
