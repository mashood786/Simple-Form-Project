<?php
include "db.php";

// ✅ Allow CORS for React
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

// ✅ Handle preflight request
if ($_SERVER['REQUEST_METHOD'] === "OPTIONS") {
    http_response_code(200);
    exit();
}

$method = $_SERVER['REQUEST_METHOD'];

if ($method === "GET") {
    $result = $conn->query("SELECT * FROM subjects");
    $subjects = [];
    while ($row = $result->fetch_assoc()) {
        $subjects[] = $row;
    }
    echo json_encode($subjects);
}

elseif ($method === "POST") {
    $data = json_decode(file_get_contents("php://input"), true);
    $stmt = $conn->prepare("INSERT INTO subjects (name, credit_hours, teacher_id) VALUES (?,?,?)");
    $stmt->bind_param("sii", $data['name'], $data['credit_hours'], $data['teacher_id']);
    $stmt->execute();
    echo json_encode(["success" => true]);
}

elseif ($method === "PUT") {
    $data = json_decode(file_get_contents("php://input"), true);
    $stmt = $conn->prepare("UPDATE subjects SET name=?, credit_hours=?, teacher_id=? WHERE id=?");
    $stmt->bind_param("siii", $data['name'], $data['credit_hours'], $data['teacher_id'], $data['id']);
    $stmt->execute();
    echo json_encode(["success" => true]);
}

elseif ($method === "DELETE") {
    $id = $_GET['id'];
    $conn->query("DELETE FROM subjects WHERE id=$id");
    echo json_encode(["success" => true]);
}
?>
