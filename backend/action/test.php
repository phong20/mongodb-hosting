<?php
    include_once "../lib/library.php";
    include_once "./action.php";
    header("Access-Control-Allow-Origin: *");
    header("Access-Control-Allow-Headers: access");
    header("Access-Control-Allow-Methods: POST");
    header("Content-Type: application/json; charset=UTF-8");
    header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");
    $data = json_decode(file_get_contents("php://input"));
    // $a = ['a','b','c'];
    // var_dump($a);
    // echo json_encode($a);
    // unset($a[1]);
    // array_splice($a,2,1);
    // var_dump($a);
    // echo count($a)
    $rootDir = "../../data/databases/6b86b273ff34fce19d6b804eff5a3f5747ada4eaa22f1d49c01e52ddb7875b4b/f03eb626a00e04d59555ca607e27b0c845dcf95cc1950007441b8bc5654f93356fca5ed52fcb7a9a291aeb48210b02b770475509e9d6b5d10884006d0f867cd0/892f1a461b254ec200f1e877c9cd527f30edb01da55f598e9a9e4a3e/";
    // $database = readArrayFromFile($rootDir."dbList.bh");
    // $index = getIndexOfObjectArray($database,"id","1429fea26a2d9914b3659a1a3d3bc71a8c334440492ca6e3322911de8c0a0a3ad62328931271735570a932f42890fefa");
    // unset($database[$index]);
    // $returnData = [
    //     'success' => true,
    //     'message' => 'You have successfully delete database.',
    // ];
    // echo json_encode($returnData);
    // var_dump($database);
    // echo $index;
    // var_dump($database[$index]);
    // unset($database[$index]);
    // echo json_encode($database);
    // var_dump($a->"1");
    // echo $database[0]->dir;
    // var_dump($database);
    // deleteFolder($rootDir."a23113905df196b1c0eb860fa0d0d01c156eb3e9f600e9d118ed0801edfed1dd8a055dbfdfc2b0c2f520a2047783dafe885edb4581bc2b899a5a647165d01bf8");
    // echo json_encode($database);
    // echo format_size(folderSize("../../data/databases/4b227777d4dd1fc61c6f884f48641d02b4d121d3fd328cb08b5531fcacdabf8a/8a66947ad93b12ab17751ab659a11684f8e456f2bdeab4d44eb219fff2a935a22361d11b001ed5fb46fe24f2e35d8f71cfd6da8843ae2ee9e98a8ba4bdddf47e"));
    // var_dump($clt);
    // echo json_encode($clt);
    // $test = new stdClass();
    // $test->id = 0;
    // $test->name = "phong";
    // $test1 = new stdClass();
    // $test1->id = 0;
    // $test1->name = "phong";
    // $array = array($test,$test1);
    // // var_dump($array);
    // $array[1]->name = "calep";
    // echo json_encode($clt)
    // $database[3]->totalCollection = 10;
    // echo json_encode($database[3]);
    // echo getIndexOfDatabaseFromKey("4e07408562bedb8b60ce05c1decfe3ad16b72230967de01f640b7e4729b49fce","id","2451e6d24262cac3c1456edb78b624b11061ad572609e0086827e6010a7697e07374c4c215e809dad5bf75f697c91617");
    // echo json_encode(UpdateDBKey("4e07408562bedb8b60ce05c1decfe3ad16b72230967de01f640b7e4729b49fce","totalCollection",10,"id","2451e6d24262cac3c1456edb78b624b11061ad572609e0086827e6010a7697e07374c4c215e809dad5bf75f697c91617"));
    // UpdateDBKey('4e07408562bedb8b60ce05c1decfe3ad16b72230967de01f640b7e4729b49fce',"totalCollection",10);
    // echo json_encode(getDatabaseFromKey('d4735e3a265e16eee03f59718b9b5d03019c07d8b6c51f90da3a666eec13ab35',"id","ad15a6bc57bd11df55632c295ecbc629d643483e85a6ca0c0b744e31d65dac3092cd0b72dea95aa444e8e6dd1d085e41"))
    // UpdateDBKey("4e07408562bedb8b60ce05c1decfe3ad16b72230967de01f640b7e4729b49fce","totalCollection",10,"id","2451e6d24262cac3c1456edb78b624b11061ad572609e0086827e6010a7697e07374c4c215e809dad5bf75f697c91617")
    // echo CountFile($rootDir);
    // echo folderSize($rootDir);
    // UpdateDBKey("d4735e3a265e16eee03f59718b9b5d03019c07d8b6c51f90da3a666eec13ab35","size",folderSize($rootDir),"id","cb70b442785a7fb6b6513cb92358b27de110251b2b1807e8636167315c96edeef10de16612fee4abe23b60b5fa75ecc2");
    // UpdateDBInfo("d4735e3a265e16eee03f59718b9b5d03019c07d8b6c51f90da3a666eec13ab35","size",folderSize($rootDir),"id","cb70b442785a7fb6b6513cb92358b27de110251b2b1807e8636167315c96edeef10de16612fee4abe23b60b5fa75ecc2")
    // echo format_size(folderSize("../../data/databases/d4735e3a265e16eee03f59718b9b5d03019c07d8b6c51f90da3a666eec13ab35/b160bb3240e3575e4931fc528527129ca5ac6de019143de7f1094186c1e5471abecb562fa07dbf5d9691dad22c4e1507d02a3f3d6ad202f58dbf0af4e98ec25f/"))
    // UpdateDBKey($rootDir,"totalCollection",CountFile($rootDir."b160bb3240e3575e4931fc528527129ca5ac6de019143de7f1094186c1e5471abecb562fa07dbf5d9691dad22c4e1507d02a3f3d6ad202f58dbf0af4e98ec25f"),"id","cb70b442785a7fb6b6513cb92358b27de110251b2b1807e8636167315c96edeef10de16612fee4abe23b60b5fa75ecc2");
    // $dmtArray = readArrayFromFile($rootDir."dmtList.bh");
    // $data=[];
    // for ($i = 0; $i <= count($dmtArray)-1; $i++){
    //     $fileName = $rootDir.'/'.$dmtArray[$i]->fileName;
    //     $dmt = readObjectFromFile($fileName);
    //     array_push($data,$dmt);
    //     var_dump($data);
    // }
    // echo json_encode($dmtArray);
    $dmt = readArrayFromFile($rootDir."dmtList.bh");
    echo json_encode($dmt);
?>