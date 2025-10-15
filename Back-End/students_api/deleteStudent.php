<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

include "db.php";

$input = file_get_contents("php://input");
$data = json_decode($input, true);

if (isset($data["id"]) && !empty($data["id"])) {
    $id = intval($data["id"]); // force number
    $sql = "DELETE FROM students WHERE id=$id";

    if ($conn->query($sql)) {
        echo json_encode(["success" => true]);
    } else {
        echo json_encode(["success" => false, "error" => $conn->error]);
    }
} else {
    echo json_encode(["success" => false, "error" => "Invalid or missing ID"]);
}
?>
