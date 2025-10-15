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
    $result = $conn->query("SELECT * FROM marksheet");
    $marksheets = [];
    while ($row = $result->fetch_assoc()) {
        $marksheets[] = $row;
    }
    echo json_encode($marksheets);
}

elseif ($method === "POST") {
    $data = json_decode(file_get_contents("php://input"), true);
    $stmt = $conn->prepare("INSERT INTO marksheet (student_id, subject_id, mid, sessional, final, total, grade) VALUES (?,?,?,?,?,?,?)");
    $stmt->bind_param("iiiisis", $data['student_id'], $data['subject_id'], $data['mid'], $data['sessional'], $data['final'], $data['total'], $data['grade']);
    $stmt->execute();
    echo json_encode(["success" => true]);
}

elseif ($method === "PUT") {
    $data = json_decode(file_get_contents("php://input"), true);
    $stmt = $conn->prepare("UPDATE marksheet SET student_id=?, subject_id=?, mid=?, sessional=?, final=?, total=?, grade=? WHERE id=?");
    $stmt->bind_param("iiiisisi", $data['student_id'], $data['subject_id'], $data['mid'], $data['sessional'], $data['final'], $data['total'], $data['grade'], $data['id']);
    $stmt->execute();
    echo json_encode(["success" => true]);
}

elseif ($method === "DELETE") {
    $id = $_GET['id'];
    $conn->query("DELETE FROM marksheet WHERE id=$id");
    echo json_encode(["success" => true]);
}
?>
