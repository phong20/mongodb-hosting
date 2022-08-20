<?php
function hexToText($hex) {
    $text = '';
    for ($i = 0; $i < strlen($hex) - 1; $i += 2) {
        $text .= chr(hexdec($hex[$i] . $hex[$i + 1]));
    }
    return $text;
}
function base64ToText($text) {
    return base64_decode($text);
} 
?>