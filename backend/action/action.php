<?php
    // $dbArray = array();
    // $readArray = readArrayFromFile("../../data/databases/".$data->dbFolder."dbList.bh");
    // if( $readArray != null ){
    //     $userArray = $readArray;
    // }else{
    //     $userArray = [];
    // }    
    function getAllDB($rootDir){
        $file = "../../data/databases/".$rootDir."/dbList.bh";
        if(file_exists($file)){
            $dbArray = readArrayFromFile($file);
            echo json_encode($dbArray);
        }
    }
    function CreateDB($data){
        // {
        //     userID,
        //     dbName,
        //     cltName,
        //     rootDir
        // }
        $rootDir = "../../data/databases/".$data->rootDir."/";
        
        $database = readArrayFromFile($rootDir."dbList.bh");
        $db = new Database(textToSHA384(rand(10,100)),$data->userID,$data->dbName,1,1,$data->rootDir,textToSHA512(rand()));
        createFolder($rootDir.$db->getDir());
      
        $dbDir = $rootDir.$db->getDir()."/";

        $clt = new Collection(textToSHA256(rand(5,20)),$data->userID,$db->getId(),$data->cltName,0,1,$data->rootDir,$db->getDir(),textToSHA224($db->getName()));
        createFolder($dbDir.$clt->getDir());

        $clt->setSize(folderSize($dbDir.$clt->getDir()));
        $clt->setFormatSize(format_size($clt->getSize()));

        $clt->setTotalIndexSize($clt->getSize());
        $clt->setFormatTotalIndexSize($clt->getFormatSize());

        $clt->setDocumentSize(0);
        $clt->setFormatDocumentSize($clt->getDocumentSize());

        $clt->setInfo([new Info('Storage size:',$clt->getFormatSize()),
            new Info("Documents:",$clt->getTotalDocument()),
            new Info("Avg. document size:",$clt->getFormatDocumentSize()),
            new Info("Indexes:",$clt->getIndexes()),
            new Info("Total index size:",$clt->getFormatTotalIndexSize())
        ]); 
        $collection = array($clt);
        writeArrayToFile($dbDir."cltList.bh",$collection);

        $db->setSize(folderSize($rootDir.$db->getDir()));
        $db->setFormatSize(format_size($db->getSize()));

        $db->setInfo([new Info('Storage size:',$db->getFormatSize()),
            new Info("Collections:",$db->getTotalCollection()),
            new Info("Indexs:",$db->getIndexes())
        ]);

        array_push($database, $db);
        writeArrayToFile($rootDir."dbList.bh",$database);

        $returnData = [
            'success' => true,
            'message' => 'You have successfully create database.',
        ];
        echo json_encode($returnData);
    }
    function DeleteDB($data){
        $rootDir = "../../data/databases/".$data->rootDir."/";
        $database = readArrayFromFile($rootDir."dbList.bh");
        $index = getIndexOfObjectArray($database,"id",$data->dbID);
        deleteDirectory($rootDir.$database[$index]->dir);
        array_splice($database,$index,1);
        writeArrayToFile($rootDir."dbList.bh",$database);
        $returnData = [
            'success' => true,
            'message' => 'You have successfully delete database.',
        ];
        echo json_encode($returnData);
    }
    function UpdateDBKey($rootDir,$key,$value,$dbKey,$dbValue){
        $dir = "../../data/databases/".$rootDir."/dbList.bh";
        $dbArray = readArrayFromFile($dir);
        $index = getIndexOfObjectArray($dbArray,$dbKey,$dbValue);
        $dbArray[$index]->$key = $value;
        writeArrayToFile($dir,$dbArray);
    }
    function UpdateDBInfo($rootDir,$index,$value,$dbKey,$dbValue){
        $dir = "../../data/databases/".$rootDir."/dbList.bh";
        $dbArray = readArrayFromFile($dir);
        $dbIndex = getIndexOfObjectArray($dbArray,$dbKey,$dbValue);
        $dbArray[$dbIndex]->info[$index]->value = $value;
        writeArrayToFile($dir,$dbArray);
    }
    function getDatabaseFromID($rootDir,$id){
        $rootDir = "../../data/databases/".$rootDir."/dbList.bh";
        $dbArray = readArrayFromFile($rootDir);
        $database = filterObjectArray($dbArray,"id",$id);
        echo json_encode($database);
    }
    function getAllCLT($rootDir,$dir){
        $file = "../../data/databases/".$rootDir."/".$dir."/cltList.bh";
        if(file_exists($file)){
            $cltArray = readArrayFromFile($file);
            echo json_encode($cltArray);
        }
    }
    function CreateCLT($data){
        // {
        //     rootDir,
        //     userID,
        //     dbID,
        //     cltName,
        // }
        $dbDir = "../../data/databases/".$data->rootDir."/".$data->dir."/";
        $clt = new Collection(textToSHA256(rand(5,20)),$data->userID,$data->dbID,$data->cltName,0,1,$data->rootDir,$data->dir,textToSHA256(rand(100,2000)));
        createFolder($dbDir.$clt->getDir());

        $clt->setSize(folderSize($dbDir.$clt->getDir()));
        $clt->setFormatSize(format_size($clt->getSize()));

        $clt->setTotalIndexSize($clt->getSize());
        $clt->setFormatTotalIndexSize($clt->getFormatSize());

        $clt->setDocumentSize(0);
        $clt->setFormatDocumentSize($clt->getDocumentSize());

        $clt->setInfo([new Info('Storage size:',$clt->getFormatSize()),
            new Info("Documents:",$clt->getTotalDocument()),
            new Info("Avg. document size:",$clt->getFormatDocumentSize()),
            new Info("Indexes:",$clt->getIndexes()),
            new Info("Total index size:",$clt->getFormatTotalIndexSize())
        ]); 

        $cltListDir = $dbDir."cltList.bh";
        $collection = [];
        if(file_exists($cltListDir)){
            $collection = readArrayFromFile($cltListDir);   
        }else{
            $collection = [];
        }
        array_push($collection,$clt);
        writeArrayToFile($cltListDir,$collection);

        UpdateDBKey($data->rootDir,"size",folderSize($dbDir),"id",$data->dbID);
        UpdateDBKey($data->rootDir,"formatSize",format_size(folderSize($dbDir)),"id",$data->dbID);
        UpdateDBKey($data->rootDir,"totalCollection",CountFile($dbDir),"id",$data->dbID);
        UpdateDBKey($data->rootDir,"indexes",CountFile($dbDir),"id",$data->dbID);

        UpdateDBInfo($data->rootDir,0,format_size(folderSize($dbDir)),"id",$data->dbID);
        UpdateDBInfo($data->rootDir,1,CountFile($dbDir),"id",$data->dbID);
        UpdateDBInfo($data->rootDir,2,CountFile($dbDir),"id",$data->dbID);

        $returnData = [
            'success' => true,
            'message' => 'You have successfully create collection.',
        ];
        echo json_encode($returnData);
        
    }
    function DeleteCLT($data){
        $rootDir = "../../data/databases/".$data->rootDir."/".$data->dbDir."/";
        $collection = readArrayFromFile($rootDir."cltList.bh");
        $index = getIndexOfObjectArray($collection,"id",$data->cltID);
        deleteDirectory($rootDir.$collection[$index]->dir);
        array_splice($collection,$index,1);
        writeArrayToFile($rootDir."cltList.bh",$collection);
        $returnData = [
            'success' => true,
            'message' => 'You have successfully delete collection.',
        ];
        echo json_encode($returnData);
    }
    function UpdateCLT($dbId,$data){
        
    }
    function getCollectionFromID($rootDir,$dir,$id){
        $rootDir = "../../data/databases/".$rootDir."/".$dir."/cltList.bh";
        $cltArray = readArrayFromFile($rootDir);
        $collection = filterObjectArray($cltArray,"id",$id);
        echo json_encode($collection);
    }
    function getDefaultDocument(){
        $oid = '$oid';
        $defaultData = new StdClass();
        $defaultData->_id = new stdClass();
        $defaultData->_id->$oid = textToSHA256(time());
        echo json_encode($defaultData);
    }
    function getALLDMT($rootDir,$dbDir,$cltDir){
        $rootDir = "../../data/databases/".$rootDir."/".$dbDir."/".$cltDir;
        $file = $rootDir."/dmtList.bh";
        if(file_exists($file)){
            $dmtArray = readArrayFromFile($file);
            $data = [];
            for ($i = 0; $i <= count($dmtArray)-1; $i++){
                $fileName = $rootDir.'/'.$dmtArray[$i]->fileName;
                $dmt = new stdClass();
                $dmt->dmtID =  $dmtArray[$i]->id;
                $dmt->data = readObjectFromFile($fileName);
                array_push($data,$dmt);
            }
            echo json_encode($data);
        }
    }
    function InsertDMT($data){
        // {
        //     rootDir,
        //     dbDir,
        //     cltDir,
        //     userID,
        //     dbID,
        //     cltID,
        //     data
        // }
        $rootDir = "../../data/databases/".$data->rootDir."/".$data->dbDir."/".$data->cltDir;
        $dmtDir = $rootDir."/dmtList.bh";
        $dmtArray = [];
        if(file_exists($dmtDir)){
            $dmtArray = readArrayFromFile($dmtDir);
        }
        $document = new Document(textToSHA384(time()),$data->userID,$data->dbID,$data->cltID,1,$data->rootDir,$data->cltDir,$data->dbDir,textToSHA256(time()));
        array_push($dmtArray,$document);
        writeArrayToFile($dmtDir,$dmtArray);
        $dataDir = $rootDir."/".$document->getFileName();
        writeObjectToFile($dataDir,json_decode($data->data));
        $returnData = [
            'success' => true,
            'message' => 'You have successfully insert document.',
        ];
        echo json_encode($returnData);
    }
    function DeleteDMT($data){
        $rootDir = "../../data/databases/".$data->rootDir."/".$data->dbDir."/".$data->cltDir;
        $file = $rootDir."/dmtList.bh";
        if(file_exists($file)){
            $dmtArray = readArrayFromFile($file);
            $index = getIndexOfObjectArray($dmtArray,"id",$data->dmtID);
            deleteFile($rootDir."/".$dmtArray[$index]->fileName);
            array_splice($dmtArray,$index,1);
            writeArrayToFile($rootDir."/dmtList.bh",$dmtArray);
            $returnData = [
                'success' => true,
                'message' => 'You have successfully delete document.',
            ];
            echo json_encode($returnData);
        }
    }
    function UpdateDMTData($data){
        $rootDir = "../../data/databases/".$data->rootDir."/".$data->dbDir."/".$data->cltDir;
        $file = $rootDir."/dmtList.bh";
        if(file_exists($file)){
            $dmtArray = readArrayFromFile($file);
            $index = getIndexOfObjectArray($dmtArray,"id",$data->dmtID);
            writeObjectToFile($rootDir."/".$dmtArray[$index]->fileName,json_decode($data->data));
            $returnData = [
                'success' => true,
                'message' => 'You have successfully delete document.',
            ];
            echo json_encode($returnData);
        }
    }


?>