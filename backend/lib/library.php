<?php
include '../lib/encode.php';
include '../lib/decode.php';
include '../lib/User.php';
function createFolder($folderName) {
    if (!file_exists($folderName)) {
        mkdir($folderName, 0777, true);
    }
}
function msg($success, $status, $message, $extra = [])
{
    return array_merge([
        'success' => $success,
        'status' => $status,
        'message' => $message
    ], $extra);
}
function getCookies($name) {
    if (isset($_COOKIE[$name])) {
        return $_COOKIE[$name];
    }
    return false;
}
function deleteFolder($folderName) {
    if (file_exists($folderName)) {
        rmdir($folderName);
    }
}
function deleteFile($fileName) {
    if (file_exists($fileName)) {
        unlink($fileName);
    }
}
// const navigate = useNavigate();
// navigate('/other-page', { state: { id: 7, color: 'green' } });
// const {state} = useLocation();
// const { id, color } = state; // Read values passed on state
function deleteDirectory($dir) {
    if (!file_exists($dir)) {
        return true;
    }

    if (!is_dir($dir)) {
        return unlink($dir);
    }

    foreach (scandir($dir) as $item) {
        if ($item == '.' || $item == '..') {
            continue;
        }

        if (!deleteDirectory($dir . DIRECTORY_SEPARATOR . $item)) {
            return false;
        }

    }

    return rmdir($dir);
}
function writeArrayToFile($fileName,$array) {
    $file = fopen($fileName, "w");
    fwrite($file, textToBase64(textToHex(json_encode($array))));
    fclose($file);
}
// var_dump(get_object_vars($obj));
function writeObjectToFile($fileName,$obj) {
    $file = fopen($fileName, "w");
    fwrite($file, textToBase64(textToHex(json_encode($obj))));
    fclose($file);
}
function readObjectFromFile($fileName) {
    $file = fopen($fileName, "r");
    $obj = json_decode(hexToText(base64ToText(fread($file, filesize($fileName)))));
    fclose($file);
    return $obj;
}
function readArrayFromFile($fileName) {
    $file = fopen($fileName, "r");
    $array = json_decode(hexToText(base64ToText(fread($file, filesize($fileName)))));
    fclose($file);
    return $array;
}
function passwordEncode($password) {
    return textToSHA384(textToSHA224($password));
}
function filterObjectArray($array, $key, $value) {
    $return = array();
    foreach ($array as $object) {
        if ($object->$key == $value) {
            $return = $object;
        }
    }
    return $return;
}
function getIndexOfObjectArray($array, $key, $value){
    $return = 0;
    for ($i = 0; $i < count($array);$i++) {
        if ($array[$i]->$key == $value) {
            $return = $i;
        }
    }
    return $return;
}
function folderSize ($dir)
{
    $size = 0;

    foreach (glob(rtrim($dir, '/').'/*', GLOB_NOSORT) as $each) {
        $size += is_file($each) ? filesize($each) : folderSize($each);
    }

    return $size;
}
// $SIZE_LIMIT = 5368709120; 
function format_size($size) {
  $mod = 1024;
  $units = explode(' ','B KB MB GB TB PB');
  for ($i = 0; $size > $mod; $i++) {
    $size /= $mod;
  }

  return round($size, 2) . ' ' . $units[$i];
}
function CountFile($dir){
    $filecount = 0;
    $i = 0;
    if( $handle = opendir($dir) ) {
        
        while( ($file = readdir($handle)) !== false ) {
            if( !in_array($file, array('.', '..')) && !is_dir($dir.$file))
                $i++;
        }
    }  
    return $i;
}
//   filesize("test.txt");  
function stripVN($str) {
    $str = preg_replace("/(à|á|ạ|ả|ã|â|ầ|ấ|ậ|ẩ|ẫ|ă|ằ|ắ|ặ|ẳ|ẵ)/", 'a', $str);
    $str = preg_replace("/(è|é|ẹ|ẻ|ẽ|ê|ề|ế|ệ|ể|ễ)/", 'e', $str);
    $str = preg_replace("/(ì|í|ị|ỉ|ĩ)/", 'i', $str);
    $str = preg_replace("/(ò|ó|ọ|ỏ|õ|ô|ồ|ố|ộ|ổ|ỗ|ơ|ờ|ớ|ợ|ở|ỡ)/", 'o', $str);
    $str = preg_replace("/(ù|ú|ụ|ủ|ũ|ư|ừ|ứ|ự|ử|ữ)/", 'u', $str);
    $str = preg_replace("/(ỳ|ý|ỵ|ỷ|ỹ)/", 'y', $str);
    $str = preg_replace("/(đ)/", 'd', $str);

    $str = preg_replace("/(À|Á|Ạ|Ả|Ã|Â|Ầ|Ấ|Ậ|Ẩ|Ẫ|Ă|Ằ|Ắ|Ặ|Ẳ|Ẵ)/", 'A', $str);
    $str = preg_replace("/(È|É|Ẹ|Ẻ|Ẽ|Ê|Ề|Ế|Ệ|Ể|Ễ)/", 'E', $str);
    $str = preg_replace("/(Ì|Í|Ị|Ỉ|Ĩ)/", 'I', $str);
    $str = preg_replace("/(Ò|Ó|Ọ|Ỏ|Õ|Ô|Ồ|Ố|Ộ|Ổ|Ỗ|Ơ|Ờ|Ớ|Ợ|Ở|Ỡ)/", 'O', $str);
    $str = preg_replace("/(Ù|Ú|Ụ|Ủ|Ũ|Ư|Ừ|Ứ|Ự|Ử|Ữ)/", 'U', $str);
    $str = preg_replace("/(Ỳ|Ý|Ỵ|Ỷ|Ỹ)/", 'Y', $str);
    $str = preg_replace("/(Đ)/", 'D', $str);
    return $str;
}
// $userArray = readArrayFromFile("../../data/user/user.bh");
// var_dump($userArray);
// // // $dbArray = array();
// $user = new User("NguyenvannamLTV@gmail.com","Nguyễn Văn Nam",textToSHA384(textToSHA224("Giosue51@u")));
// $user->setId(textToSHA256($user->getUserName()));
// setCookies("user_id", $user->getId());
// echo getCookies("user_id");
// array_push($userArray, $user);
// var_dump($userArray);
// $databases = new stdClass();
// $databases->userID = getCookies("user_id");
// $databases->name = "Test";
// array_push($dbArray, $databases);
// writeArrayToFile("./admin/data/databases.bh",$dbArray);
// writeArrayToFile("./admin/data/user.bh",$userArray);
// var_dump(readArrayFromFile("./admin/data/databases.bh"));
// var_dump(readArrayFromFile("./admin/data/user.bh"));
// writeObjectToFile($user,"./user.bh");
// var_dump(readObjectFromFile("./user.bh"));
?>