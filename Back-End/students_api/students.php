<?php
include "db.php";

// Allow CORS for React
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");


if ($_SERVER['REQUEST_METHOD'] === "OPTIONS") {
    http_response_code(200);
    exit();
}

$method = $_SERVER['REQUEST_METHOD'];

if ($method === "GET") {
    $result = $conn->query("SELECT * FROM students");
    $students = [];
    while ($row = $result->fetch_assoc()) {
        $students[] = $row;
    }
    echo json_encode($students);
}

elseif ($method === "POST") {
    $data = json_decode(file_get_contents("php://input"), true);
    $stmt = $conn->prepare("INSERT INTO students (reg_no, name, age, semester, section, session) VALUES (?,?,?,?,?,?)");
    $stmt->bind_param("ssisss", $data['reg_no'], $data['name'], $data['age'], $data['semester'], $data['section'], $data['session']);
    $stmt->execute();
    echo json_encode(["success" => true]);
}

elseif ($method === "PUT") {
    $data = json_decode(file_get_contents("php://input"), true);
    $stmt = $conn->prepare("UPDATE students SET reg_no=?, name=?, age=?, semester=?, section=?, session=? WHERE id=?");
    $stmt->bind_param("ssisssi", $data['reg_no'], $data['name'], $data['age'], $data['semester'], $data['section'], $data['session'], $data['id']);
    $stmt->execute();
    echo json_encode(["success" => true]);
}

elseif ($method === "DELETE") {
    $id = $_GET['id'];
    $conn->query("DELETE FROM students WHERE id=$id");
    echo json_encode(["success" => true]);
}
?>
