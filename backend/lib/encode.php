<?php
function textToHex($text) {
    $hex = '';
    for ($i = 0; $i < strlen($text); $i++) {
        $hex .= dechex(ord($text[$i]));
    }
    return $hex;
}
function textToBase64($text) {
    return base64_encode($text);
}
function textToSHA256($text) {
    return hash('sha256', $text);
}
function textToSHA384($text) {
    return hash('sha384', $text);
}
function textToSHA512($text) {
    return hash('sha512', $text);
}
function textToSHA224($text) {
    return hash('sha224', $text);
}
?>