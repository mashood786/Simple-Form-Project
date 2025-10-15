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
    $result = $conn->query("SELECT * FROM teachers");
    $teachers = [];
    while ($row = $result->fetch_assoc()) {
        $teachers[] = $row;
    }
    echo json_encode($teachers);
}

elseif ($method === "POST") {
    $data = json_decode(file_get_contents("php://input"), true);
    $stmt = $conn->prepare("INSERT INTO teachers (name, address) VALUES (?,?)");
    $stmt->bind_param("ss", $data['name'], $data['address']);
    $stmt->execute();
    echo json_encode(["success" => true]);
}

elseif ($method === "PUT") {
    $data = json_decode(file_get_contents("php://input"), true);
    $stmt = $conn->prepare("UPDATE teachers SET name=?, address=? WHERE id=?");
    $stmt->bind_param("ssi", $data['name'], $data['address'], $data['id']);
    $stmt->execute();
    echo json_encode(["success" => true]);
}

elseif ($method === "DELETE") {
    $id = $_GET['id'];
    $conn->query("DELETE FROM teachers WHERE id=$id");
    echo json_encode(["success" => true]);
}
?>
