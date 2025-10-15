<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

include "db.php";

// Input leke decode karo
$input = file_get_contents("php://input");
$data = json_decode($input, true);

// Agar null aaya to error dikhado
if (!$data) {
  echo json_encode(["success" => false, "error" => "Invalid JSON or Empty Request"]);
  exit;
}

$name = $data["name"] ?? '';
$age = $data["age"] ?? '';
$class = $data["class"] ?? '';

// SQL query
$sql = "INSERT INTO students (name, age, class) VALUES ('$name', '$age', '$class')";
if ($conn->query($sql)) {
  echo json_encode(["success" => true]);
} else {
  echo json_encode(["success" => false, "error" => $conn->error]);
}
?>
