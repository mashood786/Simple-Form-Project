<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

header("Content-Type: application/json");
$conn = new mysqli("localhost", "root", "", "school");

$input = file_get_contents("php://input");
$data = json_decode($input, true);

if (!$data || !isset($data['id']) || !isset($data['name']) || !isset($data['age']) || !isset($data['class'])) {
    echo json_encode(["success" => false, "error" => "Invalid or missing data"]);
    exit;
}

$id = $data['id'];
$name = $data['name'];
$age = $data['age'];
$class = $data['class'];

$sql = "UPDATE students SET name='$name', age='$age', class='$class' WHERE id='$id'";

if ($conn->query($sql)) {
    echo json_encode(["success" => true]);
} else {
    echo json_encode(["success" => false, "error" => $conn->error]);
}

$conn->close();
?>
