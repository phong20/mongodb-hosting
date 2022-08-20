<?php
    include_once "../lib/library.php";
    include_once '../classes/Database.php';
    include_once '../classes/Collection.php';
    include_once '../classes/Document.php';
    include_once '../classes/Info.php';
    include_once "./action.php";
    // error_reporting(0);	
    // ini_set('display_errors', 0);
    header("Access-Control-Allow-Origin: *");
    header("Access-Control-Allow-Headers: access");
    header("Access-Control-Allow-Methods: POST");
    header("Content-Type: application/json; charset=UTF-8");
    header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");
    $data = json_decode(file_get_contents("php://input"));
    if($data){
        if($data->type == "getalldb"){
            getAllDB($data->rootDir);
        }
        if($data->type == "getdb"){
            getDatabaseFromID($data->rootDir,$data->id);
        }
        if($data->type == "createdb"){
            CreateDB($data);
        }
        if($data->type == "deletedb"){
            DeleteDB($data);
        }
        if($data->type == "getallclt"){
            getAllCLT($data->rootDir,$data->dir);
        }
        if($data->type == "getclt"){
            getCollectionFromID($data->rootDir,$data->dir,$data->id);
        }
        if($data->type == "createclt"){
            CreateCLT($data);
        }
        if($data->type == "deleteclt"){
            DeleteCLT($data);
        }
        if($data->type == 'getdefaulddmt'){
            getDefaultDocument();
        }
        if($data->type == 'getalldmt'){
            getALLDMT($data->rootDir,$data->dbDir,$data->cltDir);
        }
        if($data->type == 'insertdmt'){
            InsertDMT($data);
        }
        if($data->type == 'deletedmt'){
            DeleteDMT($data);
        }
        if($data->type == 'updatedmt'){
            UpdateDMTData($data);
        }
        
    }
    // getDefaultDocument();

    // getDatabaseFromID("6b86b273ff34fce19d6b804eff5a3f5747ada4eaa22f1d49c01e52ddb7875b4b","2c624232cdd221771294dfbb310aca000a0df6ac8b66b696d90ef06fdefb64a3");
    // getAllCLT("6b86b273ff34fce19d6b804eff5a3f5747ada4eaa22f1d49c01e52ddb7875b4b","25be8a61488f9a5fc886535e950c5d0b040fb8e2a9a2fc0ab2e95719734825f8fc05d612ce1c84eb42086ae41967f91fa2aea5fd73e1a47a08cc11bb7a2c45fe");
    // getAllDB("6b86b273ff34fce19d6b804eff5a3f5747ada4eaa22f1d49c01e52ddb7875b4b");
?>