<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

include "db.php";
$result = $conn->query("SELECT * FROM students");
$rows = [];
while($row = $result->fetch_assoc()) {
  $rows[] = $row;
}
echo json_encode($rows);
?>
