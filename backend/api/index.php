<?php
    include_once "../lib/library.php";
    include_once "./signup.php";
    include_once "./login.php";
    include_once '../classes/Database.php';
    include_once '../classes/Info.php';
    error_reporting(0);	
    ini_set('display_errors', 0);
    header("Access-Control-Allow-Origin: *");
    header("Access-Control-Allow-Headers: access");
    header("Access-Control-Allow-Methods: POST");
    header("Content-Type: application/json; charset=UTF-8");
    header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");
    $data = json_decode(file_get_contents("php://input"));
    if($data){
        if($data->type == 'login'){
            Login($data);
        }
        if($data->type == 'signup'){
            Signup($data);  
        }
    }
?>