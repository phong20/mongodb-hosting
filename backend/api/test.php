<?php
include_once "../lib/library.php";
include_once "./signup.php";
// $user = new User("NguyenvannamLTV@gmail.com","Nguyễn Văn Nam",textToSHA384(textToSHA224("Giosue51@u")),'afgtyhjnbvfcde','http://localhost/mongodb-hosting/src/assets/images/icons/default.jpg');
// $user->setId(textToSHA256($user->getUserName()));
// $userArray = [];
// array_push($userArray, $user);
// writeArrayToFile("../../data/user/user.bh",$userArray);
    $userArray = readArrayFromFile("../../data/user/user.bh");
    $userLogin = filterObjectArray($userArray,"email","NguyentanphongLTV@gmail.com");
    var_dump($userLogin);
?>