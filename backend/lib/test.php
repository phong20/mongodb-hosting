<?php
// $cars = array("Volvo", "BMW", "Toyota");
// $cars1 = array("Volvo", "BMW", "Toyota");
// $cars2 = array("Volvo", "BMW", "Toyota");
// $type = array($cars,$cars1,$cars2);
// $arrlength = count($cars);
// echo $type[1][0]

$cars = [];
array_push($cars,"Volvo");
echo json_encode($cars);
?>